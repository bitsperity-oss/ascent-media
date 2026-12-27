import { adjust } from "./adjust.js";
import { columnSheet,columnPath } from "../view/column-path.js";
import { arrayMath,col } from "../view/array-math.js";
import { entry } from "../view/matrix-product.js";
import { label,dot,line } from "../view/draw.js";
import { decimal } from "../view/plot.js";
import { rational } from "../models/triple.js";

// Fit all four extremes of the weight rectangle, not just the solution.
// A pair of slider indices counts multiples of the actual basis vectors.
export function basisSteps(T,target,{min=-3,max=3,parts=1,start=[1,-1],names=["u","v"],paper="dusk"}={}){
  const grid=T.frame(),solution=T.coordinates(target);
  if(![min,max,parts].every(Number.isSafeInteger)||min>=max||min>0||max<0||parts<1||parts>32||
    Math.max(-min,max)>32||solution.some(q=>q.mul(parts).d!==1n||q.n<BigInt(min)*q.d||q.n>BigInt(max)*q.d))
    throw RangeError("Ziel muss in ganzen Regelschritten erreichbar sein");
  const controls=["a","b"].map((key,j)=>({key,label:"Faktor "+key,min:min*parts,max:max*parts,
    start:start[j]*parts,format:k=>decimal(k/parts)}));
  const read=v=>controls.map(c=>rational(v[c.key]??c.start).div(parts));
  const last=v=>T.apply(read(v));
  const goal=target.map(rational);
  const corners=[min,max].flatMap(a=>[min,max].map(b=>grid.apply([a,b])));
  const dx=Math.max(1,...corners.map(([x])=>Math.abs(x))),dy=Math.max(1,...corners.map(([,y])=>Math.abs(y)));
  const g=columnSheet({unit:Math.min(177/dx,153/dy),rx:dx,ry:dy,center:[217,201]});
  const aim=g.at(goal.map(x=>x.number()));
  const widget=adjust({controls,paper,
    alt:"Die Spalten sind "+names.join(" und ")+". Gesucht ist ein Weg zum Ziel ("+goal.join(" | ")+").",
    describe:v=>"Aktueller Endpunkt ("+last(v).join(" | ")+").",
    paint({ctx,p,model}){
      const weights=read(model.positions);
      g.axes(ctx,p);
      columnPath(ctx,p,g,grid,weights.map(q=>q.number()),{n:Math.max(-min,max),dashes:false});
      dot(ctx,...aim,15,null,p.mark,3);
      dot(ctx,...aim,20,null,p.ink,1.3);
      const x=590;
      label(ctx,"a · "+names[0]+" + b · "+names[1],x,53,{color:p.ink,size:33,face:"Fraunces"});
      arrayMath(ctx,p,["Jetzt",col(last(model.positions).map(q=>entry(q)),{ink:p.ink})],x,149,{size:35,width:281,height:101});
      line(ctx,[[459,220],[720,220]],p.grid,2);
      arrayMath(ctx,p,["Ziel",col(goal.map(q=>entry(q)),{ink:p.mark})],x,294,{size:35,width:281,height:108,ink:p.mark});
    }});
  return {widget,validate(v){
    const q=last(v);
    const j=q.findIndex((a,k)=>!a.equals(goal[k]));
    if(j<0)return null;
    return "Dein Weg endet bei ("+q.join(" | ")+"). "+(j?"Die erste Koordinate stimmt. Wie wirkt der zweite Pfeil auf die Höhe?":"Vergleiche zuerst die waagrechten Beiträge der beiden Pfeile.");
  }};
}
