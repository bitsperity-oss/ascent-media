// Parts are widths and heights, in reading order. One set of records
// drives both the pieces of the planting bed and each written subtotal.
export function fieldProduct(widths,heights){
  const starts=parts=>{
    if(!Array.isArray(parts)||!parts.length||parts.some(n=>!Number.isSafeInteger(n)||n<=0))
      throw RangeError("Jeder Streifen braucht eine positive ganze Länge.");
    const a=[0];
    for(const n of parts)a.push(a.at(-1)+n);
    return a;
  };
  const xs=starts(widths),ys=starts(heights);
  const width=xs.at(-1),height=ys.at(-1),total=width*height;
  if(!Number.isSafeInteger(total))throw RangeError("Feld zu groß");
  const parts=[];
  const rows=heights.map((h,j)=>{
    let sum=0;
    for(const [i,w] of widths.entries()){
      parts.push({x:xs[i],y:ys[j],w,h,i,j,n:w*h});
      sum+=w*h;
    }
    return sum;
  });
  return {parts,rows,width,height,total};
}
