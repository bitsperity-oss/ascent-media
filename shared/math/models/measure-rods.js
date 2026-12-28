import { clamp,ease,mix } from "../core/numbers.js";
import { lanes } from "../core/lanes.js";

// Integer model units are independent of the drawing scale. A slat has
// fixed length in flight. To lay a second copy, move it along the lower
// row first. The remainder takes the opposite route to the third row.
export function measureRods({a,b,q,r},{unit,x=80,y=111,gap=89,h=55}){
  if(![a,b,q,r].every(Number.isSafeInteger)||a<b||b<=0||q!==Math.floor(a/b)||r!==a%b)
    throw RangeError("Längere Leiste und passende Division mit Rest erwartet");
  if(![unit,x,y,gap,h].every(Number.isFinite)||unit<=0||h<=0||gap<=h||!Number.isFinite(unit*a))
    throw RangeError("Maßstab und Reihenabstand prüfen");
  const width=unit*b,start=[x,y+gap],end=[x+q*width,y];
  const sample={x,y:start[1],value:b},whole={x,y,value:a};
  const move=r&&lanes([end],[[x,y+2*gap]],{first:"y",extent:[r*unit,h]});
  const path=new Map();
  function copy(i,t){
    if(!i)return [x,mix(y+gap,y,ease(t))];
    if(!path.has(i))path.set(i,lanes([start],[[x+i*width,y]],{extent:[width,h]}));
    return path.get(i)(0,2*t);
  }
  return (fit,drop=0)=>{
    if(!Number.isFinite(fit)||!Number.isFinite(drop)||drop>0&&fit<1)
      throw RangeError("Zuerst die Leisten anlegen, dann den Rest abtragen");
    const placed=[],count=clamp(fit)*q;
    for(let i=0;i<Math.floor(count);i++)placed.push({x:x+i*width,y,value:b});
    if(count<q){
      const n=Math.floor(count),[u,v]=copy(n,count-n);
      placed.push({x:u,y:v,value:b});
      const show=ease((start[1]-v-h)/(gap-h));
      if(show)placed.push({...sample,opacity:show});
    }else placed.push(sample);
    const rest=[];
    if(r&&fit>=1){
      const [u,v]=move(0,2*clamp(drop));
      rest.push({x:u,y:v,value:r});
      const show=ease((v-y-h)/(gap-h));
      if(show)rest.push({x:end[0],y,value:r,opacity:show});
    }
    return {whole,placed,rest};
  };
}
