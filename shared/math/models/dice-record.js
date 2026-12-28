import { gridTransit } from "../core/grid-route.js";

// A past record, with each throw kept as a separate object. Sort the
// hits to the front, preserving the original order in both groups.
export function diceRecord(rolls,face,columns){
  if(![face,...rolls].every(v=>Number.isSafeInteger(v)&&v>=1&&v<=6)||
    !Number.isSafeInteger(columns)||columns<2||columns>10||rolls.length<columns||
    rolls.length>5*columns||rolls.length%columns)throw RangeError("Vollständige Würfelreihen prüfen");
  const count=rolls.length,rows=count/columns;
  const cell=i=>[i%columns,Math.floor(i/columns)];
  const order=rolls.map((v,i)=>i).sort((a,b)=>Number(rolls[b]===face)-Number(rolls[a]===face));
  const dx=Math.min(84,675/columns),dy=Math.min(80,333/rows),min=Math.min(dx,dy);
  const x=380-dx*(columns-1)/2,y=183-dy*(rows-1)/2;
  const locate=([u,v])=>[x+dx*u,y+dy*v,min*.37];
  const before=rolls.map((v,i)=>cell(i)),after=rolls.map((v,i)=>cell(order.indexOf(i)));
  const move=gridTransit(before,after,{origin:[x,y],pitch:[dx,dy],size:min*.208,times:[.9,1.7,7.2,8]});
  const list=rolls.map((n,i)=>({n,i,hit:n===face,from:locate(before[i]),to:locate(after[i])}));
  return {list,hits:list.filter(e=>e.hit).length,order,positions:m=>{
    const pose=move(m);
    return list.map(({i,from,to})=>pose(i,from,to));
  }};
}
