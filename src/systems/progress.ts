
import {levels,worlds} from '../data/game';
export type SaveData={version:1;completed:Record<number,number>;hintsUsed:Record<number,number>;sound:boolean;music:boolean;sfx:boolean;};
const KEY='kadr-save-v1';
export const freshSave=():SaveData=>({version:1,completed:{},hintsUsed:{},sound:true,music:true,sfx:true});
export function loadSave():SaveData {try {const raw=localStorage.getItem(KEY); if(!raw)return freshSave(); const data=JSON.parse(raw); if(data.version!==1||typeof data.completed!=='object')return freshSave(); return {...freshSave(),...data};}catch{return freshSave();}}
export function persist(data:SaveData){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
export function isWorldUnlocked(world:number,save:SaveData){return world===1||levels.filter(l=>l.world===world-1).every(l=>save.completed[l.id]);}
export function isLevelUnlocked(id:number,save:SaveData){const level=levels.find(l=>l.id===id)!;if(!isWorldUnlocked(level.world,save))return false;if(id===1)return true;const prev=levels.find(l=>l.id===id-1);return prev?.world===level.world?!!save.completed[id-1]:true;}
export function worldProgress(world:number,save:SaveData){return levels.filter(l=>l.world===world&&save.completed[l.id]).length;}
export function recordWin(id:number,stars:number,save:SaveData):SaveData{return {...save,completed:{...save.completed,[id]:Math.max(stars,save.completed[id]||0)}};}
