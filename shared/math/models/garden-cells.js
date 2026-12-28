import { equalParts } from "./equal-parts.js";

// Counting unit squares makes the change of reference explicit.
// A vertical and a horizontal cut commute, even for an empty overlap.
export function overlap(columns,rows,wide,deep){
  const first=equalParts(wide,columns),second=equalParts(deep,rows);
  if(wide>columns||deep>rows||columns*rows>400)throw RangeError("Rechteck und Gitter prüfen");
  const area=columns*rows,inside=wide*rows,shade=deep*columns,both=wide*deep;
  const cells=Array.from({length:area},(_,i)=>{
    const x=i%columns,y=Math.floor(i/columns);
    return {i,x,y,inside:x<wide,shade:y<deep,both:x<wide&&y<deep};
  });
  const result=equalParts(both,area);
  return {columns,rows,wide,deep,first,second,area,inside,shade,both,cells,result};
}
