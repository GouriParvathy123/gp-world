export type ZoneId = 'avatar' | 'computer' | 'electronics' | 'library' | 'achievements' | 'art' | 'camera' | 'dance';
export const zones: { id: ZoneId; label: string; icon: string; collectible: string; position: [number, number, number]; description: string }[] = [
  { id:'avatar',label:'Meet Gouri',icon:'♡',collectible:'A little curiosity',position:[-.8,0,1.7],description:'Software engineer, creative explorer and the person behind this world.' },
  { id:'computer',label:'GouriOS',icon:'⌘',collectible:'The first line of code',position:[0,0,-1.8],description:'Open the virtual computer: career, projects, terminal and more.' },
  { id:'electronics',label:'Engineering workbench',icon:'⌁',collectible:'A connected circuit',position:[-3.8,0,.15],description:'Bluetooth, virtual devices, sensors and signals. Try the Playground.' },
  { id:'library',label:'Knowledge library',icon:'▤',collectible:'An unfinished notebook',position:[-4,0,-2.35],description:'VIT, electronics and communication, courses and a continuing learning journey.' },
  { id:'achievements',label:'Achievement shelf',icon:'☆',collectible:'A small golden star',position:[1,0,-2.8],description:'Verified academic, coding, dance and leadership accomplishments.' },
  { id:'art',label:'Creative corner',icon:'✿',collectible:'A matcha paintbrush',position:[4.3,0,-.7],description:'Painting, gouache and drawing. Decorative studies await personal artwork.' },
  { id:'camera',label:'Through the lens',icon:'◎',collectible:'A pocket of light',position:[4.5,0,1],description:'A photography interest, with room for an approved personal collection.' },
  { id:'dance',label:'Find your rhythm',icon:'♪',collectible:'A pair of ankle bells',position:[2.9,0,2],description:'16+ years of classical dance, Team Maya and VIT Dance Club.' },
];
export const visitorAwards = {
  avatar:'Meet the Engineer', computer:'Hello, World!', electronics:'Signal Found', library:'Bookworm',
  achievements:'Hall of Fame', art:'Colour Collector', camera:'Through the Lens', dance:'Find Your Rhythm',
  circuit:'Circuit Solver', explorer:'World Explorer', secret:'A Secret, Softly Found',
} as const;
export type VisitorAward = keyof typeof visitorAwards;
export type CharacterAction = 'idle'|'sit'|'wave'|'walk'|'type'|'book'|'electronics'|'paint'|'camera'|'celebrate';
export type Chapter = {id:number;title:string;kicker:string;heading:string;text:string;zone:ZoneId;action:CharacterAction;character:[number,number,number];camera:[number,number,number];target:[number,number,number];fov:number};
export const chapters:Chapter[]=[
  {
    "id": 0,
    "title": "Entering my world",
    "kicker": "00 / A LITTLE WORLD. MANY CONNECTED THREADS.",
    "heading": "Make yourself at home.",
    "text": "A studio for connected systems, creative practice and things still waiting to be discovered. Come in. There is a story in every corner.",
    "zone": "avatar",
    "action": "sit",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 1,
    "title": "Hello, World!",
    "kicker": "01 / THE PERSON BEHIND THE PIXELS",
    "heading": "Hey, I am Gouri.",
    "text": "Software engineer in Bengaluru. Electronics and communication at my foundation; connected systems, art and a little curiosity in my everyday life.",
    "zone": "avatar",
    "action": "wave",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 2,
    "title": "Where it all began",
    "kicker": "02 / THE KNOWLEDGE LIBRARY",
    "heading": "Every connection starts somewhere.",
    "text": "Electronics and Communication Engineering at VIT, followed by a continuing habit of learning. There is always another page to turn.",
    "zone": "library",
    "action": "book",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 3,
    "title": "Becoming an engineer",
    "kicker": "03 / THE CAREER CAMPAIGN",
    "heading": "Making the invisible work.",
    "text": "From an Android BLE internship at LTM to BLE virtualisation and software engineering at Doppelio. Python, MQTT and observability connect the chapters.",
    "zone": "computer",
    "action": "type",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 4,
    "title": "Things I have built",
    "kicker": "04 / THE ENGINEERING WORKBENCH",
    "heading": "Small signals. Real questions.",
    "text": "Three connected-device projects. Pick a thread, then open its dossier for the problem, implementation and verified outcome.",
    "zone": "electronics",
    "action": "electronics",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 5,
    "title": "My engineering toolkit",
    "kicker": "05 / CONNECT THE DOTS",
    "heading": "Tools for thinking. Skills for building.",
    "text": "Programming, connected systems, telemetry and testing. Explore the practical evidence behind the tools, without arbitrary proficiency scores.",
    "zone": "electronics",
    "action": "idle",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 6,
    "title": "The Playground",
    "kicker": "06 / TRY A SMALL EXPERIMENT",
    "heading": "What happens if...?",
    "text": "Run a synthetic BLE scan here, or enter the laboratory to connect devices, route messages and investigate signals.",
    "zone": "electronics",
    "action": "electronics",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 7,
    "title": "Life beyond the screen",
    "kicker": "07 / COLOUR, LIGHT AND MOVEMENT",
    "heading": "Another kind of expression.",
    "text": "Drawing, painting, gouache, photography and singing. And Bharatanatyam: a practice of over 16 years. The creative corner has its own stories.",
    "zone": "art",
    "action": "paint",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 8,
    "title": "Milestones and achievements",
    "kicker": "08 / MILESTONES, NOT FINISH LINES",
    "heading": "Still learning. Still becoming.",
    "text": "HackerRank gold in Java and Python. Dance, leadership and academic milestones. A few accomplishments along a continuing journey.",
    "zone": "achievements",
    "action": "celebrate",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  },
  {
    "id": 9,
    "title": "To be continued",
    "kicker": "09 / THANK YOU FOR WANDERING",
    "heading": "The next chapter starts with hello.",
    "text": "Thanks for visiting my little world. There is always something new to build, learn and discover. Let us keep the conversation going.",
    "zone": "avatar",
    "action": "wave",
    "character": [
      -0.8,
      0,
      1.7
    ],
    "camera": [
      0,
      4,
      10
    ],
    "target": [
      0,
      1.5,
      0
    ],
    "fov": 40
  }
];
export const primaryNavigation=[{href:"/",label:"World",icon:"World"},{href:"/gourios",label:"GouriOS",icon:"Career"}];
export const characterSpecification = {source:'/assets/character/seated.webp',available:true,palette:{skin:'#d9a078',hair:'#2d1c17',sweater:'#ede0c5',trousers:'#66704a',shoes:'#eee7d7',headphones:'#ccb091',flower:'#e8bd64'},notes:'Reference-guided illustrated sprites. Original supplied PNG remains the identity authority. No procedural 3D character is used in the active studio. Animation metadata lives in content/illustrated-world.ts.'};
