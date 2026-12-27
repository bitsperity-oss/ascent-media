// Four periodic samples define one function in the four-dimensional
// span below. This is a declared model, not an inference from a plot.
export function quarterWave(samples){
  if(samples.length!==4||!samples.every(Number.isFinite))throw RangeError("Vier Höhen erwartet");
  const [a,b,c,d]=samples;
  const mid=(a+b+c+d)/4,cos=(a-c)/2,sin=(b-d)/2,double=(a-b+c-d)/4;
  return {mid,cos,sin,double,period:2*Math.PI,
    value:x=>mid+cos*Math.cos(x)+sin*Math.sin(x)+double*Math.cos(2*x),
    rate:x=>-cos*Math.sin(x)+sin*Math.cos(x)-2*double*Math.sin(2*x)};
}
