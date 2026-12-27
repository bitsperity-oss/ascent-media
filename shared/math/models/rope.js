// Quasi-static lift of a uniform inextensible line. For a half of
// length L over horizontal distance x, the catenary parameter a satisfies
// 2a sinh(x / (2a)) = sqrt(L² − rise²). Sample it by arc length so a
// painted fibre keeps its place while the slack gathers and disappears.
function scale(span,horizontalLength){
  let lo=0,hi=1;
  const ratio=horizontalLength/span;
  while(Math.sinh(hi)/hi<ratio)hi*=2;
  for(let i=0;i<58;i++){
    const u=(lo+hi)/2;
    if(Math.sinh(u)/u<ratio)lo=u;else hi=u;
  }
  return span/(lo+hi);
}
export function rope(span,length){
  if(!(Number.isFinite(span)&&Number.isFinite(length)&&span>0&&length>=span&&length<=10*span))
    throw new RangeError("Abstand und Seillänge prüfen");
  const x=span/2,s=length/2;
  const lift=Math.sqrt((s-x)*(s+x));
  const a=length===span?Infinity:scale(span,length);
  const rest=length===span?0:-2*a*Math.sinh(x/(2*a))**2;
  function pose(rise){
    if(!(rise>=rest&&rise<=lift))throw RangeError("Seil reicht nicht bis zur Marke");
    const path=Math.sqrt((s-rise)*(s+rise));
    const taut=path-x<=x*1e-12;
    const k=taut?1:scale(x,path);
    const start=Math.atanh(rise/s)-x/(2*k);
    function at(u){
      if(!(u>=0&&u<=1))throw RangeError("Position am Seil prüfen");
      const f=2*Math.min(u,1-u),sign=u>.5?-1:1;
      if(taut)return [sign*x*(f-1),rise*f];
      const b=Math.asinh(Math.sinh(start)+f*s/k);
      const h=2*k*Math.sinh((b+start)/2)*Math.sinh((b-start)/2);
      return [sign*(k*(b-start)-x),h];
    }
    return {rise,taut,at};
  }
  return {span,length,x,s,lift,rest,pose};
}
