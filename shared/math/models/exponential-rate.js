// Translation by x scales both the function and the rise over h.
// expm1 preserves a short rise when adding it to the height would
// already round to the starting height. Zero is still a hole in D.
export function exponentialRate(b){
  if(!(b>0&&Number.isFinite(b)))throw RangeError("Positive Basis erwartet");
  const c=Math.log(b);
  function checked(x){
    if(!Number.isFinite(x))throw RangeError("Endliche Zahl erwartet");
    return x;
  }
  const value=x=>{
    const v=Math.exp(checked(x)*c);
    if(!(v>0&&Number.isFinite(v)))throw RangeError("Höhe außerhalb des Zahlenbereichs");
    return v;
  };
  const slope=x=>checked(value(x)*c);
  function chord(x,h){
    const u=value(x);
    if(checked(h)===0)return undefined;
    const rise=checked(u*Math.expm1(h*c));
    return {a:x,u,b:checked(x+h),v:value(x+h),dx:h,dy:rise,slope:checked(rise/h)};
  }
  function inverseSlope(y){
    if(!c||!(checked(y)>0))throw RangeError("Positive Höhe und Basis ungleich 1 erwartet");
    return checked(1/y/c);
  }
  return {b,c,value,slope,chord,inverseSlope};
}

// For 1/(n+1) <= h <= 1/n the bounds for e enclose
// (e^h-1)/h, on the whole interval including n's endpoints.
export function smallStepBounds(n){
  if(!(Number.isSafeInteger(n)&&n>=2&&n<Number.MAX_SAFE_INTEGER))
    throw RangeError("Eine ganze Zahl ab zwei erwartet");
  return {left:1/(n+1),right:1/n,lower:n/(n+1),upper:(n+1)/(n-1)};
}
