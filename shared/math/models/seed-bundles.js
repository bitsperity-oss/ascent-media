import { cloudPath,scatter } from "../core/cloud-path.js";

// Read down a column before starting another. Two groups of five
// become one group of ten. Both readings include the unfinished packet.
export const column=i=>141+206*i;
export const row=(i,t)=>250+(i?1:-1)*(110-31*t);

export function seedBundles(count){
  if(!Number.isSafeInteger(count)||count<1||count>40)throw RangeError("Eine bis vierzig Bohnen wählen");
  const loose=scatter(count,[450,250,366,178],{seed:247,trials:132});
  const groups=t=>loose.map((_,i)=>{
    const u=i%5,j=i%10>=5?1:0,s=50-5*t;
    const [a,b]=[[-1,-1],[1,1],[0,0],[1,-1],[-1,1]][u];
    return [column(Math.floor(i/10))+a*s,row(j,t)+b*s];
  });
  const path=cloudPath([loose,groups(0),groups(1)],{lift:12});
  const marked=path.count>6?6:0;
  const radius=path.radius(32,{gap:3,swell:1.04,frame:[37,31,863,469]});
  const reading=unit=>{
    if(unit!==5&&unit!==10)throw RangeError("Fünfer oder Zehner wählen");
    return {full:Math.floor(count/unit),rest:count%unit};
  };
  return {count,marked,path,radius,reading};
}
