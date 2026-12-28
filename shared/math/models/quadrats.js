import { random } from "../core/numbers.js";
import { statistics } from "./chance.js";

// One dot is the centre of one open flower head. Internal divisions
// belong to the plot on their right or below. Outer edges stay in.
export function quadrats(cols,rows,points){
  if(![cols,rows].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=26))throw RangeError("Maße des Rasters prüfen");
  const plots=Array.from({length:cols*rows},(_,i)=>({
    i,x:i%cols,y:Math.floor(i/cols),
    name:String.fromCharCode(65+Math.floor(i/cols))+(i%cols+1),heads:[]
  }));
  function locate(x,y){
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>cols||y>rows)return;
    return plots[Math.min(Math.floor(y),rows-1)*cols+Math.min(Math.floor(x),cols-1)];
  }
  for(const [x,y] of points){
    const plot=locate(x,y);
    if(plot)plot.heads.push({x,y});
  }
  function count(sample=plots){
    if(!sample.length||new Set(sample).size!==sample.length||sample.some(p=>plots[p.i]!==p))
      throw RangeError("Jedes ausgewählte Feld genau einmal zählen");
    const values=sample.map(p=>p.heads.length);
    return {sample,values,total:values.reduce((a,b)=>a+b),mean:statistics(values).mean};
  }
  function every(k,start){
    if(!Number.isSafeInteger(k)||k<1||k>plots.length||!Number.isSafeInteger(start)||start<0||start>=k)
      throw RangeError("Start und Schrittweite prüfen");
    return count(plots.filter(p=>p.i%k===start));
  }
  return {cols,rows,plots,locate,count,every};
}

export function daisyMeadow(){
  const numbers=[3,1,2,0,9,3, 2,3,1,3,2,6, 2,4,2,2,5,4];
  const rand=random(810),points=[];
  numbers.forEach((n,i)=>{
    const x=i%6,y=Math.floor(i/6);
    if(i===9){points.push([3,1.5],[3.58,1.23],[3.69,1.73]);return;}
    if(i===8){points.push([2.31,1.38]);return;}
    const group=[];
    for(let trial=0;n<7&&trial<128&&group.length<n;trial++){
      const u=x+.18+.64*rand(),v=y+.18+.64*rand();
      if(group.every(([a,b])=>Math.hypot(u-a,v-b)>.313))group.push([u,v]);
    }
    if(group.length===n){points.push(...group);return;}
    const slots=Array.from({length:9},(_,j)=>j);
    for(let j=0;j<n;j++){
      const k=slots.splice(Math.floor(rand()*slots.length),1)[0];
      points.push([x+(k%3+.45+.1*rand())/3,y+(Math.floor(k/3)+.45+.1*rand())/3]);
    }
  });
  return quadrats(6,3,points);
}
