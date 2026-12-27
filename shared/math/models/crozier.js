// A chain of equal arc-length elements, from the rhizome to the tip.
// Growth unfolds the curved upper part in order along the stem. The
// signed curvature increases toward its tip, producing a tight spiral.
export function crozier(length,lean,bend,unfurled,segments=96){
  if(![length,lean,bend,unfurled].every(Number.isFinite)||length<=0||
     unfurled<0||unfurled>1||!Number.isSafeInteger(segments)||segments<8||segments>1024)
    throw RangeError("Länge und Krümmung prüfen");
  const points=[[0,0]],joints=[],ds=length/segments;
  const side=bend===0?1:Math.sign(bend);
  for(let i=0;i<segments;i++){
    const u=(i+.5)/segments,roll=Math.max(0,u-unfurled);
    const angle=-Math.PI*.5+lean+bend*(u-.21)+side*(7*roll+7*roll**2);
    const [x,y]=points.at(-1);
    joints.push({x,y,angle,u});
    points.push([x+ds*Math.cos(angle),y+ds*Math.sin(angle)]);
  }
  return {points,joints};
}
