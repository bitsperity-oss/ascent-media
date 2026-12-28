import { clamp,mix } from "./numbers.js";

// Minimum total squared travel between two sets of interchangeable
// objects. Hungarian shortest augmenting paths. Row and column zero
// are the dummy vertex. A tie keeps the earliest candidate.
function assignment(cost){
  const n=cost.length;
  const left=new Float64Array(n+1),right=new Float64Array(n+1);
  const matched=new Int32Array(n+1),via=new Int32Array(n+1);
  for(let i=1;i<=n;i++){
    matched[0]=i;
    const visited=new Uint8Array(n+1);
    const slack=new Float64Array(n+1).fill(Infinity);
    let col=0;
    do{
      visited[col]=1;
      const row=matched[col];
      let best=Infinity,next=0;
      for(let j=1;j<=n;j++)if(!visited[j]){
        const gap=cost[row-1][j-1]-left[row]-right[j];
        if(gap<slack[j]){slack[j]=gap;via[j]=col;}
        if(slack[j]<best){best=slack[j];next=j;}
      }
      if(!next)throw RangeError("Kein erreichbarer Zielpunkt");
      for(let j=0;j<=n;j++){
        if(visited[j]){left[matched[j]]+=best;right[j]-=best;}
        else slack[j]-=best;
      }
      col=next;
    }while(matched[col]);
    do{
      const previous=via[col];
      matched[col]=matched[previous];
      col=previous;
    }while(col);
  }
  const slots=Array(n);
  for(let j=1;j<=n;j++)slots[matched[j]-1]=j-1;
  return slots;
}

function points(input){
  if(!Array.isArray(input)||!input.length)throw RangeError("Leere Punktmenge");
  return Array.from(input,p=>{
    if(!Array.isArray(p)||p.length!==2||!Array.from(p).every(x=>Number.isFinite(x)&&Math.abs(x)<=1e9))
      throw RangeError("Bildkoordinaten prüfen");
    return p.slice();
  });
}

// For every pair the start and end difference vectors have a nonnegative
// dot product. Otherwise exchanging those two destinations would lower
// the cost. The exact limiting separation along the whole move occurs
// at the orthogonal projection onto their difference segment, or an end.
// Pass the SAME progress (possibly eased) to all points. Persistent
// labels or non-interchangeable colours require separate assignments.
export function matchClouds(start,end){
  const a=points(start),b=points(end);
  if(a.length!==b.length)throw RangeError("Gleich viele Start- und Zielpunkte angeben");
  const costs=a.map(([x,y])=>b.map(([u,v])=>(x-u)**2+(y-v)**2));
  const order=Object.freeze(assignment(costs)),targets=order.map(j=>b[j]);
  const cost=costs.reduce((sum,row,i)=>sum+row[order[i]],0);
  let distance=Infinity,pair=null,at=0;
  for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
    const dx=a[i][0]-a[j][0],dy=a[i][1]-a[j][1];
    const ux=targets[i][0]-targets[j][0],uy=targets[i][1]-targets[j][1];
    const vx=ux-dx,vy=uy-dy;
    const vv=vx*vx+vy*vy;
    const t=vv?clamp(-(dx*vx+dy*vy)/vv):0;
    const gap=t===1?Math.hypot(ux,uy):Math.hypot(dx+vx*t,dy+vy*t);
    if(gap<distance){distance=gap;pair=[j,i];at=t;}
  }
  function point(index,progress){
    if(!Number.isInteger(index)||!a[index]||!Number.isFinite(progress))throw RangeError("Punkt und Zeitpunkt prüfen");
    const [x,y]=a[index],[u,v]=targets[index];
    if(progress<=0)return [x,y];
    if(progress>=1)return [u,v];
    return [mix(x,u,progress),mix(y,v,progress)];
  }
  return {order,cost,distance,pair,at,point};
}
