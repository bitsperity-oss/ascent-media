import { adjust } from "./adjust.js";
import { wave } from "../models/wave.js";
import { waveWindow,wavePlot } from "../view/wave.js";
import { line,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Each of the four positions is an integer tick. The author chooses the
// physical scale (radians, hours, metres …). Match the curve as a whole
// by amplitude, fundamental period, offset and the orientation of a crossing.
export function waveFit({controls,target,grid,axes,alt,paper,points,caption}){
  const read=v=>controls.map(c=>(v[c.key]??c.start??0)*(c.step??1));
  const interpret=v=>{
    const [a,b,h,d]=read(v);
    return a&&b?wave(a,b,h,d):{a,b,h,d,amplitude:0};
  };
  const names=v=>controls.map(c=>c.label+" "+(c.format??decimal)(v[c.key]??c.start??0)).join(", ");
  function paint({ctx,p,model}){
    const f=interpret(model.positions);
    waveWindow(ctx,p,grid,axes);
    if(f.amplitude)wavePlot(ctx,p,grid,f,{mid:true});
    else line(ctx,[grid.point(grid.x0,f.d),grid.point(grid.x1,f.d)],p.mark,4);
    if(points)points(ctx,p,grid,model);
    if(caption)label(ctx,caption(f),380,29,{size:29,color:p.ink,max:691});
  }
  const widget=adjust({controls,paint,paper,alt,describe:names});
  function validate(v){
    const f=interpret(v);
    if(!f.amplitude)return "Deine Kurve ist noch eine Gerade. Prüfe den äußeren und den inneren Faktor.";
    if(Math.abs(f.d-target.d)>1e-8)return "Prüfe die Mitte zwischen dem höchsten und dem tiefsten Wert. Diese Höhe bestimmt die Verschiebung nach oben oder unten.";
    if(Math.abs(f.amplitude-target.amplitude)>1e-8)return "Die Amplitude ist die halbe Spannweite. Der Betrag des äußeren Faktors bestimmt sie.";
    if(Math.abs(f.period-target.period)>1e-8)return "Zwei benachbarte Hochpunkte müssen den richtigen Abstand haben. Eine größere Kreisfrequenz macht die Periode kürzer.";
    const turns=(f.up-target.up)/target.period;
    if(Math.abs(turns-Math.round(turns))>1e-8)return "Die Form passt. Prüfe jetzt die Lage und die Richtung der ersten Querung. Bei entgegengesetztem Vorzeichen verschiebt sich die Welle um eine halbe Periode.";
  }
  return {widget,validate};
}
