import { artwork, frames, mask, review, save, getFrame } from '@/lib/mask-workbench';
import { createHash } from 'node:crypto';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
function allowed(req: Request) { if (process.env.NODE_ENV !== 'development')
    return false; try {
    const u = new URL('http://' + req.headers.get('host'));
    if (!['localhost', '127.0.0.1', '[::1]'].includes(u.hostname))
        return false;
    if (req.method === 'POST' && req.headers.get('origin') !== u.origin)
        return false;
    return true;
}
catch {
    return false;
} }
export async function GET(req: Request) { if (!allowed(req))
    return new Response(null, { status: 404 }); try {
    const u = new URL(req.url), id = u.searchParams.get('id');
    if (!id)
        return Response.json({ frames: await Promise.all(frames.map(async (f) => ({ ...f, ...await review(f.id) }))) });
    getFrame(id);
    if (u.searchParams.get('kind') === 'mask')
        return new Response(new Uint8Array(await mask(id)), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'no-store' } });
    const bytes = await artwork(id);
    return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'no-store', 'X-Source-Hash': createHash('sha256').update(bytes).digest('hex') } });
}
catch {
    return Response.json({ error: 'Unable to load registered frame' }, { status: 400 });
} }
export async function POST(req: Request) { if (!allowed(req))
    return new Response(null, { status: 404 }); if (Number(req.headers.get('content-length') || 0) > 15000000)
    return new Response(null, { status: 413 }); try {
    const text = await req.text();
    if (text.length > 15000000)
        return new Response(null, { status: 413 });
    const b = JSON.parse(text);
    return Response.json(await save(String(b.id), String(b.png), b.reviewed === true, String(b.sourceHash), b.prompts));
}
catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : 'Save failed' }, { status: 400 });
} }
