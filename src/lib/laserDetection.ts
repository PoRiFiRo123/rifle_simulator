export interface LaserDetectionResult {
    detected: boolean;
    position?: { x: number; y: number };
    score?: number;
    maxRedIntensity?: number;
    targetBounds?: { minX: number; maxX: number; minY: number; maxY: number };
}

/**
 * Calculate score based on distance from center (10-ring scoring system)
 * Ring 1 (center) = 10 points, Ring 10 (outer) = 1 point
 */
/**
 * Detect the target boundaries by scanning for dark pixels (the rings)
 */
export function detectTargetBounds(
    imageData: ImageData,
    darkThreshold: number = 100
): { minX: number; maxX: number; minY: number; maxY: number } | undefined {
    const { data, width, height } = imageData;
    let minX = width;
    let maxX = 0;
    let minY = height;
    let maxY = 0;
    let found = false;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const index = (y * width + x) * 4;
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];

            // If pixel is dark (part of a ring)
            if (r < darkThreshold && g < darkThreshold && b < darkThreshold) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
                found = true;
            }
        }
    }

    if (!found) return undefined;

    // Add small padding to the bounds
    const padding = 5;
    return {
        minX: Math.max(0, minX - padding),
        maxX: Math.min(width - 1, maxX + padding),
        minY: Math.max(0, minY - padding),
        maxY: Math.min(height - 1, maxY + padding)
    };
}

/**
 * Calculate score based on distance from target center
 * Ring 1 (center) = 10 points, Ring 10 (outer) = 1 point
 */
export function calculateScore(
    hit: { x: number; y: number },
    bounds: { minX: number; maxX: number; minY: number; maxY: number }
): number {
    const centerX = (bounds.minX + bounds.maxX) / 2;
    const centerY = (bounds.minY + bounds.maxY) / 2;

    const dx = hit.x - centerX;
    const dy = hit.y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    const targetWidth = bounds.maxX - bounds.minX;
    const targetHeight = bounds.maxY - bounds.minY;
    const outerRadius = Math.min(targetWidth, targetHeight) / 2;
    
    if (outerRadius <= 0) return 0;

    const ringWidth = outerRadius / 10;
    const ringIndex = Math.floor(distance / ringWidth);

    if (ringIndex >= 10) {
        return 0;
    }

    return 10 - ringIndex;
}

/**
 * Detect red laser dot in image
 * Algorithm: r > 200 && r > 2*g && r > 2*b
 */
export function detectRedLaser(
    imageData: ImageData
): LaserDetectionResult {
    const { data, width, height } = imageData;

    let maxRedIntensity = 0;
    let laserPos: { x: number; y: number } | undefined;

    // Scan all pixels
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const index = (y * width + x) * 4;
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];

            // Red laser detection criteria
            if (r > 200 && r > g * 2 && r > b * 2) {
                const redIntensity = r - Math.max(g, b);

                if (redIntensity > maxRedIntensity) {
                    maxRedIntensity = redIntensity;
                    laserPos = { x, y };
                }
            }
        }
    }

    if (!laserPos) {
        return { detected: false };
    }

    // Detect target bounds for accurate scoring
    const targetBounds = detectTargetBounds(imageData) || {
        minX: 0,
        maxX: width - 1,
        minY: 0,
        maxY: height - 1
    };

    const score = calculateScore(laserPos, targetBounds);

    return {
        detected: true,
        position: laserPos,
        score,
        maxRedIntensity,
        targetBounds,
    };
}

/**
 * Draw crosshair at laser position on canvas
 */
export function drawCrosshair(
    ctx: CanvasRenderingContext2D,
    position: { x: number; y: number },
    size: number = 15
): void {
    const { x, y } = position;

    ctx.strokeStyle = '#00ff00'; // Green
    ctx.lineWidth = 2;

    // Horizontal line
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.stroke();

    // Vertical line
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();

    // Circle around hit point
    ctx.beginPath();
    ctx.arc(x, y, size / 2, 0, 2 * Math.PI);
    ctx.stroke();
}
