import { toss } from "../core/motion.js";
import { bean } from "../material/bean.js";
import { box,label } from "../view/draw.js";
import { unfold } from "./unfold.js";

export function compensate(a,b,move){
  if(![a,b,move].every(Number.isSafeInteger)||move<1||move>6||move>b)throw RangeError("Verschieben prüfen");
  const sum=a+b;
  return unfold({alt:"Zwei Vorräte mit "+a+" und "+b+" Bohnen.",
    explain:move+" Bohnen wechseln nach links. Nun sind es "+(a+move)+" und "+(b-move)+". Die Summe bleibt "+sum+".",
    start:a+" + "+b,finish:(a+move)+" + "+(b-move)+" = "+sum,
    draw({ctx,p,progress}){
      const steps=Array.from({length:move},(_,i)=>Math.min(1,Math.max(0,progress*1.45-.45*i/Math.max(1,move-1))));
      for(const [x,n] of [[189,a+steps.filter(s=>s===1).length],[571,b-steps.filter(s=>s>0).length]]){
        box(ctx,x-150,84,300,146,"#efcc90",16,"#956934");
        box(ctx,x-139,96,278,123,"#fff2d6",12,"#996a3b");
        label(ctx,n,x,179,{size:59,color:p.ink,weight:580});
      }
      for(const [i,t] of steps.entries()){
        const dx=(i-(move-1)*.5)*39;
        bean(ctx,...toss([571+dx,121],[189+dx,121],86,t),19,{id:i});
      }
    }});
}
