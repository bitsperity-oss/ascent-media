import { dot,label,group } from "./draw.js";
import { circleAreas } from "../models/overlap.js";

// The two disks and their intersection are area-true. The surrounding
// page is not the population. Report the outside count separately.
export function overlap(ctx,p,data,{center=[380,195],w=604,h=256,A="A",B="B",show=true,
  mark="both",labels=[data.left,data.both,data.right],size=38}={}){
  const area=circleAreas(data.a,data.b,data.both);
  if(!area.r||!area.s||area.d<=Math.abs(area.r-area.s))throw Error("Für enthaltene oder leere Mengen eine Tabelle verwenden");
  const k=Math.min(w/(area.r+area.d+area.s),h/(2*Math.max(area.r,area.s)));
  const r=area.r*k,s=area.s*k,d=area.d*k;
  const [x,y]=center,left=x-(r+s+d)/2;
  const a=left+r,b=a+d;
  for(const [u,v,c] of [[a,r,p.other],[b,s,p.mark]]){
    dot(ctx,u,y,v,c+(mark==="union"?"51":"22"),c,4);
  }
  if(mark==="both")group(ctx,{},()=>{
    ctx.beginPath();ctx.arc(a,y,r,0,Math.PI*2);ctx.clip();
    dot(ctx,b,y,s,p.glow+"c0");
  });
  const ends=[a-r,b-s,a+r,b+s];
  for(let i=0;i<3;i++)if(show&&(i!==1||data.both)){
    label(ctx,labels[i],(ends[i]+ends[i+1])/2,y,{color:p.ink,size,max:(ends[i+1]-ends[i])*.82});
  }
  for(const [u,v,c,t] of [[a,r,p.other,A],[b,s,p.mark,B]]){
    label(ctx,t,u,y-v-31,{size:26,max:Math.min(d-7,v*1.7),color:c});
  }
}
