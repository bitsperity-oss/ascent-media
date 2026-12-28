import { group,dot,line,label,arrow,polygon } from "./draw.js";
import { axisPartition } from "../models/axis-change.js";
import { readout } from "./readout.js";

// Both axes have the SAME screen distance per unit. Evaluate the function
// in u once. The second graph reuses exactly the corresponding heights.
// Interpolate only increasing maps. For a reflection show the directed
// parameter moving between two complete graphs, avoiding a zero scale.
export function axisChangeView(change,f,{from=0,to=1,domain=[0,5],limit=1,partitions=8}={}){
  const k=change.k.number(),b=change.b.number();
  const x=v=>89+535*(v-domain[0])/(domain[1]-domain[0]);
  const unit=56/limit;
  if(!(limit>0&&to>from&&domain[1]>domain[0]&&Number.isInteger(partitions)&&partitions>0&&partitions<100))
    throw RangeError("Maßstab und Unterteilung prüfen");
  const ruler=axisPartition(change,from,to,partitions);
  const values=Array.from({length:401},(_,i)=>{
    const t=from+(to-from)*i/400;
    return [t,f(change.value(t))];
  });
  return (ctx,p,{progress=1,at=.5,detail=1,summary=true,caption=""}={})=>{
    if(k<0&&progress!==1)throw RangeError("Bei Spiegelung beide Achsen vollständig zeichnen");
    const u=t=>x(t+progress*((k-1)*t+b));
    const pen=v=>v<0?p.mark:p.other;
    const point=ruler.at(at),pos=point.x.number(),h=f(point.u.number());
    function shape(project,base,onTop){
      const pts=values.map(([t,v])=>[project(t),base-unit*v]);
      for(let j=0;j<partitions;j++){
        const a=from+j*(to-from)/partitions,c=a+(to-from)/partitions;
        const points=[...Array.from({length:51},(_,i)=>{
          const t=a+(c-a)*i/50;
          return [project(t),base-f(change.value(t))*unit];
        }),[project(c),base],[project(a),base]];
        polygon(ctx,points,(j%2?p.other:p.glow)+(j%2?"4b":"98"));
        if(detail&&j)group(ctx,{opacity:detail},()=>{
          line(ctx,[[project(a),base],[project(a),base-unit*f(change.value(a))]],p.ink,1.3);
        });
      }
      line(ctx,pts,p.ink,3.8);
      const left=x(domain[0]),right=x(domain[1]);
      arrow(ctx,[left-20,base],[right+36,base],p.ink,2.1,10);
      label(ctx,onTop?"x":progress===1?"u":"",right+55,base,{size:25,color:p.ink});
      for(const a of [from,to]){
        const v=onTop?a:a+progress*(change.value(a)-a),X=x(v);
        line(ctx,[[X,base-6],[X,base+8]],p.ink,2.3);
        if(onTop||progress===1)label(ctx,readout(onTop?a:change.map(a),3),X,base+82,{color:p.ink,size:22,halo:p.paper});
      }
      arrow(ctx,[project(pos),base],[project(pos),base-unit*h],pen(h),4,10);
      dot(ctx,project(pos),base-unit*h,7.5,p.glow,p.ink,2.1);
    }
    const a=90,c=261;
    group(ctx,{opacity:.43},()=>line(ctx,[[x(pos),a-unit*h],[u(pos),c-unit*h]],p.ink,2,[6,6]));
    shape(x,a,true);shape(u,c,false);
    if(summary){
      const style={size:24,color:p.ink,halo:p.paper},show=(value,name)=>readout(value,3,{name});
      label(ctx,show(ruler.dx,"Δx"),535,37,style);
      label(ctx,show(point.x,"x"),356,37,style);
      if(progress===1)label(ctx,show(point.u,"u")+"      "+show(ruler.du,"Δu"),395,182,style);
    }
    if(caption)label(ctx,caption,380,377,{size:24,color:p.ink,max:691});
  };
}
