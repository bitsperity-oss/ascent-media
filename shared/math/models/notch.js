// Counterclockwise in the drawing plane, with the missing corner at top right.
// Every representation uses the same dimensions, in model units.
export function notch(width,height,cutWidth,cutHeight){
  if(![width,height,cutWidth,cutHeight].every(v=>Number.isFinite(v)&&v>0)||
    cutWidth>=width||cutHeight>=height)throw RangeError("Maße des Ausschnitts prüfen");
  const x=width-cutWidth,y=height-cutHeight;
  const a=[0,0],b=[width,0],c=[width,y],d=[x,y],e=[x,height],f=[0,height];
  return {x,y,boundary:[a,b,c,d,e,f],outside:[d,c,[width,height],e],
    rows:[[a,b,c,[0,y]],[[0,y],d,e,f]],
    columns:[[a,[x,0],e,f],[[x,0],b,c,d]],
    triangles:[[d,e,f],[d,f,a],[d,a,b],[d,b,c]],
    area:width*height-cutWidth*cutHeight};
}
