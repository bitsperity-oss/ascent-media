import { normal } from "../models/normal.js";
import { changeOfScale } from "../models/change-of-scale.js";
import { plane } from "../models/plane.js";
import { densityFrame } from "../view/density-chart.js";
import { bell } from "../view/bell.js";
import { unfold } from "./unfold.js";

// Use the same horizontal and vertical margins in standard units.
// A wider interval goes with a smaller density. Never normalise the
// axes independently to the maximum of a highlighted subinterval.
export function standardPair(mean,sd,[lo,hi],{unit,marks=[-3,-2,-1,0,1,2,3],paper,alt,explain,start,finish}){
  const pair=changeOfScale(normal(mean,sd));
  const span=pair.interval(lo,hi),z=pair.Y;
  if(!marks.every((x,i)=>Number.isFinite(x)&&(!i||x>marks[i-1]))||!unit||
    marks.length<2||!(span.lo>=marks[0]&&span.hi<=marks.at(-1)&&lo<hi))
    throw RangeError("Zwei passende Grenzen, geordnete Marken und eine Einheit angeben");
  const limits=[marks[0],marks.at(-1)];
  const upper=plane(limits.map(pair.back),[0,.45/sd],[137,44,545,126]);
  const lower=plane(limits,[0,.45],[137,274,545,126]);
  return unfold({paper,body:466,foot:121,develop:4.54,alt,explain,start,finish,
    draw({ctx,p,m,model}){
      const step=model.show?m.range(.7,4.35):0;
      densityFrame(ctx,p,upper,{unit,dy:.2/sd,marks:marks.map(pair.back),size:23});
      bell(ctx,p,upper,pair.X,{lo,hi,center:1,hatch:true});
      densityFrame(ctx,p,lower,{marks,dy:.2,size:23,title:"Standardisierte Dichte",symbol:"z"});
      const range=step?{lo:span.lo,hi:span.lo+step*(span.hi-span.lo)}:{};
      bell(ctx,p,lower,z,{...range,center:1,hatch:true});
    }});
}
