use image::{GenericImage, GenericImageView, Pixel, Rgba, RgbaImage};
use show_image::{create_window, ImageInfo, ImageView};
use std::path::Path;

fn calculate_score(hit: (u32, u32), width: u32, height: u32) -> u32 {
    let center_x = width as f32 / 2.0;
    let center_y = height as f32 / 2.0;

    let dx = hit.0 as f32 - center_x;
    let dy = hit.1 as f32 - center_y;
    let distance = (dx * dx + dy * dy).sqrt();

    let outer_radius = (width.min(height) as f32) / 2.0;

    let ring_width = outer_radius / 10.0;

    let ring_index = (distance / ring_width).floor() as i32;

    if ring_index >= 10 {
        return 0;
    }

    10 - ring_index as u32
}

fn detect_red_laser(file_path: &Path) -> Result<(), Box<dyn std::error::Error>> {
    let img = image::open(file_path)?;
    let (width, height) = img.dimensions();

    let mut max_red_intensity = 0u8;
    let mut laser_pos = None;

    for (x, y, pixel) in img.pixels() {
        let rgba = pixel.to_rgba();
        let [r, g, b, _] = rgba.0;

        if r > 200 && r > g.saturating_mul(2) && r > b.saturating_mul(2) {
            let red_intensity = r.saturating_sub(g.max(b));

            if red_intensity > max_red_intensity {
                max_red_intensity = red_intensity;
                laser_pos = Some((x, y));
            }
        }
    }

    let Some((lx, ly)) = laser_pos else {
        println!("\n⚠ No laser detected on the target.");
        return Ok(());
    };

    println!("\n🎯 Laser Hit Position: ({}, {})", lx, ly);

    let score = calculate_score((lx, ly), width, height);
    println!("🏆 Score = {}\n", score);

    let mut annotated_img = img.to_rgba8();
    let crosshair_size = 15;

    for dx in -(crosshair_size as i32)..=(crosshair_size as i32) {
        let x = lx as i32 + dx;
        if x >= 0 && x < width as i32 {
            annotated_img.put_pixel(x as u32, ly, Rgba([0, 255, 0, 255]));
        }
    }

    for dy in -(crosshair_size as i32)..=(crosshair_size as i32) {
        let y = ly as i32 + dy;
        if y >= 0 && y < height as i32 {
            annotated_img.put_pixel(lx, y as u32, Rgba([0, 255, 0, 255]));
        }
    }

    let buffer = annotated_img.into_raw();
    let info = ImageInfo::rgba8(width, height);
    let image_view = ImageView::new(info, &buffer);

    let window = create_window("Laser Detection + Score", Default::default())?;
    window.set_image("result", image_view)?;

    println!("Close the window to end.");
    window.wait_until_destroyed()?;

    Ok(())
}

#[show_image::main]
fn main() -> Result<(), Box<dyn std::error::Error>> {
    detect_red_laser(Path::new(
        r"C:\Users\Rohan MR\Documents\rifle simulator\simulator\images\image.png",
    ))?;
    Ok(())
}
