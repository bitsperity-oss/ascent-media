import { group,line,label,box,dot } from "./draw.js";
import { decimal } from "./plot.js";
import { gradient } from "./surface.js";

// Endpoints and the probe use the same affine scale even during a zoom.
// Endpoint captions stay in separate lanes as the interval gets smaller.
export function bracket(ctx,p,{start,end,lo,hi,x=64,y=137,w=632,time=0,
  probe,probeLabel,mark=1,low=decimal(lo,7),high=decimal(hi,7),digits=4,size=26}){
  if(!(end>start&&lo<=hi&&lo>=start-1e-10&&hi<=end+1e-10))throw Error("Intervall außerhalb der Skala");
  const at=v=>x+w*(v-start)/(end-start),L=at(lo),R=at(hi);
  box(ctx,x,y-33,w,66,p.soft,5);
  group(ctx,{},()=>{
    box(ctx,L,y-33,R-L,66,gradient(ctx.createLinearGradient(0,y-33,0,y+33),"#6eb6b6","#21808c","#57a5a3"));
    ctx.clip();
    for(let i=0;i<34;i++){
      const a=x+(i*153)%w+11*Math.sin(time+i),b=y-30+(i*29)%60;
      line(ctx,[[a,b],[a+22+i%15,b]],"#fdffda84",1.5);
    }
  });
  const locate=(n,lane,text)=>{
    const u=at(n),v=y+lane*64;
    line(ctx,[[u,y-lane*34],[u,y+lane*43]],p.ink,3);
    dot(ctx,u,y,6,p.ink,p.paper,1.3);
    const pos=Math.max(x+22,Math.min(x+w-22,u));
    label(ctx,text,pos,v,{size,color:p.ink,max:157});
  };
  locate(lo,-1,low);locate(hi,1,high);
  if(probe!==undefined)group(ctx,{opacity:mark},()=>{
    const u=at(probe);
    dot(ctx,u,y,10,p.glow,p.ink,2.4);
    box(ctx,Math.max(x,Math.min(x+w-126,u-63)),y-17,126,34,"#fffae4",10);
    label(ctx,probeLabel??decimal(probe,digits),Math.max(x+63,Math.min(x+w-63,u)),y,{size:size*.92,color:"#163e35"});
    line(ctx,[[u,y-29],[u,y-19]],p.ink,3);
  });
  return at;
}
