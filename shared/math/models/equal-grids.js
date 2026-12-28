import { matchClouds } from "../core/transport.js";

// Repack the same objects into complete rectangular grids. Target
// identities survive every stop. The open segment between stops is
// motion, not a spurious grid with fractional numbers of columns.
export function equalGrids(count,widths,{x=380,y=200,step=36}={}){
  if(!Number.isInteger(count)||count<=0||count>120||!Array.isArray(widths)||widths.length<2||
    !Number.isFinite(step)||step<=0||widths.some(w=>!Number.isInteger(w)||w<=0||count%w))
    throw RangeError("Rechtecke mit derselben Anzahl von Plätzen angeben");
  const grids=widths.map(cols=>{
    const rows=count/cols,left=x-step*cols/2,top=y-step*rows/2;
    const points=Array.from({length:count},(_,i)=>
      [left+step*(Math.floor(i/rows)+.5),top+step*(i%rows+.5)]);
    return {cols,rows,points,left,top};
  });
  const paths=[];
  for(const [i,target] of grids.entries())if(i>0){
    const path=matchClouds(grids[i-1].points,target.points);
    target.points=path.order.map(j=>target.points[j]);
    paths.push(path);
  }
  const distance=Math.min(...paths.map(p=>p.distance));
  return {count,step,grids,distance,at(value){
    if(!(value>=0&&value<=paths.length))throw RangeError("Station außerhalb des Wegs");
    if(Number.isInteger(value))return {points:grids[value].points,grid:grids[value]};
    const i=Math.floor(value),u=value-i;
    return {points:grids[i].points.map((_,j)=>paths[i].point(j,u))};
  }};
}
