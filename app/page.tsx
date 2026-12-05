import type {Metadata} from 'next';
import WorldExperience from '@/components/world/world-experience';
export const metadata:Metadata={title:'GP_WORLD | The Living Studio',description:'A little world. A thousand curiosities. Gouri Parvathy’s illustrated engineering portfolio, story and interactive laboratory.',alternates:{canonical:'/'}};
export default function World(){return <main id="main" className="world-page"><WorldExperience/></main>;}
