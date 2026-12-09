export type CardSide='left'|'right';
/** Use rendered screen bounds and a short, capped velocity projection with a central dead band. */
export function nextCardSide(side:CardSide,center:number,width:number,velocity:number):CardSide{
 if(!Number.isFinite(center)||width<=0)return side;
 const projected=center+Math.max(-width*.08,Math.min(width*.08,velocity*.22));
 if(side==='left'&&projected<width*.42)return 'right';
 if(side==='right'&&projected>width*.58)return 'left';
 return side;
}
