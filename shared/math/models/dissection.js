import { clamp,mix } from "../core/numbers.js";
import { dotProduct } from "./plane.js";

// A rigid rectangular tile is addressed by its centre. Positions are in
// mathematical length units, with the second coordinate pointing down.
export function tile(id,left,top,w,h){
  if(![left,top,w,h].every(Number.isFinite)||!(w>0&&h>0))throw RangeError("Rechteck prüfen");
  return {id,x:left+w/2,y:top+h/2,w,h,angle:0};
}
export function splitSquare(a,b){
  return [tile("aa",0,b,a,a),tile("ab",0,0,a,b),tile("ba",a,b,b,a),tile("bb",a,0,b,b)];
}
export function edgesOf({x,y,w,h,angle}){
  const c=Math.cos(angle),s=Math.sin(angle);
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+(i*w*c-j*h*s)/2,y+(i*w*s+j*h*c)/2]);
}
export function overlaps(a,b,epsilon=1e-8){
  const A=edgesOf(a),B=edgesOf(b);
  for(const angle of [a.angle,b.angle]){
    const c=Math.cos(angle),s=Math.sin(angle);
    for(const axis of [[c,s],[-s,c]]){
      const U=A.map(p=>dotProduct(p,axis)),V=B.map(p=>dotProduct(p,axis));
      if(Math.min(...U)>=Math.max(...V)-epsilon||Math.min(...V)>=Math.max(...U)-epsilon)return false;
    }
  }
  return true;
}
export function shift(tile,{x=tile.x,y=tile.y,angle=tile.angle},progress){
  const t=clamp(progress);
  return {...tile,x:mix(tile.x,x,t),y:mix(tile.y,y,t),angle:mix(tile.angle,angle,t)};
}

// Separate the upper strip, carry it clear of the long rectangle and turn
// it by a quarter-turn. Its circular sweep clears the rectangle below.
export function differenceSquare(a,b,t){
  if(!(a>b&&b>0))throw RangeError("Für dieses Schnittbild gilt a > b > 0.");
  const base=tile("base",0,b,a,a-b);
  const strip=tile("strip",0,0,a-b,b);
  const r=Math.hypot(b,a-b)/2;
  const x=a+r,y=b-r;
  const raised=shift(strip,{y},t*5);
  const across=shift(raised,{x},(t-.2)*4);
  const turned=shift(across,{angle:Math.PI/2},(t-.45)*4);
  const final=shift(turned,{x:a+b/2,y:(a+b)/2},(t-.7)/.3);
  return [base,final];
}
