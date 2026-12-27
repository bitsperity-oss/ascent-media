// Integrate x^(-p) from 1 to an arbitrary finite cutoff. The limit
// and tail never come from subtracting two nearly equal partial sums.
export function powerTail(p){
  if(!Number.isFinite(p))throw RangeError("Reeller Exponent erforderlich");
  const e=1-p;
  const finite=e<0,limit=finite?-1/e:Infinity;
  function cut(R){
    if(!(Number.isFinite(R)&&R>=1))throw RangeError("Endliche Grenze ab 1 wählen");
    const L=Math.log(R);
    return {R,area:e===0?L:Math.expm1(e*L)/e,rest:finite?limit*Math.exp(e*L):Infinity};
  }
  return {p,finite,limit,cut};
}

// Model z=0 corresponds to mathematical x=1. The first fixed slice
// therefore has radius 1. Sampling is uniform in log(x) for long horns.
export function powerHorn(R,a=1){
  if(!Number.isFinite(R)||R<=1||!Number.isFinite(a))throw RangeError("Profil und Abschnitt prüfen");
  const h=R-1,L=Math.log(R),area=powerTail(a),squares=powerTail(2*a);
  const radius=z=>{
    if(!(z>=0&&z<=h))throw RangeError("Schnitt außerhalb des Trichters");
    return (1+z)**(-a);
  };
  const polar=(r,t,z)=>[r*Math.cos(t),r*Math.sin(t),z];
  const point=(z,t)=>polar(radius(z),t,z);
  const normal=(z,t)=>{
    const u=a*radius(z)/(1+z),w=Math.hypot(1,u);
    return polar(1/w,t,u/w);
  };
  function level(t){
    if(!(t>=0&&t<=1))throw RangeError("Profilanteil prüfen");
    return t===1?h:Math.min(h,Math.expm1(t*L));
  }
  const section=z=>{
    const r=radius(z),x=1+z;
    return {x,z,r,area:Math.PI*r*r,V:Math.PI*squares.cut(x).area};
  };
  return {a,h,R,radius,point,normal,level,section,V:section(h).V,flat:area.cut(R).area,
    limit:Math.PI*squares.limit,rest:Math.PI*squares.cut(R).rest};
}
