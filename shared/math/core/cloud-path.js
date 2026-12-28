import { matchClouds } from "./transport.js";
import { clamp,random } from "./numbers.js";

// Carry the same identities along more than one rearrangement. Each stop
// takes the previous endpoints in identity order, never in slot order.
// All objects share the same lift during a leg, so their relative vectors
// and the continuous clearance proof from matchClouds stay unchanged.
export function cloudPath(layouts,{lift=0}={}){
  if(!Array.isArray(layouts)||layouts.length<2||!Array.isArray(layouts[0])||
    !Number.isFinite(lift)||lift<0||lift>1e9)throw RangeError("Stationen und Bogenhöhe prüfen");
  const legs=[],length=layouts.length-1,count=layouts[0].length;
  let from=layouts[0],distance=Infinity,pair=null,at=0;
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  for(let k=0;k<length;k++){
    const leg=matchClouds(from,layouts[k+1]);
    legs.push(leg);
    if(leg.distance<distance){
      distance=leg.distance;
      pair=leg.pair;
      at=k+leg.at;
    }
    const next=leg.order.map((_,i)=>leg.point(i,1));
    for(let i=0;i<count;i++){
      const [x,y]=from[i],[a,b]=next[i];
      left=Math.min(left,x,a);right=Math.max(right,x,a);
      top=Math.min(top,y,b);bottom=Math.max(bottom,y,b);
      if(lift){
        const t=.5-(b-y)/(8*lift);
        if(t>0&&t<1)top=Math.min(top,y+(b-y)*t-4*lift*t*(1-t));
      }
    }
    from=next;
  }
  function point(index,position){
    if(!Number.isFinite(position))throw RangeError("Position auf dem Weg prüfen");
    const u=clamp(position,0,length),k=Math.min(length-1,Math.floor(u)),t=u-k;
    const [x,y]=legs[k].point(index,t);
    return [x,y-4*lift*t*(1-t)];
  }
  // gap is empty space between discs, or between a disc and the frame.
  // swell is the largest scale applied by the painter during a lift.
  function radius(max,{gap=0,swell=1,frame}={}){
    if(![max,gap,swell].every(Number.isFinite)||max<0||gap<0||swell<1)
      throw RangeError("Größe und Spielraum prüfen");
    let r=(distance-gap)/2;
    if(frame!==undefined){
      if(!Array.isArray(frame)||frame.length!==4||!Array.from(frame).every(Number.isFinite)||
        !(frame[0]<frame[2]&&frame[1]<frame[3]))throw RangeError("Bildrand prüfen");
      r=Math.min(r,left-frame[0]-gap,top-frame[1]-gap,frame[2]-right-gap,frame[3]-bottom-gap);
    }
    return Math.max(0,Math.min(max,r/swell));
  }
  return {length,count,point,radius,distance,pair,at,bounds:{left,top,right,bottom}};
}

// Best of several randomly scattered candidates. Choosing successive
// points preserves the prefix when the class adds one more object.
export function scatter(n,[cx,cy,rx,ry],{seed=314,trials=76}={}){
  if(!Number.isSafeInteger(n)||n<1||![cx,cy,rx,ry].every(Number.isFinite)||
    rx<=0||ry<=0||!Number.isSafeInteger(trials)||trials<1||!Number.isSafeInteger(seed))
    throw RangeError("Verteilung und Anzahl prüfen");
  const rng=random(seed),points=[];
  for(let i=0;i<n;i++){
    let best=-1,chosen;
    for(let j=0;j<trials;j++){
      const a=2*Math.PI*rng(),r=Math.sqrt(rng());
      const x=cx+rx*r*Math.cos(a),y=cy+ry*r*Math.sin(a);
      let nearest=Infinity;
      for(const [u,v] of points){
        nearest=Math.min(nearest,(x-u)**2+(y-v)**2);
        if(nearest<=best)break;
      }
      if(nearest>best){best=nearest;chosen=[x,y];}
    }
    points.push(chosen);
  }
  return points;
}
