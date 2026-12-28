import { strike } from "./strike.js";
import { slat } from "../material/slat.js";
import { box,label,line,arrow,group } from "./draw.js";
import { superscript } from "../models/decades.js";
import { integerPower } from "../models/powers.js";

// Equal spacing encodes a unit in the exponent, never a unit in the
// value. Adjacent rungs differ by a factor of the given base.
export function ladder(ctx,p,{base=2,from=3,to=-3,cursor=from,visible=to,x=146,top=45,gap=51,
  value=n=>String(integerPower(base,n)),paint=slat}={}){
  const at=n=>top+(from-n)*gap;
  for(const s of [-1,1]){
    const a=x+s*75;
    line(ctx,[[a,top-23],[a,at(to)+23]],"#683c23",15);
    line(ctx,[[a-2,top-23],[a-2,at(to)+23]],"#e2a256",5);
  }
  for(let n=from;n>=to;n--){
    const y=at(n),hot=Math.abs(n-cursor)<.4;
    paint(ctx,x,y,String(base)+superscript(n),{pin:true,h:36,w:191,size:28,tint:hot?"#ffd14a":"#f5eac5",seed:33+n});
    if(n>=visible){
      if(hot)box(ctx,x+118,y-21,149,42,p.glow,9);
      label(ctx,value(n),x+192,y,{size:31,color:p.ink,max:128});
    }
  }
  const y=at(cursor);
  arrow(ctx,[x-133,y],[x-99,y],p.mark,4,13);
  return {at,y};
}

export function factors(ctx,p,base,count,{x=380,y=171,space=85,groupSize=0,show=()=>1,
  color=()=>p.mark,cut=()=>0,size=40}={}){
  const left=x-space*(count-1)/2;
  for(let i=0;i<count;i++){
    const u=left+space*i;
    group(ctx,{opacity:show(i)},()=>{
      if(i)label(ctx,"·",u-space/2,y,{size:37,color:p.ink});
      box(ctx,u-space*.35,y-35,space*.7,70,p.soft,9);
      strike(ctx,base,u,y,{size,color:color(i),face:"Fraunces",haloWidth:5},
        {progress:cut(i),w:space*.56,h:50,ink:p.ink,paper:p.paper});
      if(groupSize&&i%groupSize===groupSize-1){
        const a=u-space*(groupSize-1)-space*.33,b=u+space*.33;
        line(ctx,[[a,y+47],[a,y+58],[b,y+58],[b,y+47]],color(i),3);
      }
    });
  }
}
