import { quadratic } from "./quadratic.js";

// One long straight boundary is free. The other three edges use up the
// stock exactly. Keep both limiting shapes in the closed interval.
export function fencedBed(length,{along=Infinity,across=Infinity}={}){
  if(!(length>0&&Number.isFinite(length)&&along>=0&&across>=0))throw RangeError("Längen prüfen");
  const min=Math.max(0,(length-along)/2),max=Math.min(length/2,across);
  if(min>max)throw RangeError("Für diesen Zaun gibt es hier keinen Platz");
  const area=quadratic(-2,length,0);
  function at(depth){
    if(!(depth>=min&&depth<=max))throw RangeError("Tiefe prüfen");
    const width=length-2*depth;
    return {depth,width,area:depth*width,slope:length-4*depth};
  }
  const best=at(Math.max(min,Math.min(area.h,max)));
  return {length,min,max,area,at,best};
}
