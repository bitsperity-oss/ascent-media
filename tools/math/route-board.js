// An editable permutation. Piece IDs never change, the control swaps
// destinations only. Film time and the exported example use the same path.
import { gridRoute } from "../../shared/math/core/grid-route.js";
import { followPiece } from "../../shared/math/view/follow.js";
import { pebble } from "../../shared/math/material/stone.js";
import { label,dot,box } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";

export function routeBoard(w,h){
  if(!Number.isInteger(w)||w<2||w>7||!Number.isInteger(h)||h<1||h>4)
    throw RangeError("Format des Kieselbretts prüfen");
  const from=Array.from({length:w*h},(_,i)=>[i%w,Math.floor(i/w)]);
  const dx=700/w,dy=360/h,diameter=.47*Math.min(dx,dy);
  const position=([u,v])=>[30+dx*(u+.5),20+dy*(v+.5)];
  let to,route;
  function reset(reversed=true){
    to=reversed?from.toReversed():from.slice();
    route=gridRoute(from,to);
  }
  reset();
  function target(i){return from.indexOf(to[i]);}
  function exchange(i,slot){
    if(!from[i]||!from[slot])throw RangeError("Unbekannter Stein oder Platz");
    const j=to.indexOf(from[slot]);
    [to[i],to[j]]=[to[j],to[i]];
    route=gridRoute(from,to);
  }
  function draw({ctx,m},selected){
    const t=route.rounds?m.t/route.rounds:0;
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,730,420),"#295449","#143b38","#122d34"));
    for(const slot of from){
      const [x,y]=position(slot);
      dot(ctx,x,y,diameter*.55,"#0828234d","#f0f3db38");
      dot(ctx,x,y,2,"#f0f3db87");
    }
    return from.map((_,i)=>{
      const [x,y]=position(route.at(i,t));
      pebble(ctx,i,x,y,diameter*.44);
      if(selected===i)followPiece(ctx,x,y,diameter,diameter,{oval:true});
      label(ctx,i+1,x,y,{weight:600,size:diameter*.37,color:"#fff5d5",halo:"#1f302c",haloWidth:Math.min(5,diameter*.105)});
      return [x,y,diameter,diameter];
    });
  }
  function snippet(){
    return [
      'import { gridRoute } from "../../shared/math/core/grid-route.js";',
      "const start = "+JSON.stringify(from)+";",
      "const ziel = "+JSON.stringify(to)+";",
      "const bahn = gridRoute(start, ziel);",
      "// i ab 0, t linear von 0 bis 1",
      "function ort(i, t) {",
      "  const [u, v] = bahn.at(i, t);",
      "  return [30 + (u + 0.5) * 700 / "+w+", 20 + (v + 0.5) * 360 / "+h+"];",
      "}",
      "// Bild 760 × 400, Breite und Höhe mit Rand je höchstens "+Math.floor(diameter*100)/100
    ].join("\n");
  }
  return {draw,reset,exchange,target,snippet,
    get duration(){return route.rounds;},
    names:from.map((_,i)=>"Stein "+(i+1)),initial:0,
    where:i=>"Stein "+(i+1)+" wandert auf Platz "+(target(i)+1)+"."};
}
