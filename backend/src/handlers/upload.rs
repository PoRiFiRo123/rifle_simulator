use actix_multipart::Multipart;
use actix_web::{web, HttpResponse};
use futures_util::stream::StreamExt;
use uuid::Uuid;
use log::{info, error};

use crate::models::analysis::UploadResponse;
use crate::services::analyzer::detect_red_laser;
use crate::services::storage::SupabaseStorage;

pub async fn upload_and_analyze(
    mut payload: Multipart,
    storage: web::Data<SupabaseStorage>,
) -> HttpResponse {
    let mut file_data: Vec<u8> = Vec::new();
    let mut content_type = String::from("image/png");
    let mut original_filename = String::from("unknown");

    // Process multipart form data
    while let Some(item) = payload.next().await {
        let mut field = match item {
            Ok(field) => field,
            Err(e) => {
                error!("Error reading multipart field: {}", e);
                return HttpResponse::BadRequest().json(UploadResponse {
                    success: false,
                    message: format!("Failed to read upload: {}", e),
                    data: None,
                });
            }
        };

        // Get content disposition to extract filename
        if let Some(content_disp) = field.content_disposition() {
            if let Some(filename) = content_disp.get_filename() {
                original_filename = filename.to_string();
            }
        }

        // Get content type
        if let Some(ct) = field.content_type() {
            content_type = ct.to_string();
        }

        // Read file data
        while let Some(chunk) = field.next().await {
            match chunk {
                Ok(data) => file_data.extend_from_slice(&data),
                Err(e) => {
                    error!("Error reading file chunk: {}", e);
                    return HttpResponse::BadRequest().json(UploadResponse {
                        success: false,
                        message: format!("Failed to read file data: {}", e),
                        data: None,
                    });
                }
            }
        }
    }

    if file_data.is_empty() {
        return HttpResponse::BadRequest().json(UploadResponse {
            success: false,
            message: "No file uploaded".to_string(),
            data: None,
        });
    }

    info!("Received file: {} ({} bytes)", original_filename, file_data.len());

    // Generate unique filename
    let image_id = Uuid::new_v4().to_string();
    let extension = original_filename
        .split('.')
        .last()
        .unwrap_or("png");
    let file_name = format!("{}.{}", image_id, extension);

    // Analyze image first
    let mut analysis_result = match detect_red_laser(&file_data, image_id.clone()) {
        Ok(result) => result,
        Err(e) => {
            error!("Analysis failed: {}", e);
            return HttpResponse::InternalServerError().json(UploadResponse {
                success: false,
                message: format!("Analysis failed: {}", e),
                data: None,
            });
        }
    };

    info!(
        "Analysis complete - Detected: {}, Score: {:?}",
        analysis_result.detected, analysis_result.score
    );

    // Upload to Supabase Storage
    match storage.upload_image(&file_name, &file_data, &content_type).await {
        Ok(url) => {
            info!("Image uploaded to: {}", url);
            analysis_result.image_url = Some(url);
        }
        Err(e) => {
            error!("Storage upload failed: {}", e);
            // Continue even if storage fails, we still have analysis
            analysis_result.image_url = None;
        }
    }

    HttpResponse::Ok().json(UploadResponse {
        success: true,
        message: if analysis_result.detected {
            format!("Laser detected! Score: {}", analysis_result.score.unwrap_or(0))
        } else {
            "No laser detected".to_string()
        },
        data: Some(analysis_result),
    })
}
