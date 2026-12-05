/** Bounded RGB flood selection, deliberately not semantic/AI segmentation.
 * Each positive seed has its own colour reference; negative points form barriers.
 * Typed arrays bound memory usage to O(frame pixels), suitable for the local PC.
 */
export type MaskPrompt = {
    x: number;
    y: number;
    positive: boolean;
    garment: 'top' | 'bottom';
};
export function selectFromSeeds(pixels: Uint8ClampedArray, width: number, height: number, prompts: MaskPrompt[], garment: 'top' | 'bottom', radius: number, tolerance = 45) {
    const count = width * height, selected = new Uint8Array(count), seen = new Uint8Array(count), queue = new Int32Array(count);
    const negatives = prompts.filter(p => !p.positive);
    for (const seed of prompts.filter(p => p.positive && p.garment === garment)) {
        const sx = Math.max(0, Math.min(width - 1, Math.round(seed.x))), sy = Math.max(0, Math.min(height - 1, Math.round(seed.y))), start = sy * width + sx;
        const rgb = pixels.slice(start * 4, start * 4 + 3);
        seen.fill(0);
        let head = 0, tail = 1;
        queue[0] = start;
        seen[start] = 1;
        while (head < tail) {
            const n = queue[head++], x = n % width, y = Math.floor(n / width), i = n * 4;
            if (pixels[i + 3] < 200 || negatives.some(p => Math.hypot(p.x - x, p.y - y) <= radius) || Math.hypot(pixels[i] - rgb[0], pixels[i + 1] - rgb[1], pixels[i + 2] - rgb[2]) > tolerance)
                continue;
            selected[n] = 1;
            for (const next of [x > 0 ? n - 1 : -1, x < width - 1 ? n + 1 : -1, y > 0 ? n - width : -1, y < height - 1 ? n + width : -1])
                if (next >= 0 && !seen[next]) {
                    seen[next] = 1;
                    queue[tail++] = next;
                }
        }
    }
    return selected;
}
