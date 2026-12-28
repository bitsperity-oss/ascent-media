import { sector } from "./sector.js";
import { mix } from "../core/numbers.js";

// Piece i points alternately up/down. Its straight sides coincide
// exactly with the neighbours. The curved outside edges remain arcs.
export function sectorRow(r,n){
  if(!Number.isInteger(n)||n<4||n>512||n%2)throw RangeError("Gerade Anzahl von 4 bis 512 angeben");
  const piece=sector(r,2*Math.PI/n),half=piece.alpha/2;
  const w=piece.chord/2,h=r*Math.cos(half),chords=n*w;
  const topLength=n/2*piece.length;
  const outer={width:chords+w,height:2*r-h};
  const interior=[[-chords/2+w/2,h/2],[chords/2+w/2,h/2],
    [chords/2-w/2,-h/2],[-chords/2-w/2,-h/2]];
  const pieces=Array.from({length:n},(_,i)=>{
    const up=i%2===0;
    const target=[(i-(n-1)/2)*w,(up?1:-1)*h/2];
    const end=up?-Math.PI/2:Math.PI/2;
    const original=(i-(n-1)/2)*2*half;
    const change=Math.atan2(Math.sin(end-original),Math.cos(end-original));
    // Only the rigid motion changes. A point on the wood keeps its
    // distance to the tip, angular position and grain direction.
    function at(t,[x,y],[u,v]){
      if(!Number.isFinite(t)||t<0||t>1)throw RangeError("Fortschritt außerhalb des Wegs");
      return {x:mix(x,u+target[0],t),y:mix(y,v+target[1],t),
        direction:original+change*t,turn:change*t};
    }
    return {i,up,target,original,at};
  });
  return {r,n,piece,half,w,h,chords,topLength,outer,interior,pieces};
}
