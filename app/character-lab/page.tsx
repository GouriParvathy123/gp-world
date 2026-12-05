import {redirect} from 'next/navigation';
export const metadata={title:'Local Character Asset Workbench',robots:{index:false,follow:false}};
export default function AssetLab(){redirect('/asset-lab');}
