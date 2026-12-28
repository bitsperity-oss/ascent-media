import { unfold } from "./unfold.js";
import { beaker } from "../view/amount.js";
import { label,line,group,box } from "../view/draw.js";

// Equal cylinders in front view. Each guide starts at the real surface.
// Changing notation shifts neither vessel nor level.
export function glassGap(a,b,{capacity=500,labels=[a+" ml",b+" ml"],start=labels.join("  und  "),
  alt,explain,paper="linen",fill="#b95725"}={}){
  if(![a,b,capacity].every(Number.isSafeInteger)||capacity<=0||Math.min(a,b)<0||
    Math.max(a,b)>capacity||Math.abs(a-b)<capacity/25)throw RangeError("Füllmengen in Millilitern prüfen");
  const high=Math.max(a,b),low=Math.min(a,b);
  return unfold({paper,body:351,start,finish:high+" ml − "+low+" ml = "+(high-low)+" ml",
    alt,explain,develop:3.3,draw({ctx,p,m,progress,done}){
      const y=275,unit=240/capacity,w=156;
      const levels=[a,b].map((v,i)=>{
        const x=181+398*i;
        const level=beaker(ctx,p,{x,y,w,unit,capacity,volume:v,fill,scale:false});
        label(ctx,progress&&m.t>.36?v+" ml":labels[i],x,y+42,{color:p.ink,size:37,read:true});
        for(let j=1;j<10;j++){
          const side=x+(i?1:-1)*w/2,z=level(j*capacity/10);
          line(ctx,[[side,z],[side+(i?-1:1)*(j===5?29:13),z]],p.ink,2.1);
        }
        const u=x+(i?-1:1)*w/2;
        if(progress){
          const end=u+(380-u)*m.range(.6,1.66);
          line(ctx,[[u,level(v)],[end,level(v)]],p.ink,2.2,[6,6]);
        }
        return level(v);
      });
      if(!progress)return;
      const top=Math.min(...levels),bottom=Math.max(...levels);
      const turn=m.range(1.7,2.95);
      group(ctx,{opacity:turn},()=>{
        box(ctx,357,top,46,bottom-top,p.glow,0,p.mark);
        line(ctx,[[366,top],[394,top]],p.mark,3);
        line(ctx,[[366,bottom],[394,bottom]],p.mark,3);
      });
      if(done){
        const below=bottom<197;
        if(!below&&top<111){
          label(ctx,(high-low)+" ml",380,bottom+44,{size:31,color:p.mark,read:true,max:174});
          return;
        }
        const from=below?bottom:top,to=from+(below?45:-45);
        line(ctx,[[380,from],[380,to]],p.mark,2.2);
        label(ctx,(high-low)+" ml",380,to+(below?26:-26),{size:34,color:p.mark,read:true,max:174});
      }
    }});
}
