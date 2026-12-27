import { handles } from "./handles.js";
import { complex } from "../models/complex.js";
import { complexPlane } from "../view/complex-plane.js";
import { decimal } from "../view/plot.js";

// A pair of exact coordinates on a square lattice, accessible as a
// draggable arrow tip or two keyboard controls. A bound equal to zero
// must remain selectable even when that slider has not moved.
export function complexPoint(expected,{start=complex(0),span=3,parts=1,alt,
  name="P",paper="linen",before,after,wrong,axes={}}={}){
  const bound=span*parts;
  const g=complexPlane({span,parts,rx:span+1,ry:span+.5,unit:164/(span+.5)});
  const point=({re=controls[0].start,im=controls[1].start})=>complex(re,im).div(parts);
  const keys=["re","im"];
  const index=z=>keys.map(key=>{
    const v=z[key].mul(parts);
    if(v.d!==1n||Math.abs(Number(v.n))>bound)throw RangeError("Zahl außerhalb des Gitters");
    return Number(v.n);
  });
  const a=index(start);
  index(expected);
  const controls=keys.map((key,j)=>({key,start:a[j],min:-bound,max:bound,
    label:j?"Imaginärteil":"Realteil",format:n=>decimal(n/parts)}));
  const widget=handles({paper,controls,alt,
    points:v=>[{at:g.at(point(v)),pick:(x,y)=>{
      const [u,w]=g.snap(x,y);
      return {re:Math.round(u*parts),im:Math.round(w*parts)};
    }}],
    describe:v=>name+" bei ("+point(v).point.map(x=>decimal(x)).join(" | ")+").",
    paint(frame){
      const {ctx,p,model}=frame;
      const z=point(model.positions);
      g.axes(ctx,p,axes);
      before?.(frame,g,z);
      g.drop(ctx,p,z,{ink:p.mark});
      g.vector(ctx,p,z);
      g.mark(ctx,p,z,{name,ring:true,offset:[z.re.n<0n?-22:22,z.im.n>0n?-20:22]});
      after?.(frame,g,z);
    }});
  return {widget,validate(values){
    const z=point(values);
    if(z.equals(expected))return null;
    return wrong?.(z)??(z.re.equals(expected.re)?"Prüfe die Höhe auf der imaginären Achse.":"Prüfe die waagrechte Lage.");
  }};
}
