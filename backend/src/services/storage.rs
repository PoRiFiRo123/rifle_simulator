use reqwest::Client;
use std::env;

pub struct SupabaseStorage {
    client: Client,
    base_url: String,
    service_key: String,
    bucket: String,
}

impl SupabaseStorage {
    pub fn new() -> Result<Self, String> {
        let base_url = env::var("SUPABASE_URL")
            .map_err(|_| "SUPABASE_URL not set".to_string())?;
        let service_key = env::var("SUPABASE_SERVICE_KEY")
            .map_err(|_| "SUPABASE_SERVICE_KEY not set".to_string())?;
        let bucket = env::var("STORAGE_BUCKET")
            .unwrap_or_else(|_| "target-images".to_string());

        Ok(Self {
            client: Client::new(),
            base_url,
            service_key,
            bucket,
        })
    }

    /// Upload image to Supabase Storage
    pub async fn upload_image(
        &self,
        file_name: &str,
        file_data: &[u8],
        content_type: &str,
    ) -> Result<String, String> {
        let url = format!(
            "{}/storage/v1/object/{}/{}",
            self.base_url, self.bucket, file_name
        );

        let response = self
            .client
            .post(&url)
            .header("Authorization", format!("Bearer {}", self.service_key))
            .header("Content-Type", content_type)
            .body(file_data.to_vec())
            .send()
            .await
            .map_err(|e| format!("Failed to upload to Supabase: {}", e))?;

        if !response.status().is_success() {
            let error_text = response.text().await.unwrap_or_default();
            return Err(format!("Supabase upload failed: {}", error_text));
        }

        // Generate public URL
        let public_url = format!(
            "{}/storage/v1/object/public/{}/{}",
            self.base_url, self.bucket, file_name
        );

        Ok(public_url)
    }

    /// Get public URL for an uploaded file
    pub fn get_public_url(&self, file_name: &str) -> String {
        format!(
            "{}/storage/v1/object/public/{}/{}",
            self.base_url, self.bucket, file_name
        )
    }
}
