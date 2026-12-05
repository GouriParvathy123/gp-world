export const studioObjects = [
  { id: 'laptop', label: 'Engineering', detail: 'Devices, signals & software', href: '/projects', position: [-.55,1.55,-.95] },
  { id: 'circuit', label: 'Experimental lab', detail: 'A place to try things', href: '/lab', position: [1.18,1.23,-.7] },
  { id: 'books', label: 'Learning', detail: 'Never quite finished learning', href: '/learning', position: [-2.12,2.05,-1.3] },
  { id: 'camera', label: 'Photography', detail: 'A different way of looking', href: '/creative?view=photography', position: [1.95,.98,.9] },
  { id: 'easel', label: 'Creative studio', detail: 'Colour, movement & making', href: '/creative', position: [1.75,1.65,-1.65] },
  { id: 'plant', label: 'About me', detail: 'The person behind the projects', href: '/about', position: [-1.85,.85,1.5] },
] as const;
export type StudioId = typeof studioObjects[number]['id'];
