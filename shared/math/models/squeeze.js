// Stable quotients near zero. The sine and cosine limits belong to
// continuous extensions, never to the original quotients at zero.
export function circleSqueeze(h){
  if(!Number.isFinite(h)||!h||Math.abs(h)>=Math.PI/2)throw RangeError("0 < |h| < π/2 wählen");
  const t=Math.abs(h),s=Math.sin(t),c=Math.cos(t);
  return {inner:s/2,sector:t/2,outer:Math.tan(t)/2,
    lower:c,sinc:s/t,cosChange:-2*(Math.sin(h/2)/h)*Math.sin(h/2),
    tip:[c,s],tangent:[1,Math.tan(t)]};
}
