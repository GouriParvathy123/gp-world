import sharp from 'sharp';
for(const [name,mask] of [['seated','0'],['poses','1']]){
 let im=sharp(`private/assets/gp-world-3/masters/character/${name}.png`);if(name==='poses')im=im.extract({left:0,top:0,width:512,height:512});const {data,info}=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true}),m=await sharp(`private/assets/character-wardrobe/phase2-pilot/${mask}-regions-candidate.png`).ensureAlpha().raw().toBuffer();
 for(let i=0;i<data.length;i+=4)if(m[i]>150&&m[i]>m[i+1]*2&&m[i+3]){const l=(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/210;[64,94,73].forEach((v,c)=>data[i+c]=Math.round(v*l));}
 await sharp(data,{raw:info}).flatten({background:'#eee'}).resize(627).png().toFile(`private/assets/character-wardrobe/editor-review/${name}-pilot-reference.png`);
}
