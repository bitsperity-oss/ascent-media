import { sector } from "./sector.js";

// The semicircle replaces a complete short side. Diameter segments
// remain in the drawing for measuring, never in the perimeter.
export function endBed(length,diameter,ends="right"){
  if(![length,diameter].every(n=>Number.isSafeInteger(n)&&n>0&&n<=50)||
    diameter%2||!["left","right","both"].includes(ends))
    throw RangeError("Länge und geraden Durchmesser in ganzen Schritten wählen");
  const radius=diameter/2,half=sector(radius,Math.PI);
  const left=ends!=="right",right=ends!=="left",k=Number(left)+Number(right);
  const width=length+k*radius,straight=2*length+(2-k)*diameter;
  const x0=left?radius:0,x1=x0+length;
  const perimeter=straight+k*half.length,area=length*diameter+k*half.area;
  // On one side of the centre lines, the two extrema of the distance
  // to the centre occur at corners. Pure tangency contributes no area.
  const cells=Array.from({length:width*diameter},(_,i)=>{
    const x=i%width,y=Math.floor(i/width);
    const cap=x<x0||x>=x1;
    const dx=Math.max(0,x0-x-1,x-x1),dy=Math.max(radius-y-1,y-radius);
    const full=!cap||((dx+1)**2+(dy+1)**2<=radius**2);
    const hit=!cap||dx**2+dy**2<radius**2;
    return {x,y,cap,full,hit};
  });
  const min=cells.filter(c=>c.full).length,max=cells.filter(c=>c.hit).length;
  return {length,diameter,ends,radius,left,right,x0,x1,width,straight,perimeter,area,cells,min,max};
}
