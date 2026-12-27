import { mix } from "../core/numbers.js";
import { toss } from "../core/motion.js";
import { pebble } from "../material/stone.js";
import { group } from "./draw.js";

// Stable row-major identities. The artist can change material, spacing or shape.
export function arrayAt(n,columns,{x=380,y=200,dx=60,dy=dx}={}){
  const rows=Math.ceil(n/columns);
  return Array.from({length:n},(_,i)=>[
    x+(i%columns-(columns-1)/2)*dx, y+(Math.floor(i/columns)-(rows-1)/2)*dy
  ]);
}
export function moveCounters(ctx,from,to,m,{start=0,length=1.6,delay=.04,arc=20,r=23,endRadius=r,draw=pebble}={}){
  if(from.length!==to.length)throw Error("Die Anzahl muss beim Umlegen erhalten bleiben.");
  const stones=from.map((a,i)=>{
    const t=m.stagger(i,delay,start,length);
    const [x,y]=toss(a,to[i],arc,t);
    return {i,x,y,t,lift:Math.sin(Math.PI*t)};
  });
  for(const {i,x,y,t,lift} of stones.sort((a,b)=>a.lift-b.lift)){
    draw(ctx,i,x,y,mix(r,endRadius,t),lift);
  }
}
export function countIn(ctx,points,m,{start=0,delay=.1,r=23,draw=pebble}={}){
  points.forEach(([x,y],i)=>{
    const k=m.stagger(i,delay,start,.45);
    group(ctx,{opacity:k,y:-12*(1-k)},()=>draw(ctx,i,x,y,r));
  });
}
