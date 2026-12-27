import { gradient } from "./surface.js";
import { random } from "../core/numbers.js";
import { box,line,group,label,dot } from "./draw.js";
import { border } from "../models/rectangle.js";

export function sprout(ctx,x,y,r,seed){
  const rng=random(seed);
  group(ctx,{x,y,angle:rng()*Math.PI},()=>{
    for(let i=0;i<7;i++){
      const len=r*(0.59+0.4*rng());
      group(ctx,{angle:i*2.85},()=>{
        ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,len,0),"#2b442a","#628745",i%2?"#bbc666":"#919f45");
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.bezierCurveTo(len*0.7,-len*0.55,len,-len*0.3,len,0);
        ctx.bezierCurveTo(len,len*0.24,len*0.65,len*0.52,0,0);
        ctx.fill();
        line(ctx,[[0,0],[len*0.87,0]],"#ffffae66",0.9);
      });
    }
  });
}
export function gardenFrame(w,h,n,b){
  const s=Math.min((w-126)/n,(h-148)/b);
  const x=(w-s*n)/2+12,y=(h-s*b)/2+6;
  return {x,y,s,position:([a,v])=>[x+a*s,y+v*s]};
}
export function garden({ctx,w,h,p,model}){
  const {n,b,placed,check,variable=false}=model;
  const {s,x,y,position}=gardenFrame(w,h,n,b);
  const rng=random(12);
  box(ctx,x,y,n*s,b*s,"#73482e");
  for(let i=0;i<640;i++) {
    dot(ctx,x+rng()*n*s,y+rng()*b*s,rng()*2.2,i%2?"#3818055e":"#bb986958");
  }
  for(let i=0;i<n;i++) for(let j=0;j<b;j++){
    sprout(ctx,...position([i+0.5,j+0.5]),s*0.41,12+i*521+j*17);
  }
  const segments=border(n,b);
  segments.forEach(({a,b:to},i)=>{
    const start=position(a), end=position(to);
    if(placed&&!placed.includes(i)){
      line(ctx,[start,end],"#fff9d6",4,[7,6]);
      return;
    }
    const short=a[0]===to[0];
    const c=check ? (short?p.mark:p.other) : "#ecb578";
    const angle=Math.atan2(end[1]-start[1],end[0]-start[0]);
    group(ctx,{x:start[0],y:start[1],angle},()=>{
      box(ctx,1,-7,s-2,20,"#3d231765",4);
      box(ctx,1,-10,s-2,19,c,4,"#53361f");
      line(ctx,[[5,-7],[s-4,-7]],"#fffdcf99",2);
      line(ctx,[[7,4],[s-4,2]],"#75412360",1.3);
      dot(ctx,8,-2,2.4,"#583720a8");
    });
  });
  const title=variable?"n = "+n:String(n);
  label(ctx,title,x+n*s/2,y-42,{size:31,color:check?p.other:p.ink});
  label(ctx,b,x-43,y+b*s/2,{size:32,color:check?p.mark:p.ink});
  if(check) {
    label(ctx,title,x+n*s/2,y+b*s+40,{size:31,color:p.other});
    label(ctx,b,x+n*s+37,y+b*s/2,{size:32,color:p.mark});
  }
}
