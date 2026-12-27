import { handles } from "./handles.js";
import { histScale,histogram } from "../view/histogram.js";
import { unitBins } from "../models/histogram.js";

export function histogramEditor({n,parts,alt,initial=Array(n+1).fill(0),paper="linen",after}){
  const g=histScale(n,{max:1,view:[92,68,617,265]});
  const name=k=>"X = "+k;
  const keys=Array.from({length:n+1},(_,i)=>"k"+i);
  const fraction=n=>n+"/"+parts;
  const read=v=>keys.map((key,i)=>v[key]??initial[i]);
  const widget=handles({paper,alt,axes:"y",
    controls:keys.map((key,i)=>({key,label:name(i),min:0,max:parts,start:initial[i],format:fraction})),
    describe:v=>read(v).map((count,i)=>name(i)+" hat Höhe "+fraction(count)).join(". "),
    points:()=>keys.map((key,i)=>({at:[g.x(i),186],pick:(_,y)=>({[key]:g.model(0,y)[1]*parts})})),
    paint(frame){
      const {ctx,p,model}=frame;
      const counts=read(model.positions);
      histogram(ctx,p,g,unitBins(counts.map(x=>x/parts)),{step:1/parts,handle:true,
        yLabel:x=>fraction(Math.round(x*parts))});
      after?.(frame,counts,g);
    }});
  return {widget,read};
}
