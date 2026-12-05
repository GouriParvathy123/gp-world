// Render existing walk masks for inspection; does NOT generate or approve masks.
import sharp from 'sharp';
const tiles=[];
for(let f=0;f<6;f++){
 const id='walk-'+f,src=Buffer.from(await(await fetch('http://127.0.0.1:3000/api/mask-editor?id='+id)).arrayBuffer()),{data,info}=await sharp(src).ensureAlpha().raw().toBuffer({resolveWithObject:true}),m=await sharp(Buffer.from(await(await fetch('http://127.0.0.1:3000/api/mask-editor?id='+id+'&kind=mask')).arrayBuffer())).ensureAlpha().raw().toBuffer(),out=Buffer.from(data);
 for(let i=0;i<out.length;i+=4)if(m[i+3]){const top=m[i]>m[i+1],rgb=top?[64,94,73]:[167,154,191],a=m[i+3]/255,l=(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/(top?210:100);for(let c=0;c<3;c++)out[i+c]=Math.round(data[i+c]*(1-a)+Math.min(255,rgb[c]*l)*a);}
 const png=await sharp(out,{raw:info}).flatten({background:'#eee'}).png().toBuffer();tiles.push({input:png,left:f%3*512,top:Math.floor(f/3)*512});
}
await sharp({create:{width:1536,height:1024,channels:4,background:'#eee'}}).composite(tiles).png().toFile('private/assets/character-wardrobe/editor-review/walk-existing-review.png');
