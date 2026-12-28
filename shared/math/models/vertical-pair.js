// Two objects above one another. The gap may contain water. The
// joining thread is assumed to have negligible volume.
export function verticalPair(lower,upper,gap=0){
  if(!(Number.isFinite(gap)&&gap>=0))throw RangeError("Die Körper dürfen sich nicht überschneiden.");
  const start=lower.height+gap,height=start+upper.height;
  const volume=lower.volume+upper.volume;
  const below=y=>lower.below(y)+upper.below(y-start);
  function section(y){
    if(!Number.isFinite(y)||y<0||y>height)throw RangeError("Höhe außerhalb der beiden Körper.");
    if(y<=lower.height)return lower.section(y);
    if(y<start)return {area:0,rx:0,rz:0,offset:0,below:lower.volume};
    const slice=upper.section(Math.min(y-start,upper.height));
    return {...slice,below:lower.volume+slice.below};
  }
  return {start,height,width:Math.max(lower.width,upper.width),depth:Math.max(lower.depth,upper.depth),volume,section,below};
}
