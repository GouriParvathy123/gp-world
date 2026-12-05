/** Small, shared game UI glyphs. Character and environment artwork are untouched. */
const paths:Record<string,string>={
  Wardrobe:'M2 1h12v14H2M8 1v14M5 7v2M11 7v2M4 3h2M10 3h2',
  Profile:'M6 3h4v1h2v5h-2v2H6V9H4V4h2M3 12h10v3H3',
  Career:'M6 2h4v2h4v10H2V4h4M6 4h4V3H6M2 7h12v2H2',
  Projects:'M5 2h6v2h3v3h-2v5H4V7H2V4h3M6 6h4v4H6M2 13h12v2H2',
  Skills:'M7 1h2v4h4v2H9v3h5v4h-4v-3H6v3H2v-4h5V7H3V5h4',
  Knowledge:'M1 3h6l1 1 1-1h6v11H9l-1 1-1-1H1M8 5v8M3 6h3M10 6h3',
  Achievements:'M5 2h6v6l-2 2v3h3v2H4v-2h3v-3L5 8M2 3h3v5H3V6H2M11 3h3v3h-1v2h-2',
  Gallery:'M2 2h12v12H2M3 11l3-4 3 3 2-2 2 3M10 4h2v2h-2',
  Resume:'M3 1h7l3 3v11H3M9 2v3h3M5 7h6M5 10h6M5 12h4',
  Terminal:'M1 3h14v11H1M4 6l2 2-2 2M8 11h4',
  Music:'M6 3h7v8h-2V5H8v7H5v2H2v-3h4M10 10h3v3h-3',
  Settings:'M6 1h4v3h3v2h2v4h-2v3h-3v2H6v-2H3v-3H1V6h2V4h3M6 6v4h4V6Z',
  Help:'M4 3h8v2h2v3h-4v3H7V7h4V5H5v2H2V5h2M7 13h3v2H7',
  Credits:'M7 2h2v2H7M7 6h2v8H7M4 14h8',
  World:'M3 2h10v13H3M5 4v11h6V4M9 8v2',
  Connect:'M1 3h14v11H1M2 4l6 5 6-5',
  Playground:'M5 1h6M6 1v5l-4 7v2h12v-2l-4-7V1M4 10h8M6 12h2M10 13h1',
  Notifications:'M6 2h4v2h2v7l2 2H2l2-2V4h2M6 15h4',
  Cat:'M2 2h3v3h6V2h3v10h-2v2H4v-2H2M4 8h2M10 8h2M7 11h2',
};
export default function PixelIcon({name,className=''}:{name:string;className?:string}){return <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="miter" shapeRendering="crispEdges" aria-hidden="true"><path d={paths[name]||paths.Projects}/></svg>;}
