import { Fraction as Q } from "../core/numbers.js";
import { rational } from "./triple.js";

const zero=new Q(0),abs=x=>x.n<0n?x.mul(-1):x;
const sum=items=>items.reduce((a,b)=>a.add(b),zero);
const cmp=(a,b)=>a.equals(b)?0:a.sub(b).n<0n?-1:1;
export function stream(cuts,heights){
  const edges=cuts.map(rational);
  if(!heights.length||edges.length!==heights.length+1||edges.some((v,i)=>i&&cmp(v,edges[i-1])<=0))
    throw RangeError("Streifen und Zeitgrenzen prüfen");
  const values=heights.map(rational);
  const cells=values.map((height,i)=>{
    const a=edges[i],b=edges[i+1],dx=b.sub(a);
    return {i,a,b,dx,height,amount:height.mul(dx),x:a.add(b).div(2)};
  });
  const signed=sum(cells.map(q=>q.amount));
  const motion=sum(cells.map(q=>abs(q.amount)));
  return {edges,cells,signed,motion};
}

// Piecewise constant currents may switch at different times. Split at
// the union of all switches before combining any heights. Integrating
// the absolute NET current differs from total traffic in separate pipes.
export function currents(...sources){
  if(!sources.length)throw RangeError("Mindestens eine Leitung angeben");
  const start=sources[0][0].edges[0],end=sources[0][0].edges.at(-1);
  if(sources.some(([s])=>!start.equals(s.edges[0])||!end.equals(s.edges.at(-1))))
    throw RangeError("Nur dasselbe Zeitintervall zusammenfassen");
  const all=sources.flatMap(([s])=>s.edges).sort(cmp);
  const cuts=all.filter((x,i)=>!i||!x.equals(all[i-1]));
  const parts=sources.map(([s,k=1])=>{
    let i=0;
    const weight=rational(k);
    return stream(cuts,cuts.slice(0,-1).map(a=>{
      while(cmp(a,s.edges[i+1])>=0)i++;
      return s.cells[i].height.mul(weight);
    }));
  });
  const net=stream(cuts,cuts.slice(0,-1).map((_,i)=>sum(parts.map(s=>s.cells[i].height))));
  const gross=sum(parts.map(q=>q.motion));
  return {parts,net,gross,inward:gross.add(net.signed).div(2),outward:gross.sub(net.signed).div(2)};
}
export function currentCells(s){
  return s.cells.map(c=>Object.fromEntries(Object.entries(c).map(([k,v])=>[k,k==="i"?v:v.number()])));
}
