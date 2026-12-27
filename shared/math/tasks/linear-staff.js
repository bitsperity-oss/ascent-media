import { afterAnswer } from "./after-answer.js";
import { handles } from "./handles.js";
import { Fraction } from "../core/numbers.js";
import { dot,line,label,box } from "../view/draw.js";
import { staff } from "../material/staff.js";
import { decimal } from "../view/plot.js";
import { gradient } from "../view/surface.js";

// A ruler with two independent degrees of freedom. The first handle
// chooses the physical spacing of the whole scale. The second is one
// marked level, linked only when the learner compares their readings.
export function linearStaff({height,capacity,target,parts,minStep,maxStep,startStep,startMark,
  unit="cm",amount="l",major=3,alt,paper="linen"}){
  if(![height,capacity,target,parts,minStep,maxStep,startStep,startMark,major].every(Number.isSafeInteger)||
    !(height>0&&capacity>target&&target>0&&parts>0&&minStep>0&&minStep<maxStep&&major>0&&capacity%major===0))
    throw RangeError("Ganzzahlige Teilung und gültiges Ziel wählen");
  const count=height*parts,spacing=count/capacity;
  if(!Number.isInteger(spacing)||spacing<minStep||spacing>maxStep)throw RangeError("Skala im Raster nicht darstellbar");
  const stepIndex=spacing,markIndex=target*spacing;
  const scale=288/(capacity*maxStep),Y=i=>350-i*scale;
  const format=i=>new Fraction(i,parts)+" "+unit;
  const stepName="Abstand pro "+amount,markName="Marke für "+target+" "+amount;
  const widget=afterAnswer(handles,{paper,axes:"y",alt,duration:1.75,
    controls:[{key:"step",label:stepName,start:startStep,min:minStep,max:maxStep,format},
      {key:"mark",label:markName,start:startMark,min:0,max:count,format}],
    describe:({step,mark})=>"Oberste Teilung bei "+format(step*capacity)+". Eigene Marke bei "+format(mark)+".",
    points:({step,mark})=>[
      {at:[569,Y(step*capacity)],pick:(_,y)=>({step:(350-y)/scale/capacity})},
      {at:[160,Y(mark)],pick:(_,y)=>({mark:(350-y)/scale})}],
    paint({ctx,p,m,model}){
      const {step,mark}=model.positions;
      const full=Y(step*capacity),y=Y(mark),rim=Y(count),fill=m.range(0,1.7);
      box(ctx,232,rim,230,350-rim,gradient(ctx.createLinearGradient(232,0,462,0),"#95c9c275","#e3eee96d","#b5dddba9"),3,p.ink);
      const h=mark*scale*fill;
      if(h>0)box(ctx,233,350-h,228,h,gradient(ctx.createLinearGradient(0,350-h,0,350),"#6cc6bd","#238799"),2);
      staff(ctx,{x:278,y:350,height:350-rim,w:73,ticks:Array.from({length:height+1},(_,i)=>[i*parts*scale,i%2?null:i]),size:21});
      line(ctx,[[318,rim],[456,rim]],p.ink,2.4,[7,6]);
      label(ctx,"Rand",353,rim-19,{size:23,color:p.ink});
      for(let j=0;j<=capacity;j++){
        const a=Y(step*j),big=j%major===0;
        line(ctx,[[462,a],[big?423:444,a]],p.other,big?3.5:1.9);
        if(big)label(ctx,j,489,a,{size:21,color:p.other});
      }
      line(ctx,[[520,full],[569,full]],p.other,4);
      line(ctx,[[160,y],[241,y]],p.mark,4);
      line(ctx,[[318,y],[427,y]],p.mark,3,[6,4]);
      for(const [x,v,ink] of [[160,y,p.mark],[569,full,p.other]])dot(ctx,x,v,14,p.glow,ink,3.8);
      label(ctx,target+" "+amount,128,y,{size:26,color:p.mark,align:"right"});
      label(ctx,capacity+" "+amount,600,full,{size:26,color:p.other,align:"left"});
      label(ctx,"Höhe in "+unit,203,26,{size:25,color:p.ink});
      label(ctx,"Inhalt in "+amount,515,26,{size:25,color:p.other});
    }});
  function validate({step=startStep,mark=startMark}){
    if(step!==stepIndex)return "Deine gesamte Skala reicht bis "+format(step*capacity)+". Vergleiche mit der Randhöhe.";
    if(mark!==markIndex)return "Deine Marke entspricht "+decimal(mark/step,3)+" "+amount+" bei diesem Abstand. Zähle ab null.";
  }
  return {widget,validate,stepIndex,markIndex,Y};
}
