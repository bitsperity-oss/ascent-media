import { collection } from "./collection.js";
import { glow } from "../material/fireflies.js";
import { streamBank } from "../material/stream-bank.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { haloLabel } from "../view/halo.js";
import { rad } from "../models/geometry.js";
import { orbitFrame } from "../models/turn-orbit.js";
import { polar } from "../models/rotation.js";

// Only use a finite selector when it can represent every answer.
// Completeness in the entire plane still requires a separate argument.
export function rootCircle(roots,{title,bank=streamBank(),count=12}={}){
  if(!Number.isInteger(count)||count<3||count>12||360%count)
    throw RangeError("Zwischen 3 und 12 gleichmäßig verteilte ganzzahlige Winkel erwartet");
  const items=Array.from({length:count},(_,i)=>i*360/count);
  if(items.filter(roots.has).length!==roots.n)throw RangeError("Eine Wurzel fehlt im Raster");
  const frame=orbitFrame([300,268],188);
  const at=(d,r=1)=>frame.screen(polar(r,rad(d)));
  const ink="#fbdb75",cold="#a5efda",dark="#102f35";
  const position=d=>{
    const [x,y]=at(d);
    return {x,y,w:66,h:66};
  };
  const paint=({ctx,p,model})=>{
    group(ctx,{sx:600/820,sy:1},()=>bank(ctx));
    dot(ctx,...frame.screen([0,0]),211,"#0a1e2c6e","#ede6b580",1.3);
    dot(ctx,300,268,188,null,cold,2.1);
    const chosen=model.selected.slice().sort((i,j)=>i-j);
    if(chosen.length>=3)polygon(ctx,chosen.map(d=>at(d)),ink+"1e",ink,3.8);
    for(const d of items){
      const on=chosen.includes(d),[x,y]=at(d);
      line(ctx,[at(d,.43),at(d,.91)],on?ink:"#dcfcea66",on?3:1.55,on?[]:[4,7]);
      if(on)glow(ctx,x,y,69,ink);
      dot(ctx,x,y,21,dark,on?ink:cold,on?4.6:2);
      dot(ctx,x,y,on?13:5.8,on?ink:cold);
      if(on)line(ctx,[[x-7,y],[x-1,y+6],[x+8,y-6]],dark,3.6);
      haloLabel(ctx,p,d+"°",...at(d,1.255),{color:on?ink:p.ink,weight:600,size:24,halo:dark,width:6});
    }
    dot(ctx,300,268,78,dark,"#c4f6df68",1.5);
    haloLabel(ctx,p,title,300,268,{color:p.ink,size:33,halo:dark});
  };
  const widget=collection({items,label:"Winkel auf dem Einheitskreis, "+title,paper:"night",width:600,height:536,
    name:d=>"Winkel "+d+" Grad",position,paint,
    summary:list=>list.length?list.slice().sort((a,b)=>a-b).map(d=>d+"°").join(" · "):"Noch kein Licht"});
  return {widget,validate({picked=[]}){
    if(!picked.length)return "Markiere die gesuchten Richtungen auf dem Kreis.";
    const bad=picked.find(d=>!roots.has(d));
    if(bad!==undefined)return bad+"° führt nach dem Potenzieren auf "+roots.image(bad)+"°. Das Ziel liegt bei "+roots.phase+"°.";
    if(picked.length<roots.n)return "Bisher passt jede Richtung. Hast du alle möglichen vollen Umläufe vor dem Teilen berücksichtigt?";
    return null;
  }};
}
