
export type PuzzleKind = 'placement'|'missing'|'reconstruction'|'difference'|'pattern'|'matching'|'mixed';
export type Item = {id:string; label:string; icon:string; target?:string};
export type Level = {id:number; world:number; title:string; kind:PuzzleKind; difficulty:string; objective:string; hint:string; items:string[]; options?:string[]; answer:string[]; differences?:number; scene:string; };
export const worlds = [
 {id:1,name:'The Studio',subtitle:'A creative space, waiting to be arranged.',tone:'studio',description:'Find harmony in the details.'},
 {id:2,name:'The Gallery',subtitle:'An exhibition of shapes, colour and balance.',tone:'gallery',description:'Every composition tells a story.'},
 {id:3,name:'The Miniature Town',subtitle:'A little place with a lot to complete.',tone:'town',description:'Build a place that feels like home.'}
];
export const levels:Level[] = [
 {id:1,world:1,title:'A Place for Everything',kind:'placement',difficulty:'Very easy',objective:'Place each object in its natural home.',hint:'The lamp belongs beside the books; the chair faces the desk.',items:['Lamp','Chair','Book'],answer:['desk-side','desk-front','shelf'],scene:'studio'},
 {id:2,world:1,title:'The Missing Detail',kind:'missing',difficulty:'Very easy',objective:'What belongs in the empty spot on this desk?',hint:'A desk needs a little light after sunset.',items:[],options:['Plant','Desk lamp','Picture frame','Coffee cup'],answer:['Desk lamp'],scene:'studio'},
 {id:3,world:1,title:'Organize the Desk',kind:'reconstruction',difficulty:'Easy',objective:'Recreate the reference arrangement.',hint:'Read the arrangement from left to right: notebook, cup, plant.',items:['Notebook','Cup','Plant'],answer:['left','centre','right'],scene:'studio'},
 {id:4,world:1,title:'Something Is Different',kind:'difference',difficulty:'Easy',objective:'Find three details that changed between the two views.',hint:'Look at the wall, desktop and window ledge.',items:[],answer:['frame','mug','plant'],differences:3,scene:'studio'},
 {id:5,world:1,title:'Complete the Workspace',kind:'mixed',difficulty:'Medium',objective:'Choose the right object, then complete the arrangement.',hint:'The workspace needs greenery. Place the plant on the shelf.',items:['Plant','Notebook','Lamp'],answer:['Plant','shelf','desk'],options:['Plant','Clock','Vase'],scene:'studio'},
 {id:6,world:2,title:'The Empty Frame',kind:'missing',difficulty:'Easy',objective:'Choose the artwork that completes the wall.',hint:'The gallery wall follows a simple warm/cool rhythm.',items:[],options:['Blue circle','Red square','Green triangle','Yellow line'],answer:['Green triangle'],scene:'gallery'},
 {id:7,world:2,title:'Shape Harmony',kind:'matching',difficulty:'Easy',objective:'Match each shape to its silhouette.',hint:'Match by outline, not by colour.',items:['Circle','Triangle','Square'],answer:['circle','triangle','square'],scene:'gallery'},
 {id:8,world:2,title:'The Hidden Difference',kind:'difference',difficulty:'Medium',objective:'Find four changes in the exhibition.',hint:'Check the sculpture, two frames and the floor.',items:[],answer:['sculpture','blue-frame','small-frame','tile'],differences:4,scene:'gallery'},
 {id:9,world:2,title:'Complete the Composition',kind:'reconstruction',difficulty:'Medium',objective:'Arrange the artwork to match the reference.',hint:'The tall piece sits in the centre, with the circle on the left.',items:['Circle','Tall arch','Small square'],answer:['left','centre','right'],scene:'gallery'},
 {id:10,world:2,title:'The Perfect Arrangement',kind:'mixed',difficulty:'Medium',objective:'Complete the gallery composition in the correct order.',hint:'Warm, cool, warm: terracotta, teal, terracotta.',items:['Terracotta','Teal','Terracotta'],answer:['left','centre','right'],scene:'gallery'},
 {id:11,world:3,title:'Build the Corner',kind:'placement',difficulty:'Easy',objective:'Give this street corner its missing essentials.',hint:'The bench sits under the tree; the lamp stands by the path.',items:['Tree','Bench','Street lamp'],answer:['garden','under-tree','path'],scene:'town'},
 {id:12,world:3,title:'The Missing Building Detail',kind:'missing',difficulty:'Medium',objective:'Choose the architectural detail missing from the house.',hint:'The facade has a doorway but no way to look outside.',items:[],options:['Chimney','Window','Balcony','Awning'],answer:['Window'],scene:'town'},
 {id:13,world:3,title:'Street Patterns',kind:'pattern',difficulty:'Medium',objective:'Complete the repeating architectural sequence.',hint:'The pattern alternates arch, square, arch…',items:[],options:['Arch','Square','Circle','Triangle'],answer:['Square'],scene:'town'},
 {id:14,world:3,title:'A Different Street',kind:'difference',difficulty:'Medium–hard',objective:'Find five changes along the street.',hint:'Scan from the rooftops down to the pavement.',items:[],answer:['roof','door','tree','bench','sign'],differences:5,scene:'town'},
 {id:15,world:3,title:'The Complete Town',kind:'mixed',difficulty:'Hard',objective:'Restore the town square by completing all three steps.',hint:'Start with the missing fountain, then place the tree and bench.',items:['Tree','Bench'],answer:['Fountain','garden','under-tree'],options:['Fountain','Clock','Sculpture'],scene:'town'}
];
export const placementTargets:Record<number,string[]> = {1:['desk-side','desk-front','shelf'],11:['garden','under-tree','path']};
export const differenceNames:Record<number,string[]> = {4:['frame','mug','plant'],8:['sculpture','blue-frame','small-frame','tile'],14:['roof','door','tree','bench','sign']};
