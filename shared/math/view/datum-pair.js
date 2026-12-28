import { line,group,label,box } from "./draw.js";
import { staff } from "../material/staff.js";
import { decimal } from "./plot.js";
import { gradient } from "./surface.js";

// All heights are centimetres above the same external reference. Only the
// local readings start at the foot of the corresponding scale.
export function datumPair(ctx,p,readings,{lo=180,hi=230,common=false,compare=false,caption="Örtliche Skalen in cm"}={}){
  if(readings.length!==2||!(hi>lo)||readings.some(({base,value})=>base<lo||value<0||base+value>hi))
    throw RangeError("Zwei sichtbare Messlatten angeben");
  const unit=268/(hi-lo),y=h=>348-(h-lo)*unit;
  label(ctx,caption,380,29,{size:27,color:p.ink,max:720});
  const heights=readings.map(({base,value})=>base+value);
  for(const [i,{base,value,name}] of readings.entries()){
    const x=207+i*344,level=y(heights[i]),ink=i?p.mark:p.other;
    const tint=gradient(ctx.createLinearGradient(0,level,0,350),ink+"50",ink+"20");
    box(ctx,x-112,level,224,348-level,tint,2);
    const step=Math.max(1,Math.ceil(25/unit/5));
    const ticks=Array.from({length:Math.floor((hi-base)/step)+1},(_,k)=>[k*step*unit,k%5?null:k*step]);
    label(ctx,"+"+decimal(value),x-52,level-21,{size:27,color:ink,max:96});
    line(ctx,[[x-110,y(base)],[x+102,y(base)]],p.ink,1.9,[7,5]);
    staff(ctx,{x:x+41,y:y(base),height:y(base)-y(hi),w:78,ticks,size:21});
    line(ctx,[[x-112,level],[x+29,level]],ink,3.8);
    line(ctx,[[x+80,level],[x+112,level]],ink,3.8);
    label(ctx,name+"  ·  "+decimal(base/100)+" m",x-64,375,{size:25,color:p.ink});
  }
  if(common)group(ctx,{opacity:Number(common)},()=>{
    for(let i=lo;i<=hi;i+=10){
      label(ctx,decimal(i/100),64,y(i),{size:23,color:p.ink,align:"right"});
      line(ctx,[[72,y(i)],[95,y(i)]],p.ink,2);
    }
    line(ctx,[[84,y(lo)],[84,y(hi)]],p.ink,2);
    label(ctx,"m",56,43,{size:22,color:p.ink});
    for(const [i,h] of heights.entries()){
      if(i&&heights[0]===h)continue;
      line(ctx,[[319,y(h)],[439,y(h)]],heights[0]===heights[1]?p.ink:i?p.mark:p.other,2.4,[7,4]);
    }
    if(compare&&heights[0]!==heights[1]){
      const a=y(heights[0]),b=y(heights[1]);
      line(ctx,[[381,a],[381,b]],p.ink,3.5);
      label(ctx,decimal(Math.abs(heights[0]-heights[1]))+" cm",381,Math.max(a,b)+27,{size:24,color:p.ink});
    }
  });
}
