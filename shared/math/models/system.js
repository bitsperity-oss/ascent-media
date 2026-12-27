import { Fraction as Q } from "../core/numbers.js";
// A row [a,b,c] means a·x + b·y = c. Vertical lines and empty or
// tautological equations are legitimate input. No threshold on slopes.
export function row(values){
  if(!Array.isArray(values)||values.length!==3)throw new TypeError("Drei Koeffizienten benötigt");
  return values.map(Q.from);
}
export function lineThrough(A,B){
  const [x,y]=A.map(Q.from),[u,v]=B.map(Q.from);
  const a=v.sub(y),b=x.sub(u);
  if(!a.n&&!b.n)throw new RangeError("Zwei verschiedene Punkte benötigt");
  return [a,b,a.mul(x).add(b.mul(y))];
}
export function slopeForm(values){
  const [a,b,c]=row(values);
  if(!b.n)return null;
  return {m:a.mul(-1).div(b),offset:c.div(b)};
}
export function residual(values,x,y){
  const [a,b,c]=row(values);
  return a.mul(x).add(b.mul(y)).sub(c);
}
export function combineRows(A,B,factorA=1,factorB=1){
  const g=row(B);
  return row(A).map((v,i)=>v.mul(factorA).add(g[i].mul(factorB)));
}
export function solvePair(A,B){
  const rows=[row(A),row(B)];
  const lines=rows.filter(([a,b])=>a.n||b.n);
  if(rows.some(([a,b,c])=>!a.n&&!b.n&&c.n))return {kind:"empty"};
  if(!lines.length)return {kind:"plane"};
  if(lines.length===1)return {kind:"line",line:lines[0]};
  const [[a,b,c],[d,e,f]]=lines;
  const det=a.mul(e).sub(b.mul(d));
  const dx=c.mul(e).sub(b.mul(f)),dy=a.mul(f).sub(c.mul(d));
  if(!det.n)return dx.n||dy.n?{kind:"empty"}:{kind:"line",line:lines[0]};
  return {kind:"point",x:dx.div(det),y:dy.div(det)};
}
// Floating point conversion happens only at the boundary of the viewport.
export function sectionOfLine(values,{x0,x1,y0,y1}){
  const [a,b,c]=row(values).map(v=>v.number());
  if(!a&&!b)return [];
  if(!b){const x=c/a;return x<x0||x>x1?[]:[[x,y0],[x,y1]];}
  if(!a){const y=c/b;return y<y0||y>y1?[]:[[x0,y],[x1,y]];}
  const at=y=>(c-b*y)/a;
  const u=Math.max(x0,Math.min(at(y0),at(y1))),v=Math.min(x1,Math.max(at(y0),at(y1)));
  if(v<u)return [];
  return [[u,(c-a*u)/b],[v,(c-a*v)/b]];
}
