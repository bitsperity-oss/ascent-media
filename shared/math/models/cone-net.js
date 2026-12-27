import { revolution } from "./revolution.js";

// Isometric opening of a cone. The material coordinates are distance
// along a generator and arc length on the outer rim. Keeping the rim
// length fixed determines the fraction of a turn as the radius grows.
export function coneNet(r,h,open){
  if(!(open>=0&&open<=1))throw RangeError("Öffnung zwischen 0 und 1 wählen");
  const body=revolution("cone",r,h);
  const {s}=body,U=2*Math.PI*r;
  const R=r+open*(s-r),H=Math.sqrt(Math.max(0,(s-R)*(s+R)));
  const alpha=U/R;
  const point=(arc,d=s)=>{
    const a=arc/R-alpha/2;
    return [d*R/s*Math.sin(a),-d*R/s*Math.cos(a),-H*d/s];
  };
  return {...body,U,R,H,alpha,point};
}
