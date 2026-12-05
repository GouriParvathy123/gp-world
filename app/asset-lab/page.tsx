/* eslint-disable @next/next/no-img-element */
import {notFound} from 'next/navigation';
import {studioManifest} from '@/content/illustrated-world';
import {validateStudio} from '@/lib/illustrated-engine';
export const metadata={title:'Local Illustrated Asset Workbench',robots:{index:false,follow:false}};
export default function AssetLab(){
  if(process.env.NODE_ENV==='production')notFound();
  const issues=validateStudio(studioManifest);
  return <main id="main" className="asset-lab"><span className="game-eyebrow">LOCAL ARTWORK WORKBENCH / GP_WORLD 3.0</span><h1>One girl. One little world.</h1><p>Reference-guided illustrated assets for the Matcha & Mocha studio. The supplied PNG remains the identity reference. Generated poses require visual review; matching artwork is never assumed to be pixel-identical.</p><div className="asset-status"><strong>Integration status: {studioManifest.artStatus}</strong>{issues.length?<ul>{issues.map(i=><li key={i}>{i}</li>)}</ul>:<p>Core seated, blink, walk and environment metadata are present. This check validates integration, not artistic approval.</p>}</div><div className="asset-lab-grid">{Object.entries(studioManifest.clips).map(([name,clip])=><figure key={name}><img src={clip.src} alt={`${name} illustrated character source; transparency shown on a checkerboard`}/><figcaption>{name} / {clip.frames.length} frame{clip.frames.length===1?'':'s'}</figcaption></figure>)}</div><h2>Environment layers</h2><div className="asset-lab-grid">{[...new Set(studioManifest.layers.flatMap(l=>[l.day,l.night]))].map(path=><figure key={path}><img src={path} alt={`Illustrated environment asset ${path.split('/').at(-1)}`}/><figcaption>{path}</figcaption></figure>)}</div><h2>Animation metadata</h2><pre>{JSON.stringify(studioManifest.clips,null,2)}</pre></main>;
}
