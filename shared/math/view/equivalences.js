import { group,label,line } from "./draw.js";
import { notation } from "./notation.js";

// Each link carries its own direction. Move entire statements so that
// scrubbing or pausing can never attach the wrong sign to an equation.
export function equivalences(ctx,p,m,initial,links,{domain="",span=1.35,size=42}={}){
  if(!links.length||links[0][0]!==0||links.some(([at,arrow],i)=>
    !Number.isFinite(at)||i&&at<=links[i-1][0]||!["⇒","⇔","⇐"].includes(arrow)))throw Error("Zeit und Schlussrichtung angeben");
  const i=links.findLastIndex(([at])=>at<=m.t);
  if(i<0)return;
  const [at,arrow,why,next]=links[i];
  const t=m.range(at,at+span*.57),show=m.range(at+span*(i?.56:0),at+span);
  if(domain){
    label(ctx,domain,380,33,{size:25,color:p.other,max:707});
    line(ctx,[[60,59],[700,59]],p.grid,2);
  }
  const row=(node,y,ink)=>notation(ctx,p,node,380,y,{size,ink,height:109,width:690});
  if(i>0&&t<.39)group(ctx,{opacity:1-t/.39},()=>row(i>1?links[i-2][3]:initial,122,p.ink));
  row(i?links[i-1][3]:initial,122+(i?188*(1-t):0),p.ink);
  group(ctx,{opacity:show},()=>{
    label(ctx,arrow,107,216,{size:49,color:arrow==="⇔"?p.other:p.mark});
    label(ctx,why,411,216,{color:p.ink,max:519,size:27});
    row(next,310+19*(1-show),p.mark);
  });
}
