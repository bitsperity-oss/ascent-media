import { revolution } from "./revolution.js";
export function hemisphereComparison(r){
  const half=revolution("hemisphere",r),cylinder=revolution("cylinder",r,r),cone=revolution("cone",r,r);
  function slice(z){
    const sphere=half.section(z);
    const inner=cone.radius(r-z);
    const ringArea=Math.PI*(r-inner)*(r+inner);
    return {z,sphere,inner,ringArea};
  }
  return {r,half,cylinder,cone,slice};
}
