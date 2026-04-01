use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct AnalysisResult {
    pub detected: bool,
    pub position: Option<Position>,
    pub score: Option<u32>,
    pub max_red_intensity: Option<u8>,
    pub image_url: Option<String>,
    pub image_id: String,
}

#[derive(Debug, Serialize, Deserialize, Clone, Copy)]
pub struct Position {
    pub x: u32,
    pub y: u32,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct UploadResponse {
    pub success: bool,
    pub message: String,
    pub data: Option<AnalysisResult>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct HealthResponse {
    pub status: String,
    pub version: String,
}
