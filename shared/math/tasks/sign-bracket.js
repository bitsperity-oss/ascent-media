import { handles } from "./handles.js";
import { number } from "./answer.js";
import { Fraction as Q } from "../core/numbers.js";
import { polynomial } from "../core/expression.js";
import { box,line,dot,label } from "../view/draw.js";
import { coordinateWindow } from "../view/system.js";
import { curve,decimal } from "../view/plot.js";

// The learner supplies two abscissae AND their images. Moving a marker
// changes the required answer. Only opposite signs and the requested
// spacing are checked here, never continuity or uniqueness of a root.
export function signBracket({f,g,min=0,max=10,denominator=10,axes={},name="f",paper="tide"}){
  const read=(k)=>new Q(k,denominator);
  const x=k=>read(k).number();
  const specs=[["a","Linke Grenze",min],["b","Rechte Grenze",max]];
  const controls=specs.map(([key,label,start])=>({key,label,min,max,start,format:k=>decimal(x(k),8)}));
  const xy=k=>g.point(x(k),f.exact(read(k)).number());
  const widget=handles({paper,controls,axes:"x",
    alt:"Zwei senkrechte Grenzen schneiden den Graphen von "+name+".",
    describe:({a,b})=>"Links bei "+decimal(x(a),8)+", rechts bei "+decimal(x(b),8)+".",
    points:v=>specs.map(([key])=>({at:xy(v[key]),pick:px=>({[key]:g.model(px,0)[0]*denominator})})),
    paint({ctx,p,model}){
      const {a,b}=model.positions;
      if(a<b)box(ctx,g.x(x(a)),g.y(g.y1),g.x(x(b))-g.x(x(a)),g.sy*(g.y1-g.y0),p.other+"29");
      coordinateWindow(ctx,p,g,axes);curve(ctx,g,f.value,p.ink,{width:4.7});
      for(const [k,c] of [[a,p.other],[b,p.mark]]){
        const u=x(k),[px,py]=xy(k);
        line(ctx,[g.point(u,g.y0),g.point(u,g.y1)],c,3.2,[8,5]);
        dot(ctx,px,py,9,p.paper,c,4);
      }
      label(ctx,"a = "+decimal(x(a),8)+"       b = "+decimal(x(b),8),380,369,{color:p.ink,size:28});
    }});
  const fields=specs.map(([key,,start])=>number(key+"Value",name+"("+key+")",null,{check(text,v){
    return polynomial(text)[0].equals(f.exact(read(v[key]??start)))||
      "Setze die aktuell gewählte Grenze "+key+" = "+decimal(x(v[key]??start),8)+" ein. Achte auf das Vorzeichen.";
  }}));
  return {widget,fields,validate({a=min,b=max}){
    if(b-a!==1)return "Ordne die Grenzen von links nach rechts mit genau einem Skalenabstand.";
    if(f.exact(read(a)).n*f.exact(read(b)).n>=0n)return "Die beiden Werte brauchen verschiedene Vorzeichen. Verschiebe das Intervall.";
  }};
}
