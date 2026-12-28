import {Fraction} from "../core/numbers.js";
import {minus,plus,perp,times,unit} from "./geometry.js";

// The three sides are given measurements. No use of the theorem about
// the squares on the sides is required of the learner. Check the authors'
// data here, since an exact right angle is also marked in the drawing.
export function rightPanel(w,h,s){
  if(![w,h,s].every(t=>Number.isSafeInteger(t)&&t>0)||!Number.isSafeInteger(2*(w+h+s))||
      BigInt(w)**2n+BigInt(h)**2n!==BigInt(s)**2n)throw RangeError("Drei passende Maße im rechten Dreieck angeben.");
  const lengths=[w,s,h],points=[[0,0],[w,0],[0,h]],rim=w+h+s;
  const area=new Fraction(w).mul(h).div(2);
  // Joining a second copy by a half turn identifies BOTH lips of the
  // inside seam. For trim, count neither. For seam tape, count it once.
  function joined(edge){
    if(![0,1,2].includes(edge))throw RangeError("Eine ganze Kante zum Verbinden wählen.");
    const a=points[edge],b=points[(edge+1)%3],c=points[(edge+2)%3];
    const turn=p=>minus(plus(a,b),p),twin=points.map(turn);
    const normal=unit(perp(minus(b,a)));
    const seam=lengths[edge],outside=2*(rim-seam);
    function spread(gap){
      if(!Number.isFinite(gap)||gap<0)throw RangeError("Abstand zwischen den Zuschnitten prüfen.");
      const shift=times(normal,gap/2);
      return [points.map(p=>plus(p,shift)),twin.map(p=>minus(p,shift))];
    }
    return {edge,seam,outside,taped:outside+seam,area:area.mul(2),spread,
      join:[a,b],boundary:[a,c,b,turn(c),a]};
  }
  // Recover the missing seam by tracing the actual four exposed edges.
  // Equal legs give two possible choices but only one possible length.
  const layouts=lengths.map((_,edge)=>joined(edge));
  const shortest=Math.min(...layouts.map(x=>x.outside));
  return {w,h,s,points,lengths,rim,area,joined,layouts,shortest};
}

// Each row gains two triangles. Their vertices are points in the original
// lattice, so a learner can trace all n copies along a side as well.
export function triangularTiling(w,h,n){
  if(![w,h,n].every(Number.isSafeInteger)||Math.min(w,h,n)<=0||n>40||
    !Number.isSafeInteger(Math.max(w,h)*n))throw RangeError("Maße und Teilung des Musters prüfen.");
  const corners=(x,y)=>[x*w,y*h];
  const tiles=[];
  for(let y=0;y<n;y++){
    for(let x=0;x<n-y;x++){
      const a=corners(x,y),b=corners(x+1,y),c=corners(x,y+1);
      tiles.push([a,b,c]);
      if(x+1<n-y)tiles.push([corners(x+1,y+1),c,b]);
    }
  }
  return {tiles,outline:[corners(0,0),corners(n,0),corners(0,n)]};
}
