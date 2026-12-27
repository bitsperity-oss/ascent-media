import { handles } from "./handles.js";
import { inclination } from "../view/inclination.js";
import { rad,deg } from "../models/geometry.js";
import { clamp } from "../core/numbers.js";
import { dot,label,line } from "../view/draw.js";

// Both arcs end at the same ray when correct. Different radii keep the
// grips separate, even when the learner swaps the two angles. The two
// values are not constrained to sum to 90° until the answer is checked.
export function anglePair(g,E,S,{initial=[55,25],paper="night"}={}){
  const board=inclination(g,E,S);
  const c=board.view({unit:96,center:[221,322]});
  const radii=[1.49,2.32],keys=["plane","normal"];
  const values=v=>keys.map((key,i)=>v[key]??initial[i]);
  const angles=v=>[rad(values(v)[0]),rad(90-values(v)[1])];
  const center=c.project(board.A);
  function points(v){
    return angles(v).map((a,i)=>({
      at:c.project(board.anglePoint(radii[i],a)),
      pick:(x,y)=>{
        const angle=clamp(deg(Math.atan2(center[1]-y,x-center[0])),0,90);
        return {[keys[i]]:i?90-angle:angle};
      }
    }));
  }
  const exact=[board.q.angle,board.q.complement].map(deg);
  if(exact.some(d=>Math.abs(d-Math.round(d))>1e-8||d<1||d>89))
    throw RangeError("Zwei ganzzahlige, spitze Winkel wählen");
  return {points,widget:handles({paper,points,
    controls:keys.map((key,i)=>({key,label:i?"β ab der Normalen":"α ab der Ebene",min:0,max:90,start:initial[i],format:n=>n+"°"})),
    alt:"Rechtwinkliger Schnitt in wahrer Größe. Die Ebene verläuft waagerecht nach rechts, die Normale senkrecht nach oben. Der Strahl kommt von links unten.",
    describe:v=>"Markiert sind "+values(v)[0]+" Grad ab der Ebene und "+values(v)[1]+" Grad ab der Normalen.",
    paint({ctx,p,model}){
      const pos=model.positions,[alpha,beta]=values(pos).map(rad);
      const ink=[p.mark,p.other];
      const out=board.paint(ctx,p,c,{alpha,beta,text:["",""],radii,ink:p.ink,net:false,
        r:3.38,height:2.91,plate:3.97,behind:1.04,weights:[6.5,6.5]});
      label(ctx,"S",out.start[0]-5,out.start[1]+28,{color:p.ink,size:24});
      for(const [i,Q] of out.marks.entries()){
        dot(ctx,...Q,17,ink[i],p.paper,3);
        label(ctx,"αβ"[i],...Q,{color:p.paper,size:24,weight:600});
        line(ctx,[[528,95+48*i],[558,95+48*i]],ink[i],5);
        label(ctx,i?"β ab n":"α ab E",573,95+48*i,{color:ink[i],align:"left",size:24});
      }
    }}),validate(v){
      const [a,b]=values(v);
      if(a+b!==90)return "Die beiden Bögen sollen den rechten Winkel genau aufteilen. Prüfe, ob die Summe 90° beträgt.";
      if(a!==Math.round(exact[0]))return "Die Summe stimmt. Prüfe, welcher Bogen an der Ebene beginnt. Beide Enden gehören auf den Strahl.";
      return null;
    }};
}
