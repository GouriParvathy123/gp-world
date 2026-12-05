'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { selectFromSeeds } from '@/lib/mask-selection';
type Frame = {
    id: string;
    frame: {
        w: number;
        h: number;
    };
    reviewed: boolean;
};
type Prompt = {
    x: number;
    y: number;
    positive: boolean;
    garment: 'top' | 'bottom';
};
export default function MaskEditor() {
    const [frames, setFrames] = useState<Frame[]>([]), [index, setIndex] = useState(0), [garment, setGarment] = useState<'top' | 'bottom'>('top'), [tool, setTool] = useState('add'), [size, setSize] = useState(12), [opacity, setOpacity] = useState(.5), [zoom, setZoom] = useState(.6), [colour, setColour] = useState('#405e49'), [recolour, setRecolour] = useState(false), [reviewed, setReviewed] = useState(false), [status, setStatus] = useState('Loading'), [copyId, setCopyId] = useState(''), [dirty, setDirty] = useState(false), [prompts, setPrompts] = useState<Prompt[]>([]);
    const canvas = useRef<HTMLCanvasElement>(null), mask = useRef<HTMLCanvasElement | null>(null), source = useRef<HTMLCanvasElement | null>(null), history = useRef<ImageData[]>([]), redo = useRef<ImageData[]>([]), hash = useRef(''), loaded = useRef(''), drawing = useRef(false), last = useRef<{
        x: number;
        y: number;
    } | null>(null), pan = useRef<{
        x: number;
        y: number;
        left: number;
        top: number;
    } | null>(null), scroller = useRef<HTMLDivElement>(null), current = frames[index];
    const render = useCallback(() => { const view = canvas.current, s = source.current, m = mask.current; if (!view || !s || !m)
        return; const ctx = view.getContext('2d')!; ctx.clearRect(0, 0, view.width, view.height); ctx.drawImage(s, 0, 0); if (recolour) {
        const base = s.getContext('2d')!.getImageData(0, 0, s.width, s.height), regions = m.getContext('2d')!.getImageData(0, 0, s.width, s.height), rgb = [1, 3, 5].map(i => parseInt(colour.slice(i, i + 2), 16));
        for (let i = 0; i < base.data.length; i += 4) {
            if ((garment === 'top' ? regions.data[i] > regions.data[i + 1] : regions.data[i + 1] > regions.data[i]) && regions.data[i + 3]) {
                const a = regions.data[i + 3] / 255, l = (.2126 * base.data[i] + .7152 * base.data[i + 1] + .0722 * base.data[i + 2]) / (garment === 'top' ? 210 : 100);
                for (let c = 0; c < 3; c++)
                    base.data[i + c] = base.data[i + c] * (1 - a) + Math.min(255, rgb[c] * l) * a;
            }
        }
        ctx.putImageData(base, 0, 0);
    }
    else {
        ctx.globalAlpha = opacity;
        ctx.drawImage(m, 0, 0);
        ctx.globalAlpha = 1;
    } for (const p of prompts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(4, size / 2), 0, Math.PI * 2);
        ctx.strokeStyle = p.positive ? '#00c8ff' : '#ff15b5';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
    } }, [opacity, recolour, colour, garment, prompts, size]);
    const renderLatest = useRef(render);
    useEffect(() => { renderLatest.current = render; render(); }, [render]);
    useEffect(() => { void fetch('/api/mask-editor').then(r => {if(!r.ok)throw Error('Local mask API unavailable');return r.json();}).then(b => { setFrames(b.frames); setStatus('Select a frame; brush edits stay local until saved.'); }).catch(e=>setStatus(String(e))); }, []);
    useEffect(() => { if (!current || loaded.current === current.id)
        return; let cancelled = false; void (async () => { setStatus('Loading ' + current.id); const response = await fetch('/api/mask-editor?id=' + current.id), blob = await response.blob(), original = await createImageBitmap(blob), regions = await createImageBitmap(await (await fetch('/api/mask-editor?id=' + current.id + '&kind=mask')).blob()); if (cancelled) {
        original.close();
        regions.close();
        return;
    } const s = document.createElement('canvas'), m = document.createElement('canvas'); s.width = m.width = current.frame.w; s.height = m.height = current.frame.h; s.getContext('2d')!.drawImage(original, 0, 0); m.getContext('2d')!.drawImage(regions, 0, 0); original.close(); regions.close(); source.current = s; mask.current = m; hash.current = response.headers.get('X-Source-Hash') || ''; canvas.current!.width = s.width; canvas.current!.height = s.height; history.current = []; redo.current = []; setPrompts([]); setReviewed(current.reviewed); setDirty(false); loaded.current = current.id; setStatus(current.id + ' loaded at native dimensions'); renderLatest.current(); })().catch(e=>{if(!cancelled)setStatus('Frame load failed: '+String(e));}); return () => { cancelled = true; }; }, [current]);
    // Rendering controls must not reload a dirty frame.
    useEffect(() => { const guard = (e: BeforeUnloadEvent) => { if (dirty)
        e.preventDefault(); }; window.addEventListener('beforeunload', guard); return () => window.removeEventListener('beforeunload', guard); }, [dirty]);
    function checkpoint() { const m = mask.current;if(!m)return; history.current.push(m.getContext('2d')!.getImageData(0, 0, m.width, m.height)); if (history.current.length > 12)
        history.current.shift(); redo.current = []; setDirty(true); setReviewed(false); }
    function undo(forward = false) { const m = mask.current; if (!m)
        return; const from = forward ? redo : history, to = forward ? history : redo, item = from.current.pop(); if (!item)
        return; to.current.push(m.getContext('2d')!.getImageData(0, 0, m.width, m.height)); m.getContext('2d')!.putImageData(item, 0, 0); setDirty(true); setReviewed(false); render(); }
    function point(e: React.PointerEvent) { const b = canvas.current!.getBoundingClientRect(); return { x: (e.clientX - b.left) * canvas.current!.width / b.width, y: (e.clientY - b.top) * canvas.current!.height / b.height }; }
    function paint(p: {
        x: number;
        y: number;
    }) { const ctx = mask.current!.getContext('2d')!; ctx.globalCompositeOperation = tool === 'erase' ? 'destination-out' : 'source-over'; ctx.strokeStyle = ctx.fillStyle = garment === 'top' ? '#ff0000' : '#00ff00'; ctx.lineWidth = size; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); if (last.current) {
        ctx.moveTo(last.current.x, last.current.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
    }
    else {
        ctx.arc(p.x, p.y, size / 2, 0, Math.PI * 2);
        ctx.fill();
    } ctx.globalCompositeOperation = 'source-over'; last.current = p; render(); }
    function navigate(i: number) { if (dirty && !confirm('Discard unsaved mask edits?'))
        return; setIndex(Math.max(0, Math.min(frames.length - 1, i))); }
    async function persist() {
        if (!current || !mask.current || loaded.current!==current.id) return;
        try {
            const r = await fetch('/api/mask-editor', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:current.id,png:mask.current.toDataURL(),sourceHash:hash.current,reviewed,prompts})});
            const b=await r.json();if(!r.ok)throw Error(b.error);
            setDirty(false);setFrames(old=>old.map(f=>f.id===current.id?{...f,reviewed}:f));
            setStatus('Saved '+current.id+(reviewed?' as visually reviewed':' as corrected draft'));
        } catch(e){setStatus('Save failed: '+String(e));}
    }
    function grow() { if (!source.current || !mask.current)
        return; const s = source.current, im = s.getContext('2d')!.getImageData(0, 0, s.width, s.height), ctx = mask.current.getContext('2d')!, out = ctx.getImageData(0, 0, s.width, s.height), seeds = prompts.filter(p => p.positive && p.garment === garment); if (!seeds.length) {
        setStatus('Add positive seeds first; negative seeds exclude nearby pixels.');
        return;
    } checkpoint(); const selected = selectFromSeeds(im.data, s.width, s.height, prompts, garment, size); for (let n = 0; n < selected.length; n++)
        if (selected[n]) {
            const i = n * 4;
            out.data[i] = garment === 'top' ? 255 : 0;
            out.data[i + 1] = garment === 'bottom' ? 255 : 0;
            out.data[i + 2] = 0;
            out.data[i + 3] = 255;
        }
        // Negative points also correct an already-present candidate mask.
        for(const p of prompts.filter(p=>!p.positive))for(let y=Math.max(0,Math.floor(p.y-size));y<Math.min(s.height,p.y+size);y++)for(let x=Math.max(0,Math.floor(p.x-size));x<Math.min(s.width,p.x+size);x++)if(Math.hypot(x-p.x,y-p.y)<=size)out.data[(y*s.width+x)*4+3]=0;
        ctx.putImageData(out, 0, 0); render(); setStatus('Local seed-assisted candidate added. Inspect boundaries; this is not SAM or automatic approval.'); }
    return <div className="mask-workbench"><h1>Private garment mask editor</h1><p>{frames.filter(f => f.reviewed).length}/{frames.length} reviewed | {dirty ? 'Unsaved edits' : 'Saved state'} | Native coordinates retained</p><div className="mask-toolbar"><button onClick={() => navigate(index - 1)}>Previous</button><label>Character frame<select aria-label="Character frame" value={index} onChange={e => navigate(Number(e.target.value))}>{frames.map((f, i) => <option key={f.id} value={i}>{f.id}{f.reviewed ? ' (reviewed)' : ''}</option>)}</select></label><button onClick={() => navigate(index + 1)}>Next</button><label>Garment<select aria-label="Garment" value={garment} onChange={e => setGarment(e.target.value as 'top' | 'bottom')}><option value="top">Sweater | red</option><option value="bottom">Trousers | green</option></select></label><label>Tool<select aria-label="Tool" value={tool} onChange={e => setTool(e.target.value)}>{['add', 'erase', 'pan', 'positive seed', 'negative seed'].map(t => <option key={t}>{t}</option>)}</select></label><label>Brush size<input type="range" min="1" max="100" value={size} onChange={e => setSize(+e.target.value)}/>{size}px</label><label>Overlay opacity<input type="range" min="0" max="1" step=".05" value={opacity} onChange={e => setOpacity(+e.target.value)}/></label><label>Zoom<input type="range" aria-label="Zoom" min=".2" max="3" step=".1" value={zoom} onChange={e => setZoom(+e.target.value)}/>{Math.round(zoom * 100)}%</label><button onClick={() => undo()}>Undo</button><button onClick={() => undo(true)}>Redo</button><button onClick={grow}>Grow from positive seeds</button><button onClick={() => setPrompts([])}>Clear seeds ({prompts.length})</button><label><input type="checkbox" checked={recolour} onChange={e => setRecolour(e.target.checked)}/>Recolour preview</label><input aria-label="Preview garment colour" type="color" value={colour} onChange={e => setColour(e.target.value)}/><select aria-label="Copy mask from frame" value={copyId} onChange={e => setCopyId(e.target.value)}><option value="">Copy from...</option>{frames.filter(f => f.frame.w === current?.frame.w && f.frame.h === current?.frame.h).map(f => <option key={f.id}>{f.id}</option>)}</select><button disabled={!copyId} onClick={async () => { const bitmap = await createImageBitmap(await (await fetch('/api/mask-editor?id=' + copyId + '&kind=mask')).blob()); checkpoint(); const ctx = mask.current!.getContext('2d')!; ctx.clearRect(0, 0, mask.current!.width, mask.current!.height); ctx.drawImage(bitmap, 0, 0); bitmap.close(); render(); }}>Copy mask</button><label><input type="checkbox" checked={reviewed} onChange={e => { setReviewed(e.target.checked); setDirty(true); }}/>I inspected both garments and protected boundaries</label><button onClick={persist}>Save corrected mask</button></div><p role="status">{status}</p><div ref={scroller} className="mask-viewport"><canvas ref={canvas} style={{ width: current ? current.frame.w * zoom : 512, height: current ? current.frame.h * zoom : 512 }} onPointerDown={e => { if(!current||!mask.current||loaded.current!==current.id)return; e.currentTarget.setPointerCapture(e.pointerId); if (tool === 'pan') {
        pan.current = { x: e.clientX, y: e.clientY, left: scroller.current!.scrollLeft, top: scroller.current!.scrollTop };
        return;
    } const p = point(e); if (tool.includes('seed')) {
        setPrompts(old => [...old, { ...p, positive: tool === 'positive seed', garment }]);
        return;
    } checkpoint(); drawing.current = true; last.current = null; paint(p); }} onPointerMove={e => { if (pan.current) {
        scroller.current!.scrollLeft = pan.current.left + pan.current.x - e.clientX;
        scroller.current!.scrollTop = pan.current.top + pan.current.y - e.clientY;
    }
    else if (drawing.current)
        paint(point(e)); }} onPointerUp={() => { drawing.current = false; last.current = null; pan.current = null; }} onPointerCancel={() => { drawing.current = false; last.current = null; pan.current = null; }}/></div></div>;
}
