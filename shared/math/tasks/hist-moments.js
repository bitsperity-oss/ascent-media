import { handles } from "./handles.js";
import { histScale,histogram } from "../view/histogram.js";
import { spread } from "../view/spread.js";
import { unitBins } from "../models/histogram.js";
import { decimal } from "../view/plot.js";
import { label } from "../view/draw.js";

// A mode cursor follows an integer bin. A second control proposes a
// variance, displayed as a symmetric standard-deviation interval.
export function histMoments(law,{last=law.n,paper="tide",max=.3,parts=10,upper=6,alt}){
  const grid=histScale(law.n,{last,max,view:[75,121,621,214]});
  const bars=unitBins(law.groups.map(g=>g.mass)),mean=law.mean.number();
  const expected=law.variance.mul(parts);
  if(law.modes.length!==1||expected.d!==1n||expected.number()>upper*parts||bars.some(b=>b.height>max))
    throw RangeError("Eindeutigen Modus und erreichbare Skala wählen");
  const widget=handles({paper,alt,axes:"x",
    controls:[{key:"mode",label:"Modus",min:0,max:law.n,start:0},
      {key:"variance",label:"Varianz",min:0,max:upper*parts,start:0,format:n=>decimal(n/parts)}],
    points:({mode})=>[{at:[grid.x(mode),210],pick:x=>({mode:grid.model(x,0)[0]})}],
    describe:({mode,variance})=>"Markierter Wert "+mode+" mit Wahrscheinlichkeit ungefähr "+decimal(bars[mode].mass,4)+
      ". Varianz "+decimal(variance/parts)+", halbe Bandbreite ungefähr "+decimal(Math.sqrt(variance/parts),3)+".",
    paint({ctx,p,model}){
      const {mode,variance}=model.positions;
      histogram(ctx,p,grid,bars,{size:23,dx:last>14?2:1,focus:b=>b.i===mode,active:b=>b.i===mode});
      spread(ctx,p,grid,mean,Math.sqrt(variance/parts));
      label(ctx,"k = "+mode+"    P ≈ "+decimal(bars[mode].mass,4),grid.x(last),99,{size:23,align:"right",color:p.ink});
    }});
  return {widget,validate:({mode=0,variance=0})=>{
    if(mode!==law.modes[0])return "Markiere die höchste Säule. Vergleiche ihre Höhe mit beiden Nachbarn.";
    if(!expected.equals(variance))return "Nutze n·p·(1 − p) für die Varianz. Erst für die Länge vom Mittelwert bis zum Rand des Bandes ziehst du die Wurzel.";
  }};
}
