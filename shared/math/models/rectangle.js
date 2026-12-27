// Distinct unit segments share vertices but never overlap.
export function border(length,width){
  if(![length,width].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=250)) throw new RangeError("Ganzzahlige Seiten in Einheitsstäben erwartet.");
  const parts=[];
  function edge(name,x,y,dx,dy,count){
    for(let i=0;i<count;i++){
      const a=[x+dx*i,y+dy*i], b=[a[0]+dx,a[1]+dy];
      parts.push({name,i,a,b});
    }
  }
  edge("oben",0,0,1,0,length);
  edge("rechts",length,0,0,1,width);
  edge("unten",length,width,-1,0,length);
  edge("links",0,width,0,-1,width);
  return parts;
}
