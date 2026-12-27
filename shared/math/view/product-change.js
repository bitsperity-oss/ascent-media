import { box,line,label,group } from "./draw.js";

// Split the enlarged rectangle, keeping both rims on the OLD sides.
// For signed quantities fall back to the algebraic identity.
export function productTiles(ctx,p,change,{x=120,y=320,unit=47,open=[1,1,1],shift=0,
  names=["uv","vΔu","uΔv","ΔuΔv"],colors=[p.other+"3b",p.other+"96",p.mark+"94",p.glow],edges=true,
  size=26,frame=p.ink,ink=p.ink,alpha=1}={}){
  const [w,h,a,b]=[change.u,change.v,change.du,change.dv].map(v=>v.number()*unit);
  if(w<=0||h<=0||a<0||b<0)throw RangeError("Die Flächenansicht zeigt positive Seiten und nichtnegative Zuwächse");
  const rects=[[x,y-h,w,h],[x+w+shift,y-h,a,h],[x,y-h-b-shift,w,b],[x+w+shift,y-h-b-shift,a,b]];
  for(const [j,[l,t,u,v]] of rects.entries()){
    if(!u||!v)continue;
    group(ctx,{opacity:j?open[j-1]:1},()=>{
      group(ctx,{opacity:alpha},()=>box(ctx,l,t,u,v,colors[j]));
      line(ctx,[[l,t],[l+u,t],[l+u,t+v],[l,t+v],[l,t]],frame,Math.min(2.4,.21*Math.min(u,v)));
      if(names?.[j]&&Math.min(u,v)>19)label(ctx,names[j],l+u/2,t+v/2,{size:Math.min(size,v*.56),color:ink,max:u*.88,weight:600});
    });
  }
  if(edges){
    label(ctx,"u",x+w/2,y+26,{size,color:ink});
    label(ctx,"v",x-27,y-h/2,{size,color:ink});
    if(a>38&&open[0])label(ctx,"Δu",x+w+shift+a/2,y+26,{size,color:ink});
    if(b>24&&open[1])label(ctx,"Δv",x-30,y-h-shift-b/2,{size:Math.min(size,b*.82),color:ink});
  }
  return rects;
}
