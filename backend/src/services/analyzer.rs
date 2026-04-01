use image::{DynamicImage, GenericImageView, Pixel};
use crate::models::analysis::{AnalysisResult, Position};

/// Target boundaries
#[derive(Debug, Clone, Copy)]
pub struct TargetBounds {
    pub min_x: u32,
    pub max_x: u32,
    pub min_y: u32,
    pub max_y: u32,
}

/// Detect the target boundaries by scanning for dark pixels (the rings)
pub fn detect_target_bounds(img: &DynamicImage, dark_threshold: u8) -> Option<TargetBounds> {
    let (width, height) = img.dimensions();
    let mut min_x = width;
    let mut max_x = 0;
    let mut min_y = height;
    let mut max_y = 0;
    let mut found = false;

    for (x, y, pixel) in img.pixels() {
        let rgba = pixel.to_rgba();
        let [r, g, b, _] = rgba.0;

        // If pixel is dark (part of a ring)
        if r < dark_threshold && g < dark_threshold && b < dark_threshold {
            if x < min_x { min_x = x; }
            if x > max_x { max_x = x; }
            if y < min_y { min_y = y; }
            if y > max_y { max_y = y; }
            found = true;
        }
    }

    if !found {
        return None;
    }

    // Add small padding to the bounds
    let padding = 5;
    Some(TargetBounds {
        min_x: min_x.saturating_sub(padding),
        max_x: (max_x + padding).min(width - 1),
        min_y: min_y.saturating_sub(padding),
        max_y: (max_y + padding).min(height - 1),
    })
}

/// Calculate score based on distance from center (10-ring scoring system)
/// Ring 1 (center) = 10 points, Ring 10 (outer) = 1 point
pub fn calculate_score(hit: (u32, u32), bounds: TargetBounds) -> u32 {
    let center_x = (bounds.min_x as f32 + bounds.max_x as f32) / 2.0;
    let center_y = (bounds.min_y as f32 + bounds.max_y as f32) / 2.0;

    let dx = hit.0 as f32 - center_x;
    let dy = hit.1 as f32 - center_y;
    let distance = (dx * dx + dy * dy).sqrt();

    let target_width = (bounds.max_x - bounds.min_x) as f32;
    let target_height = (bounds.max_y - bounds.min_y) as f32;
    let outer_radius = target_width.min(target_height) / 2.0;
    
    if outer_radius <= 0.0 {
        return 0;
    }

    let ring_width = outer_radius / 10.0;
    let ring_index = (distance / ring_width).floor() as i32;

    if ring_index >= 10 {
        return 0;
    }

    10 - ring_index as u32
}

/// Detect red laser dot in image
/// Algorithm: r > 200 && r > 2*g && r > 2*b
pub fn detect_red_laser(image_data: &[u8], image_id: String) -> Result<AnalysisResult, String> {
    // Load image from bytes
    let img = image::load_from_memory(image_data)
        .map_err(|e| format!("Failed to load image: {}", e))?;

    let (width, height) = img.dimensions();
    
    let mut max_red_intensity = 0u8;
    let mut laser_pos = None;

    // Scan all pixels for red laser
    for (x, y, pixel) in img.pixels() {
        let rgba = pixel.to_rgba();
        let [r, g, b, _] = rgba.0;

        // Red laser detection criteria
        if r > 200 && r > g.saturating_mul(2) && r > b.saturating_mul(2) {
            let red_intensity = r.saturating_sub(g.max(b));

            if red_intensity > max_red_intensity {
                max_red_intensity = red_intensity;
                laser_pos = Some((x, y));
            }
        }
    }

    // Build result
    if let Some((lx, ly)) = laser_pos {
        let target_bounds = detect_target_bounds(&img, 100).unwrap_or(TargetBounds {
            min_x: 0,
            max_x: width - 1,
            min_y: 0,
            max_y: height - 1,
        });

        let score = calculate_score((lx, ly), target_bounds);
        
        Ok(AnalysisResult {
            detected: true,
            position: Some(Position { x: lx, y: ly }),
            score: Some(score),
            max_red_intensity: Some(max_red_intensity),
            image_url: None, // Will be set by upload handler
            image_id,
        })
    } else {
        Ok(AnalysisResult {
            detected: false,
            position: None,
            score: None,
            max_red_intensity: None,
            image_url: None,
            image_id,
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_calculate_score_center() {
        let bounds = TargetBounds { min_x: 0, max_x: 100, min_y: 0, max_y: 100 };
        let score = calculate_score((50, 50), bounds);
        assert_eq!(score, 10); // Center should be 10
    }

    #[test]
    fn test_calculate_score_outer() {
        let bounds = TargetBounds { min_x: 0, max_x: 100, min_y: 0, max_y: 100 };
        let score = calculate_score((0, 0), bounds);
        assert!(score < 5); // Corner should be low score
    }
}
