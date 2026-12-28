import { spaceFrame } from "./space-frame.js";

// The x-y shadow is the hinge of two right triangles. Keep it
// parallel to the screen throughout the orbit, without deforming
// either triangle. Its screen length sets the scale of that frame.
export function hingeFrame(vector,view=[80,55,600,276]){
  if(!Array.isArray(vector)||vector.length!==3||!Array.from(vector).every(v=>Number.isFinite(v)&&v!==0)||
    !Array.isArray(view)||view.length!==4||!Array.from(view).every(Number.isFinite)||view[2]<=0||view[3]<=0)
    throw RangeError("Drei von null verschiedene Komponenten und eine positive Bildfläche angeben");
  const [x,y,z]=vector,[l,t,w,h]=view;
  const shadow=Math.hypot(x,y),length=Math.hypot(shadow,z);
  const yaw=Math.atan2(y,x);
  const direction=Math.sign(x)*Math.sign(y)*Math.sign(z);
  const points=[[0,0,0],[x,0,0],[x,y,0],[x,y,z]];
  function at(progress){
    if(!Number.isFinite(progress)||progress<0||progress>1)throw RangeError("Kamerastand prüfen");
    const pitch=(1-progress)*direction*Math.PI/2;
    const floor=x/shadow*y*Math.sin(pitch),rise=z*Math.cos(pitch);
    // A smooth inscribed fit avoids a kink where the limiting dimension
    // switches. Taking ratios first keeps large drawing units usable.
    const a=shadow/w,b=(Math.abs(floor)+Math.abs(rise))/h,extent=Math.max(a,b);
    const unit=1/extent/((a/extent)**8+(b/extent)**8)**.125;
    const center=[l+(w-shadow*unit)/2,t+(h+(rise-floor)*unit)/2];
    return spaceFrame({target:points[0],center,unit,yaw,pitch});
  }
  return {points,shadow,length,at};
}
