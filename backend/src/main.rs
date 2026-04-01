mod handlers;
mod models;
mod services;

use actix_cors::Cors;
use actix_web::{middleware::Logger, web, App, HttpServer};
use dotenv::dotenv;
use log::info;
use std::env;

use handlers::{health::health_check, upload::upload_and_analyze};
use services::storage::SupabaseStorage;

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    // Load environment variables
    dotenv().ok();
    env_logger::init();

    let port = env::var("PORT")
        .unwrap_or_else(|_| "8080".to_string())
        .parse::<u16>()
        .expect("PORT must be a valid number");

    info!("Starting Strike Point Backend API...");

    // Initialize Supabase Storage
    let storage = SupabaseStorage::new().expect("Failed to initialize Supabase Storage");
    let storage_data = web::Data::new(storage);

    info!("Server starting on http://0.0.0.0:{}", port);

    HttpServer::new(move || {
        // Configure CORS
        let cors = Cors::default()
            .allow_any_origin()
            .allow_any_method()
            .allow_any_header()
            .max_age(3600);

        App::new()
            .wrap(Logger::default())
            .wrap(cors)
            .app_data(storage_data.clone())
            .app_data(web::PayloadConfig::new(10 * 1024 * 1024)) // 10MB max upload
            .route("/health", web::get().to(health_check))
            .route("/api/upload", web::post().to(upload_and_analyze))
    })
    .bind(("0.0.0.0", port))?
    .run()
    .await
}
