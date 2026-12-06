import {studioManifest,type AnimationName} from './illustrated-world';
import collection from './outfit-collection.json';
import released from './outfit-packs.generated.json';
import {outfitPackComplete,clipsForPack,type OutfitPack} from '@/lib/outfit-coverage';
export type CharacterAppearance={version:1;identity:'approved-gouri';outfitId?:string;top:{id:string;colour:string};bottom:{id:string;colour:string};hairstyle:string;accessories:{headphones:boolean;flower:boolean;glasses:boolean;ribbon:string|null};footwear:string};
export const originalAppearance:CharacterAppearance={version:1,identity:'approved-gouri',top:{id:'knitted-sweater',colour:'original'},bottom:{id:'relaxed-trousers',colour:'original'},hairstyle:'original-curls',accessories:{headphones:true,flower:true,glasses:false,ribbon:null},footwear:'original-sneakers'};
export const garmentColours=[['Vanilla cream','#E8D8BB'],['Matcha','#89966B'],['Dusty rose','#C38E98'],['Burgundy','#783E4D'],['Lavender','#A79ABF'],['Powder blue','#98B5CB'],['Mocha','#94715C'],['Forest green','#405E49'],['Espresso','#49352D'],['Terracotta','#B87559'],['Muted navy','#46546E'],['Warm ivory','#F0E6D3']] as const;
export const requiredActions=Object.keys(studioManifest.clips) as AnimationName[];
const packs=released as Record<string,OutfitPack>;
export function outfitId(a:CharacterAppearance){return a.outfitId||'original';}
export function outfitAvailable(id:string){return id==='original'||Boolean(collection.some(o=>o.id===id)&&outfitPackComplete(packs[id],id));}
export const appearanceCatalogue=collection.map(o=>({...o,available:outfitAvailable(o.id),reason:outfitAvailable(o.id)?'Ready for every adventure.':'Coming soon — a new illustrated outfit.'}));
export function appearanceForOutfit(id:string):CharacterAppearance{
 if(id==='original')return structuredClone(originalAppearance);
 const o=collection.find(o=>o.id===id);if(!o)throw Error('Unknown outfit');
 return {version:1,identity:'approved-gouri',outfitId:id,top:{id:o.top,colour:o.topColour},bottom:{id:o.bottom,colour:o.bottomColour},hairstyle:o.hairstyle,accessories:{headphones:o.headphones,flower:o.flower,glasses:o.glasses,ribbon:null},footwear:'original-sneakers'};
}
export function appearanceSupported(value:unknown):value is CharacterAppearance{
 if(!value||typeof value!=='object')return false;const a=value as CharacterAppearance,id=outfitId(a);
 if(!outfitAvailable(id))return false;const expected=appearanceForOutfit(id);
 return a.version===1&&a.identity==='approved-gouri'&&a.top?.id===expected.top.id&&a.top.colour===expected.top.colour&&a.bottom?.id===expected.bottom.id&&a.bottom.colour===expected.bottom.colour&&a.hairstyle===expected.hairstyle&&a.accessories?.headphones===expected.accessories.headphones&&a.accessories.flower===expected.accessories.flower&&a.accessories.glasses===expected.accessories.glasses&&a.accessories.ribbon===null&&a.footwear==='original-sneakers';
}
export function readAppearance(value:unknown):CharacterAppearance{return appearanceSupported(value)?structuredClone(value):structuredClone(originalAppearance);}
/** Unsupported looks must never fall back to the original during an action. */
export function resolveAppearanceClips(appearance:CharacterAppearance){if(!appearanceSupported(appearance))throw Error('Appearance has incomplete verified coverage.');return outfitId(appearance)==='original'?studioManifest.clips:clipsForPack(packs[outfitId(appearance)]);}
export function resolveAppearance(appearance:CharacterAppearance,action:AnimationName){const clip=resolveAppearanceClips(appearance)[action];if(!clip)throw Error('Unavailable character action: '+action);return clip;}
export function appearanceTexturePaths(appearance:CharacterAppearance){return [...new Set(Object.values(resolveAppearanceClips(appearance)).map(c=>c.src))];}
