import { clamp,ease,mix } from "./numbers.js";

// Each pass moves along ONE axis. All members of the same lane share one
// time parameter, so every intermediate gap is a convex combination of two
// valid gaps. Other lanes may start later without disturbing that invariant.
function sweep(from,to,axis,minimum,delay){
  const bands=new Map();
  for(const [i,p] of from.entries()){
    const k=p[1-axis];
    if(!bands.has(k))bands.set(k,[]);
    bands.get(k).push(i);
  }
  const offsets=[];
  const coordinates=[...bands.keys()].sort((a,b)=>a-b);
  for(const [lane,k] of coordinates.entries()){
    if(lane&&k-coordinates[lane-1]<minimum[1-axis])throw new RangeError("Abstand zwischen den Bahnen zu klein");
    const members=bands.get(k).sort((a,b)=>from[a][axis]-from[b][axis]);
    for(const [j,i] of members.entries()){
      const before=members[j-1];
      if(j&&(from[i][axis]-from[before][axis]<minimum[axis]||to[i][axis]-to[before][axis]<minimum[axis]))
        throw new RangeError("Reihenfolge oder Abstand innerhalb einer Bahn");
      offsets[i]=lane*delay/Math.max(1,coordinates.length-1);
    }
  }
  return (i,t)=>{
    const u=ease((t-offsets[i])/(1-delay));
    const a=from[i],b=to[i];
    if(u===0||u===1)return (u===0?a:b).slice();
    const out=a.slice();
    out[axis]=mix(a[axis],b[axis],u);
    return out;
  };
}

// A move has two beats [0,1] and [1,2]. 'extent' includes the desired
// gutter around each tile. A path is valid in reverse and at a random seek.
export function lanes(from,to,{first="x",extent,delay=0}={}){
  const pair=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
  if(!from.length||from.length!==to.length||!from.every(pair)||!to.every(pair)||!pair(extent)||
    !extent.every(v=>v>0)||!["x","y"].includes(first)||!(delay>=0&&delay<1))throw new RangeError("Bahnparameter prüfen");
  const a=from.map(p=>p.slice()),b=to.map(p=>p.slice()),axis=first==="x"?0:1;
  const mid=a.map((p,i)=>axis?[p[0],b[i][1]]:[b[i][0],p[1]]);
  const out=sweep(a,mid,axis,extent,delay);
  const back=sweep(mid,b,1-axis,extent,delay);
  return (i,t)=>t<1?out(i,t):back(i,t-1);
}

// Odd-even transposition using disjoint adjacent swaps. The two tokens
// follow opposite semicircles about their midpoint. Distance inside a swap
// is one slot. Separate pairs keep at least one slot of horizontal space.
// One unit is the distance between adjacent slot centres.
export function rankPaths(values) {
  if(!values.length||!values.every(Number.isFinite))throw new RangeError("Endliche Beobachtungen erwartet");
  const order=values.map((_,i)=>i),rounds=[];
  const positions=()=>{const slots=[];order.forEach((id,slot)=>{slots[id]=slot;});return slots;};
  let idle=0;
  for(let k=0;k<order.length&&idle<2;k++){
    const before=positions();
    let changed=false;
    for(let j=k%2;j+1<order.length;j+=2){
      const a=order[j],b=order[j+1];
      if(values[a]>values[b]){
        order[j]=b;
        order[j+1]=a;
        changed=true;
      }
    }
    if(changed){rounds.push([before,positions()]);idle=0;}
    else idle++;
  }
  const final=positions();
  return (i,progress)=>{
    const t=clamp(progress)*rounds.length;
    if(t===rounds.length)return [final[i],0];
    const k=Math.floor(t),[a,b]=rounds[k],direction=b[i]-a[i];
    if(!direction||t===k)return [a[i],0];
    const theta=Math.PI*ease(t-k);
    return [a[i]+direction*.5*(1-Math.cos(theta)),-direction*.5*Math.sin(theta)];
  };
}

// Move two complete rows sideways before they can cross vertically.
// The shift is a fraction of the full row width. Once the rows change
// places the two 46% strips have a 4% gutter, even for adjacent rows.
// Intermediate rows can fade in place while the moving rows are parked.
export function rowPass(progress){
  if(!Number.isFinite(progress))throw RangeError("Zeitpunkt der Vertauschung prüfen");
  const t=clamp(progress);
  const lane=ease(Math.min(t,1-t)/.28);
  const travel=ease((t-.28)/.44);
  return {scale:1-.54*lane,shift:.25*lane,travel,vacate:ease(lane*1.35)};
}
