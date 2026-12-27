const tau=2*Math.PI;
const kinds=["cylinder","cone","sphere","hemisphere"];
// Geometry in world units. The lower bounding plane is z = 0.
// The equator is at z = r for a sphere, z = 0 for an upper hemisphere.
export function revolution(kind,r,h){
  const round=kind==="sphere"||kind==="hemisphere";
  if(round)h=kind==="sphere"?2*r:r;
  if(!kinds.includes(kind)||![r,h].every(n=>Number.isFinite(n)&&n>0))throw RangeError("Drehkörper, Höhe und Radius prüfen");
  const middle=kind==="sphere"?r:0;
  const s=Math.hypot(r,h),G=Math.PI*r*r;
  const M=round?(middle?4:2)*G:kind==="cone"?Math.PI*r*s:tau*r*h;
  const V=round?(middle?4:2)*G*r/3:G*h/(kind==="cone"?3:1);
  const O=M+(middle?0:kind==="cylinder"?2*G:G);
  function radius(z){
    if(!(z>=0&&z<=h))throw RangeError("Der Schnitt muss im Körper liegen");
    if(round)return Math.sqrt(Math.max(0,(r-(z-middle))*(r+(z-middle))));
    return kind==="cone"?r*(1-z/h):r;
  }
  function section(z){
    const R=radius(z);
    return {z,r:R,area:Math.PI*R*R,perimeter:tau*R};
  }
  function point(z,angle){
    const R=radius(z);
    return [R*Math.cos(angle),R*Math.sin(angle),z];
  }
  function normal(z,angle){
    const [u,v]=round?[radius(z)/r,(z-middle)/r]:kind==="cone"?[h/s,r/s]:[1,0];
    return [u*Math.cos(angle),u*Math.sin(angle),v];
  }
  function level(t){
    if(!(t>=0&&t<=1))throw RangeError("Anteil außerhalb des Profils");
    if(!round||t===0||t===1)return t*h;
    return middle?r*(1-Math.cos(t*Math.PI)):r*Math.sin(t*Math.PI/2);
  }
  return {kind,r,h,V,O,M,s:kind==="cone"?s:null,section,radius,point,normal,level};
}
