import { studioManifest } from '@/content/illustrated-world';
import path from 'node:path';
import { readFile, mkdir, writeFile, rename, copyFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import sharp from 'sharp';
const root = path.resolve('private/assets/character-wardrobe/editor');
export const frames = [...new Map(Object.values(studioManifest.clips).flatMap(c => c.frames.map(f => { const name = path.basename(c.src, '.webp'), index = f.w === 1254 ? 0 : f.y / 512 * 3 + f.x / 512; return [`${name}-${index}`, { id: `${name}-${index}`, name, index, frame: f }] as const; }))).values()];
export function getFrame(id: string) { const f = frames.find(f => f.id === id); if (!f)
    throw Error('Unknown frame'); return f; }
export async function artwork(id: string) { const f = getFrame(id); return sharp(path.resolve(`private/assets/gp-world-3/masters/character/${f.name}.png`)).extract({ left: f.frame.x, top: f.frame.y, width: f.frame.w, height: f.frame.h }).png().toBuffer(); }
export async function review(id: string) { getFrame(id); try {
    const record = JSON.parse(await readFile(path.join(root, id + '.json'), 'utf8'));
    if (record.reviewed) {
        const sourceHash = createHash('sha256').update(await artwork(id)).digest('hex'), maskHash = createHash('sha256').update(await readFile(path.join(root, id + '.png'))).digest('hex');
        if (record.sourceHash !== sourceHash || record.maskHash !== maskHash)
            return { ...record, reviewed: false, stale: true };
    }
    return record;
}
catch {
    return { reviewed: false };
} }
export async function mask(id: string) {
    const f = getFrame(id);
    try {
        return await readFile(path.join(root, id + '.png'));
    }
    catch { }
    const candidates: Record<string, string> = { seated: 'phase2-pilot/0-regions-candidate.png', blink: 'coverage/seated-candidates/blink-candidate.png', 'seated-wave': 'coverage/seated-candidates/seated-wave-candidate.png', walk: 'masters/walk-mask-candidate.png', 'walk-front': 'masters/walk-front-mask-candidate.png' };
    const source = f.name === 'poses' && f.index === 0 ? 'phase2-pilot/1-regions-candidate.png' : candidates[f.name];
    if (source) {
        try {
            let im = sharp(path.resolve('private/assets/character-wardrobe', source));
            const m = await im.metadata();
            if (f.frame.w === 512 && m.width !== 512)
                im = im.resize(1536, 1024).extract({ left: f.frame.x, top: f.frame.y, width: 512, height: 512 });
            else
                im = im.resize(f.frame.w, f.frame.h);
            const { data, info } = await im.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
            for (let i = 0; i < data.length; i += 4) {
                const top = data[i] > 150 && data[i] > data[i + 1] * 2, bot = data[i + 1] > 150 && data[i + 1] > data[i] * 2;
                data[i] = top ? 255 : 0;
                data[i + 1] = bot ? 255 : 0;
                data[i + 2] = 0;
                data[i + 3] = top || bot ? data[i + 3] : 0;
            }
            return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
        }
        catch { }
    }
    return sharp({ create: { width: f.frame.w, height: f.frame.h, channels: 4, background: '#00000000' } }).png().toBuffer();
}
export async function save(id: string, png: string, reviewed: boolean, sourceHash: string, prompts: unknown) {
    const f = getFrame(id), source = await artwork(id), hash = createHash('sha256').update(source).digest('hex');
    if (hash !== sourceHash)
        throw Error('Source changed; reload frame');
    if (!/^data:image\/png;base64,/.test(png) || png.length > 14000000)
        throw Error('Invalid mask payload');
    const bytes = Buffer.from(png.split(',')[1], 'base64'), metadata = await sharp(bytes, { limitInputPixels: 1600000 }).metadata();
    if (metadata.width !== f.frame.w || metadata.height !== f.frame.h)
        throw Error('Mask dimensions do not match frame');
    const a = await sharp(source).ensureAlpha().raw().toBuffer(), { data } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let pixels = 0;
    for (let i = 0; i < data.length; i += 4) {
        const top = data[i] > data[i + 1], bottom = data[i + 1] > data[i];
        data[i] = top ? 255 : 0;
        data[i + 1] = bottom ? 255 : 0;
        data[i + 2] = 0;
        data[i + 3] = top || bottom ? Math.min(data[i + 3], a[i + 3]) : 0;
        if (data[i + 3])
            pixels++;
    }
    if (reviewed && !pixels)
        throw Error('Empty masks cannot be reviewed');
    await mkdir(root, { recursive: true });
    try {
        await copyFile(path.join(root, id + '.png'), path.join(root, id + `.${Date.now()}.backup.png`));
    }
    catch { }
    const target = path.join(root, id + '.png'), temp = path.join(root, id + `.${randomUUID()}.tmp`), normalized = await sharp(data, { raw: { width: f.frame.w, height: f.frame.h, channels: 4 } }).png().toBuffer();
    await writeFile(temp, normalized);
    await rename(temp, target);
    const record = { id, reviewed, sourceHash: hash, maskHash: createHash('sha256').update(normalized).digest('hex'), width: f.frame.w, height: f.frame.h, updated: new Date().toISOString(), prompts, pixels };
    // Production-ready local exports require an explicit visual review, never a candidate run.
    if (reviewed) {
        const production = path.resolve(root, '../production');
        await mkdir(production, { recursive: true });
        await writeFile(path.join(production, id + '.png'), normalized);
        await writeFile(path.join(production, id + '.json'), JSON.stringify(record, null, 2));
    }
    // Publish review status only after its production export has succeeded.
    await writeFile(path.join(root, id + '.json'), JSON.stringify(record, null, 2));
    return { id, reviewed, pixels };
}
