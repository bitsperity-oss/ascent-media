import { box,line,group } from "./draw.js";
import { clamp } from "../core/numbers.js";
import { gradient } from "./surface.js";

// The hem is exactly one whole. Intervals and the second set of
// subdivision marks use the same zero and unit. No gaps in the measure.
export function wovenScale(ctx,p,x,y,w,h,{parts=1,count=parts,first=0,ink="#226a57",
  base="#f7eaca",edge=p.ink,weight=1,extra=1,progress=0,shade=true}={}){
  if(!(w>0&&h>0&&first>=0&&first<=count&&count<=parts)||
      ![parts,extra].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=250))
    throw new RangeError("Länge und Teilung des Messbands prüfen");
  const at=i=>x+w*i/parts;
  const bottom=y+h,a=at(first),b=at(count);
  if(shade)box(ctx,x+1,y+4,w,h,"#49211028",2);
  box(ctx,x,y,w,h,base,2);
  if(count>first)box(ctx,a,y,b-a,h,ink);
  const surface=gradient(ctx.createLinearGradient(x,y,x,bottom),"#3b1b0928","#fffcdb1a","#ffffff02","#60280922");
  box(ctx,x,y,w,h,surface,2,edge);
  for(let i=3;i<w-1;i+=4)line(ctx,[[x+i,y+1],[x+i,bottom-1]],i%8===3?"#130b0710":"#fff7dd20",1.3);
  if(h>19){
    for(const z of [y+5,bottom-5]){
      line(ctx,[[x+2,z],[x+w-2,z]],"#712e193b",1.5,[5,6]);
      if(count>first&&b-a>6)line(ctx,[[a+2,z],[b-2,z]],"#ffecbfcd",1.8,[5,6]);
    }
  }
  function ticks(n,t,fine){
    group(ctx,{opacity:clamp(t)},()=>{
      for(let j=1;j<n;j++){
        if(fine&&j*parts%n===0&&weight>=1)continue;
        const u=x+w*j/n;
        line(ctx,[[u,y],[u,bottom]],edge,n>40?1.1:2.5);
        if(u>a&&u<b)line(ctx,[[u,y+1],[u,bottom-1]],"#fff2d6",n>40?1:2);
      }
    });
  }
  ticks(parts,weight,false);ticks(extra,progress,true);
  return {at,first:a,end:b};
}
