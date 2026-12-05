import sharp from 'sharp';
for(const [name,r] of [['seated',{left:480,top:490,width:320,height:320}],['seated-wave',{left:480,top:480,width:320,height:320}],['poses',{left:220,top:175,width:165,height:170}]]) {
 const grid=Buffer.from(`<svg width="${r.width}" height="${r.height}">${Array.from({length:Math.ceil(r.width/20)},(_,i)=>`<path d="M${i*20} 0V${r.height}" stroke="blue" opacity=".3"/><text x="${i*20+1}" y="12" font-size="9" fill="blue">${r.left+i*20}</text>`).join('')}${Array.from({length:Math.ceil(r.height/20)},(_,i)=>`<path d="M0 ${i*20}H${r.width}" stroke="blue" opacity=".3"/><text x="1" y="${i*20+10}" font-size="9" fill="blue">${r.top+i*20}</text>`).join('')}</svg>`);
 const bytes=await sharp(`private/assets/gp-world-3/masters/character/${name}.png`).extract(r).composite([{input:grid}]).png().toBuffer(); await sharp(bytes).resize(r.width*2).png().toFile(`private/assets/character-wardrobe/editor-review/${name}-grid.png`);
}

