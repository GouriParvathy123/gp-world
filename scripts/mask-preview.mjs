import sharp from 'sharp';
const dir='private/assets/character-wardrobe/editor-review',ids=['seated-0','blink-0','seated-wave-0','poses-0'],tiles=[];
for(let row=0;row<ids.length;row++){
 const id=ids[row],files=[id==='poses-0'?'poses-original.png':id.replace('-0','')+'-original.png',id+'-corrected-overlay.png',id+'-recolour.png'];
 for(let col=0;col<files.length;col++)tiles.push({input:await sharp(dir+'/'+files[col]).resize(400,400).png().toBuffer(),left:col*400,top:row*430+30});
 tiles.push({input:Buffer.from(`<svg width="1200" height="30"><text x="10" y="22" font-family="sans-serif" font-size="17">${id} — Original | Garment overlay | Forest sweater / Lavender trousers</text></svg>`),left:0,top:row*430});
}
await sharp({create:{width:1200,height:1720,channels:4,background:'#eee'}}).composite(tiles).png().toFile(dir+'/reviewed-four-comparison.png');
const sequence=['seated-0','blink-0','seated-0','blink-0','seated-wave-0','seated-0'],raw=[];
for(const id of sequence)raw.push(await sharp(dir+'/'+id+'-recolour-native.png').flatten({background:'#eee'}).resize(512,512).ensureAlpha().raw().toBuffer());
await sharp(Buffer.concat(raw),{raw:{width:512,height:512*raw.length,pageHeight:512,channels:4}}).webp({loop:0,delay:[1500,140,1500,140,1200,1000]}).toFile(dir+'/reviewed-seated-preview.webp');
console.log(await sharp(dir+'/reviewed-seated-preview.webp',{animated:true}).metadata());
