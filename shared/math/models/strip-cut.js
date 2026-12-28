import { signedArea } from "./polygon.js";
import { interpolate } from "./plane.js";
import { move,rotate } from "./geometry.js";

// World coordinates, y up. Split a very oblique parallelogram into
// narrower strips before the perpendicular cut. Neither step shears
// the pieces. The translations are in physical units, not screen space.
export function stripCut(base,height,run,rows=Math.floor(Math.abs(run)/base)+1){
  if(![base,height,run].every(Number.isFinite)||base<=0||height<=0||
    !Number.isSafeInteger(rows)||rows<1||rows>256||Math.abs(run)>rows*base)
    throw new RangeError("Das Lot muss in jedem Streifen auf die Grundseite fallen.");
  const h=height/rows,s=run/rows,flip=s<0,d=Math.abs(s);
  const orient=([x,y])=>[flip?base-x:x,y];
  const polygon=[[0,0],[base,0],[base+run,height],[run,height]];
  const strips=Array.from({length:rows},(_,i)=>{
    const start=i*d,end=start+d;
    const A=[start,i*h],B=[start+base,i*h],C=[end+base,(i+1)*h],D=[end,(i+1)*h],F=[end,i*h];
    const body=(d===base?[F,C,D]:[F,B,C,D]).map(orient);
    const corner=d===0?[]:[A,F,D].map(orient);
    // A centred common interval leaves room for labels on both sides.
    const delta=run/2-(flip?-end:end);
    function positions(cut,stack){
      const offset=delta*stack;
      return {main:body.map(move([offset,0])),
        tip:corner.map(move([offset+(flip?-base:base)*cut,0]))};
    }
    return {body,corner,cut:[F,D].map(orient),positions};
  });
  return {strips,base,height,run,polygon,area:Math.abs(signedArea(polygon))};
}

// The same half-turn doubles a triangle and a trapezoid. A zero top
// edge gives exactly three vertices and never a duplicated point.
export function doublePatch(base,top,height,run){
  if(![base,top,height,run].every(Number.isFinite)||base<=0||top<0||height<=0)
    throw new RangeError("Positive Basis und Höhe, keine negative Parallelseite.");
  const A=[0,0],B=[base,0],C=[run+top,height],D=[run,height];
  const patch=top===0?[A,B,C]:[A,B,C,D];
  const center=interpolate(B,C,.5);
  const copy=t=>patch.map(rotate(center,t*Math.PI));
  const whole=[A,[base+top,0],[base+top+run,height],D];
  return {patch,center,copy,whole,area:Math.abs(signedArea(patch))};
}
