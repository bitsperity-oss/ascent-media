import { corners3,delta3,scale3,unit3 } from "./space-frame.js";
import { cross,dotProduct,interpolate } from "./plane.js";

// Orient a spaceFrame towards the origin from a given world direction.
// Parallel rays then collapse to the same image point.
export function endView(direction){
  if(direction.length!==3)throw RangeError("Drei Koordinaten erwartet");
  const [x,y,z]=unit3(direction);
  return {yaw:x||y?Math.atan2(x,-y):0,pitch:Math.atan2(z,Math.hypot(x,y))};
}

// Drawing geometry only. Decide incidence and rank with exact equations.
// The fourth entry is the right hand side of a x + b y + c z = d.
export function planeWindow(row,box){
  if(row.length!==4||!row.every(Number.isFinite)||box.length!==3||
    !box.every(([a,b])=>Number.isFinite(a)&&Number.isFinite(b)&&a<b))
    throw RangeError("Ebene und Raumfenster prüfen");
  const n=row.slice(0,3),unit=unit3(n),level=row[3]/Math.hypot(...n);
  const corners=corners3(box),points=[];
  const eps=1e-10*Math.max(...box.map(([a,b])=>b-a));
  const dist=q=>dotProduct(unit,q)-level;
  for(const [i,a] of corners.entries()){
    const s=dist(a);
    if(Math.abs(s)<=eps){points.push(a);continue;}
    for(const bit of [1,2,4]){
      if(i&bit)continue;
      const b=corners[i|bit],t=dist(b);
      if(Math.abs(t)>eps&&s*t<0)points.push(interpolate(a,b,s/(s-t)));
    }
  }
  if(points.length>=3){
    const center=scale3(points.reduce((sum,q)=>q.map((v,i)=>sum[i]+v),[0,0,0]),1/points.length);
    const u=unit3(delta3(center,points[0])),v=cross(unit,u);
    const angle=q=>Math.atan2(dotProduct(delta3(center,q),v),dotProduct(delta3(center,q),u));
    points.sort((a,b)=>angle(a)-angle(b));
  }
  return {points,dist,unit,level,eps};
}

// Split along the actual line of intersection. Painter's order by
// centroid alone cannot render intersecting translucent panes correctly.
export function paneOrder(panes,eye){
  if(!panes.length)return [];
  const [cut,...rest]=panes;
  const side=dotProduct(eye,cut.unit)>=0?1:-1;
  const near=[],far=[],same=[cut];
  for(const pane of rest){
    const q=pane.points,D=q.map(a=>{
      const s=side*cut.dist(a);return Math.abs(s)<=cut.eps?0:s;
    });
    const plus=D.some(v=>v>0),minus=D.some(v=>v<0);
    if(!plus||!minus){(plus?near:minus?far:same).push(pane);continue;}
    const pos=[],neg=[];
    for(const [i,a] of q.entries()){
      const j=(i+1)%q.length,b=q[j];
      if(D[i]>=0)pos.push(a);
      if(D[i]<=0)neg.push(a);
      if(D[i]*D[j]<0){
        const p=interpolate(a,b,D[i]/(D[i]-D[j]));
        pos.push(p);neg.push(p);
      }
    }
    near.push({...pane,points:pos});far.push({...pane,points:neg});
  }
  return [...paneOrder(far,eye),...same,...paneOrder(near,eye)];
}
