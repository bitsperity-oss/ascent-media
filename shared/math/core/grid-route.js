import { linear } from "./motion.js";
import { clamp,ease,mix } from "./numbers.js";

const flip=([x,y])=>[y,x];
const equals=(a,b)=>a[0]===b[0]&&a[1]===b[1];

// Fill holes with invisible pieces. A complete grid has exactly W moves
// from each row and W into each row, even when some starts stay put.
function complete(from,to,w,h){
  const key=([x,y])=>y*w+x;
  const empty=points=>{
    const taken=new Set(points.map(key)),holes=[];
    if(taken.size!==points.length)throw RangeError("Zwei Plätze im Raster fallen zusammen");
    for(let i=0;i<w*h;i++)if(!taken.has(i))holes.push(i);
    return holes;
  };
  const cell=i=>[i%w,Math.floor(i/w)];
  const starts=empty(from),ends=new Set(empty(to));
  const result=from.map((a,i)=>({a,b:to[i]}));
  const free=[];
  for(const k of starts){
    if(ends.delete(k))result.push({a:cell(k),b:cell(k)});
    else free.push(k);
  }
  const remaining=Array.from(ends);
  free.forEach((k,i)=>result.push({a:cell(k),b:cell(remaining[i])}));
  return result;
}

// Give every move a temporary column. In the bipartite graph of start
// rows and finish rows, a perfect matching exists by regularity. Removing
// its edges gives another regular graph and thus the next column.
// Parallel edges represent distinct pieces, including repeated values.
function assign(pieces,w,h){
  const rows=Array.from({length:h},()=>[]);
  pieces.forEach(p=>rows[p.a[1]].push(p));
  for(let col=0;col<w;col++){
    const used=Array(h);
    const cost=p=>Math.abs(p.a[0]-col)+Math.abs(p.b[0]-col);
    for(const row of rows)row.sort((a,b)=>cost(a)-cost(b));
    function claim(i,seen){
      for(const p of rows[i]){
        const j=p.b[1];
        if(p.col!=null||seen.has(j))continue;
        seen.add(j);
        if(!used[j]||claim(used[j].a[1],seen)){
          used[j]=p;
          return true;
        }
      }
      return false;
    }
    for(let i=0;i<h;i++)if(!claim(i,new Set()))throw Error("Keine freie Zwischenbahn");
    for(const p of used)p.col=col;
  }
}

// Odd-even sort uses disjoint pairs of neighbouring cells in each round.
// Every row can move at once. Transpose the coordinates for a column pass.
function passes(from,to,w,h){
  const pieces=complete(from,to,w,h),frames=[from];
  const positions=pieces.map(p=>p.a.slice());
  assign(pieces,w,h);
  function sort(axis,destination){
    const count=axis?h:w;
    const bands=Array.from({length:axis?w:h},()=>[]);
    positions.forEach((v,i)=>{bands[v[1-axis]][v[axis]]=i;});
    for(let beat=0;beat<count;beat++){
      let moved=false;
      for(const band of bands)for(let k=beat%2;k+1<count;k+=2){
        const i=band[k],j=band[k+1];
        if(destination(pieces[i])<=destination(pieces[j]))continue;
        [band[k],band[k+1]]=[j,i];
        positions[i][axis]++;
        positions[j][axis]--;
        if(i<from.length||j<from.length)moved=true;
      }
      if(moved)frames.push(positions.slice(0,from.length).map(p=>p.slice()));
    }
  }
  sort(0,p=>p.col);
  sort(1,p=>p.b[1]);
  sort(0,p=>p.b[0]);
  return frames;
}

// Grid indices are [column,row]. A piece, including its border, can occupy
// HALF the pitch on each axis. During the first and last quarter of a swap
// the centres are at least 11/16 apart along the lane. In between they are
// half a cell apart across it. Adjacent lanes each use at most a quarter
// of their shared gap. Sample as often as needed, in either direction.
export function gridRoute(from,to){
  const valid=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isSafeInteger(n)&&n>=0);
  if(!from.length||from.length!==to.length||!from.every(valid)||!to.every(valid))
    throw RangeError("Ein Paar von Rasterplätzen für jedes Stück angeben");
  const all=from.concat(to),size=d=>Math.max(...all.map(p=>p[d]))+1;
  const w=size(0),h=size(1);
  if(!Number.isSafeInteger(w*h))throw RangeError("Raster zu groß");
  const a=from.map(p=>p.slice()),b=to.map(p=>p.slice());
  const regular=passes(a,b,w,h),transposed=passes(a.map(flip),b.map(flip),h,w);
  const frames=regular.length<=transposed.length?regular:transposed.map(frame=>frame.map(flip));
  if(!frames.at(-1).every((p,i)=>equals(p,b[i])))throw Error("Ziel im Raster verfehlt");
  const rounds=frames.length-1;
  function at(i,progress){
    if(!Number.isInteger(i)||!a[i]||!Number.isFinite(progress))throw RangeError("Rasterstück und Fortschritt prüfen");
    const t=clamp(progress)*rounds,k=Math.floor(t),u=t-k;
    const [x,y]=frames[k][i];
    if(!u)return [x,y];
    const end=frames[k+1][i],dx=end[0]-x,dy=end[1]-y;
    const advance=ease(u),rise=.25*ease(4*Math.min(u,1-u));
    return [x+advance*dx+rise*dy,y+advance*dy-rise*dx];
  }
  return {at,rounds};
}

// Leave the author's first layout, perform the swaps at a smaller scale
// and spread out in the final layout. Start and end are [x,y,size] triples.
// The caller chooses a size that fits half a cell and checks the unscaled
// layouts, which may have different indents, pitches and even curved rows.
export function gridTransit(from,to,{origin,pitch,size,times}){
  const valid=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite);
  if(!valid(origin)||!valid(pitch)||pitch.some(d=>d<=0)||!Number.isFinite(size)||size<=0||
    times.length!==4||!times.every((n,i)=>Number.isFinite(n)&&(!i||n>times[i-1])))
    throw RangeError("Abstände und Zeitfenster des Sortierrasters prüfen");
  const {at}=gridRoute(from,to),[x,y]=origin,[dx,dy]=pitch,[a,b,c,d]=times;
  return m=>{
    const into=m.range(a,b),turn=m.range(b,c,linear),out=m.range(c,d);
    return (i,start,end)=>{
      if(!into)return start.slice();
      if(out===1)return end.slice();
      const [u,v]=at(i,turn),tile=[x+u*dx,y+v*dy,size];
      if(into<1)return tile.map((s,j)=>mix(start[j],s,into));
      if(out>0)return tile.map((s,j)=>mix(s,end[j],out));
      return tile;
    };
  };
}
