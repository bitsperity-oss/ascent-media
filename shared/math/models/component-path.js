import { clamp } from "../core/numbers.js";
import { delta3 } from "./space-frame.js";

const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function gap([x,y],[a,b],[u,v]){
  const i=u-a,j=v-b;
  const t=i||j?clamp(((x-a)*i+(y-b)*j)/(i*i+j*j)):0;
  return Math.hypot(x-a-i*t,y-b-j*t);
}
function crosses(a,b,c,d){
  const turn=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x);
  return turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0;
}

// A displacement and its three components form a closed polygon.
// Score each possible order by the smallest distance from a vertex
// to any non-incident edge in the supplied projections. Reject a
// self-crossing projection even if its corners are far apart.
export function routeGap(points){
  const n=points.length;
  if(n<2||n>4||!points.every(q=>q.length===2&&q.every(Number.isFinite)))
    throw RangeError("Zwei bis vier projizierte Punkte erwartet");
  if(n===4){
    const [a,b,c,d]=points;
    if(crosses(a,b,c,d)||crosses(b,c,d,a))return 0;
  }
  let best=Infinity;
  for(let i=0;i<n;i++){
    const a=points[i],j=(i+1)%n,b=points[j];
    best=Math.min(best,Math.hypot(a[0]-b[0],a[1]-b[1]));
    for(let k=0;k<n;k++)if(k!==i&&k!==j)best=Math.min(best,gap(points[k],a,b));
  }
  return best;
}

// Select once for the whole animation. These are sample views, not a
// guarantee for unseen camera poses. Never reorder an ongoing motion.
export function componentPath(start,end,views){
  if(![start,end].every(v=>Array.isArray(v)&&v.length===3&&Array.from(v).every(Number.isFinite))||
    !Array.isArray(views)||!views.length)throw RangeError("Zwei Orte und mindestens eine Ansicht angeben");
  const shift=delta3(start,end);
  if(!shift.some(Boolean))throw RangeError("Die beiden Orte fallen zusammen");
  let best;
  for(const candidate of orders){
    const order=candidate.filter(i=>shift[i]!==0);
    const points=[start.slice()];
    for(const i of order){
      const q=points.at(-1).slice();
      q[i]=end[i];
      points.push(q);
    }
    const gaps=views.map(c=>routeGap(points.map(q=>c.project(q))));
    const clearance=Math.min(...gaps);
    if(!best||clearance>best.clearance+1e-8)best={order,points,clearance};
  }
  const {order}=best;
  function at(t){
    if(!(Number.isFinite(t)&&t>=0&&t<=1))throw RangeError("Zeitpunkt außerhalb des Wegs");
    const progress=[0,0,0];
    for(const [j,i] of order.entries())progress[i]=clamp(t*order.length-j);
    const point=start.map((x,i)=>progress[i]===1?end[i]:x+shift[i]*progress[i]);
    return {progress,point};
  }
  return {...best,shift,at};
}
