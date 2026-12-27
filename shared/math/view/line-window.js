import { line,arrow,dot } from "./draw.js";

// Render a finite section of an infinite line, ray or segment. Directed
// strokes keep their requested orientation even when t decreases.
export function path3(ctx,c,path,ink,{a=path?.from,b=path?.to,width=4.4,dash=[],head=0}={}){
  if(!path)return;
  const lo=Math.max(Math.min(a,b),path.from),hi=Math.min(Math.max(a,b),path.to);
  if(lo>hi)return;
  const point=t=>c.project(path.at(t));
  const A=point(a<b?lo:hi),B=point(a<b?hi:lo);
  if(Math.hypot(A[0]-B[0],A[1]-B[1])<.45)dot(ctx,...A,width/2,ink);
  else if(head)arrow(ctx,A,B,ink,width,head,dash);
  else line(ctx,[A,B],ink,width,dash);
}
