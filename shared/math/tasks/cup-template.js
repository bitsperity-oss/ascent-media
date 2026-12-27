import { handles } from "./handles.js";
import { powerCup,midPower } from "../models/power-cup.js";
import { turningBench } from "../scenes/turning-bench.js";
import { decimal } from "../view/plot.js";
import { clamp } from "../core/numbers.js";
import { label } from "../view/draw.js";

// A four-centimetre template. Rim radii in eighths of a centimetre,
// exponents and the measurement height in quarters. Pointer and keyboard
// set the same three integers. Never show area or capacity before submission.
export function cupTemplate({initial=[12,4,5]}={}){
  const [radius,power,level]=initial;
  const bench=turningBench();
  const read=({r=radius,p=power,i=level})=>({cup:powerCup(4,r/8,p/4),z:i/4});
  const cm=n=>decimal(n)+" cm";
  const widget=handles({paper:"dusk",
    controls:[
      {label:"Rand R",key:"r",min:8,max:18,start:radius,format:r=>cm(r/8)},
      {label:"Potenz p",key:"p",min:1,max:6,start:power,format:p=>decimal(p/4)},
      {label:"Schnitt x",key:"i",min:0,max:16,start:level,format:i=>cm(i/4)}],
    points(values){
      const {cup,z}=read(values);
      return [{at:bench.edge(cup,4),pick:u=>({r:8*bench.radius(u)})},
        {at:bench.edge(cup,2),pick:u=>({p:4*midPower(cup.r,clamp(bench.radius(u),.25*cup.r,.94*cup.r))})},
        {at:bench.probe(z),pick:(_,v)=>({i:4*bench.axial(v)})}];
    },
    alt:"Schnitt einer vier Zentimeter hohen Schale. Der obere Griff bestimmt R, der mittlere p. Der linke Griff markiert die Höhe x.",
    describe(v){
      const {cup,z}=read(v);
      return "R = "+cm(cup.r)+", p = "+decimal(cup.p)+". Gezeigt ist der Schnitt bei "+cm(z)+".";
    },
    paint({ctx,model}){
      const {cup,z}=read(model.positions);
      bench.draw(ctx,cup,{z,edit:true,read:false});
      label(ctx,"R = "+cm(cup.r),587,322,{color:"#ffdb8d",size:26});
      label(ctx,"p = "+decimal(cup.p),587,360,{color:"#ffdb8d",size:26});
    }
  });
  return {widget,read};
}
