export const portfolioApps=['Profile','Career','Projects','Skills','Knowledge','Achievements','Playground','Gallery','Terminal','Music','Wardrobe','Connect','Resume','Settings'] as const;
export type PortfolioApp=typeof portfolioApps[number];
export type AppName=PortfolioApp|'Help'|'Credits'|'Notifications';
export type OSDestination=AppName|'Desktop';
export const appRegistry:{name:AppName;description:string;keywords:string}[]=[
 {name:'Profile',description:'The person behind the systems',keywords:'about gouri engineer vit personality interests'},
 {name:'Career',description:'A connected professional journey',keywords:'experience internship doppelio ltm bluetooth mqtt python'},
 {name:'Projects',description:'Engineering dossiers and diagrams',keywords:'ble android esp32 crop theft iot architecture portfolio work'},
 {name:'Skills',description:'Tools, connections and evidence',keywords:'python java kotlin sql docker grafana testing skill tree'},
 {name:'Knowledge',description:'Qualifications and ongoing curiosity',keywords:'education vit school certifications courses learning ai'},
 {name:'Achievements',description:'Milestones and visitor discoveries',keywords:'trophy leadership hackerrank bharatanatyam awards inventory'},
 {name:'Playground',description:'Six working engineering experiments',keywords:'ble mqtt sensors telemetry signals circuit ai simulation lab'},
 {name:'Gallery',description:'A creative scrapbook',keywords:'painting gouache photography bharatanatyam dance art'},
 {name:'Terminal',description:'A curiosity console',keywords:'commands help shell console secrets matcha'},
 {name:'Music',description:'Original studio soundscapes',keywords:'audio rain ambience headphones volume sound'},
 {name:'Wardrobe',description:'Character preview, saved outfits and artwork coverage',keywords:'clothes clothing appearance outfits hair wardrobe'},
 {name:'Connect',description:'Start the next conversation',keywords:'contact email linkedin github hello mail'},
 {name:'Resume',description:'The public professional résumé',keywords:'cv resume download pdf qualifications'},
 {name:'Settings',description:'Make this desktop your own',keywords:'wallpaper theme accent accessibility motion icons widgets companion reset'},
 {name:'Help',description:'Your guide to the World and desktop',keywords:'keyboard shortcuts navigation controls'},
 {name:'Credits',description:'How this little world was made',keywords:'about version artwork licences fonts'},
 {name:'Notifications',description:'Your desktop journal',keywords:'notifications history discoveries unlocks'},
];
export function parseApp(value:string|null|undefined):AppName|null{const query=(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\.app$/,'');return appRegistry.find(a=>a.name.toLowerCase()===query)?.name??null;}
export function appLink(app:OSDestination='Desktop',item?:string){const params=new URLSearchParams();if(app!=='Desktop')params.set('app',app);if(item)params.set('item',item);return `/gourios${params.size?'?'+params.toString():''}`;}
export const wallpapers=[
 {id:'morning',name:'Matcha Morning',description:'Sunlight, warm wood and a room for ideas.'},
 {id:'rain',name:'Rainy Mocha',description:'Rain on the studio window, warm lamps inside.'},
 {id:'midnight',name:'Midnight Studio',description:'Moonlight and quiet electronic signals.'},
 {id:'universe',name:'Connected Universe',description:'A constellation of circuits and moving packets.'},
 {id:'cherry',name:'Cherry Blossom',description:'A peaceful spring landscape.'},
 {id:'forest',name:'Sunlit Forest',description:'A winding path beneath a green canopy.'},
 {id:'lake',name:'Moonlit Lake',description:'A quiet lake beneath the moon.'},
] as const;
export type WallpaperId=typeof wallpapers[number]['id'];
export const widgetNames=['clock','notes','music','progress','project','learning'] as const;
export type WidgetName=typeof widgetNames[number];
