import { revolution } from "./revolution.js";

// Compare a narrow stack with a wider, thinner disc. Increasing
// the radius k-fold produces exactly k² sectors of one layer's
// volume. The pieces generally have different shapes.
export function cylinderParts({radius,height,widen=2,layers=2}){
  if(![radius,height].every(x=>Number.isFinite(x)&&x>0)||
    !Number.isInteger(widen)||widen<2||widen>4||!Number.isInteger(layers)||layers<1||layers>8)
    throw RangeError("Radius, Höhe und ganzzahlige Teilungen prüfen");
  const thickness=height/layers,wide=radius*widen;
  const layer=revolution("cylinder",radius,thickness),disc=revolution("cylinder",wide,thickness);
  const stack=revolution("cylinder",radius,height);
  const count=widen**2,sweep=2*Math.PI/count;
  const lift=.96*radius,out=.47*radius/Math.sin(sweep/2);
  const low=.19,high=Math.atan2(thickness,.72*radius);
  const extents=[Math.hypot(2*radius,height+(layers-1)*lift),Math.hypot(2*(wide+out),thickness)];
  function at(t){
    if(!(Number.isFinite(t)&&t>=0&&t<=1))throw RangeError("Anteil außerhalb des Schnitts");
    const a=Array.from({length:layers},(_,i)=>({
      solid:layer,sweep:2*Math.PI,start:0,
      origin:[0,0,(i-(layers-1)/2)*(thickness+t*lift)-thickness/2]
    }));
    const b=Array.from({length:count},(_,i)=>{
      const start=i*sweep,mid=start+sweep/2;
      return {solid:disc,start,sweep,origin:[t*out*Math.cos(mid),t*out*Math.sin(mid),-thickness/2]};
    });
    return [{pitch:.39+(low-.39)*t,parts:a},{pitch:.39+(high-.39)*t,parts:b}];
  }
  return {at,extents,stack,disc,layer,count,layers};
}
