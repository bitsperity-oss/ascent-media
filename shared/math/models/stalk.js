// Inextensible links along the midline. Wind changes the tangent,
// never the measured length. The final section carries the seed head.
export function stalk(x,y,length,lean,bend,links=12){
  if(![x,y,length,lean,bend].every(Number.isFinite)||length<=0||
    !Number.isSafeInteger(links)||links<2||links>128)throw RangeError("Halmlänge und Glieder prüfen");
  const points=[[x,y]],tangent=[];
  for(let i=0;i<links;i++){
    const u=(i+.5)/links,t=lean+bend*u*(2-u);
    x+=Math.sin(t)*length/links;y-=Math.cos(t)*length/links;
    tangent.push(t);points.push([x,y]);
  }
  return {points,tangent,tip:points.at(-1),angle:tangent.at(-1)};
}
