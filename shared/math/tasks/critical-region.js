import { decision } from "../models/binomial-test.js";
import { handles } from "./handles.js";
import { rejectionPlot,percent } from "../view/rejection.js";
import { line,label,dot } from "../view/draw.js";

// Each grip names the last included integer in its tail. Do not sort the
// grips or double-count an overlap. The mass can be read but not graded
// as evidence for why the chosen count is extremal.
export function criticalRegion(law,{left,right,alt,paper="linen",max=.2,step=.05,dx=2,digits=4}){
  const n=law.n,controls=[left,right].filter(Boolean).map(c=>({min:0,max:n,...c}));
  if(!controls.length||new Set(controls.map(c=>c.key)).size!==controls.length||
    controls.some(c=>c.min<0||c.max>n))throw RangeError("Grenzregler prüfen");
  const plot=rejectionPlot(law,{max,dx,step,view:[83,53,617,146]});
  const read=v=>{
    const a=left?(v[left.key]??left.start):-1,b=right?(v[right.key]??right.start):n+1;
    return a<b?decision(n,{left:a,right:b}):null;
  };
  const points=v=>controls.map((c,i)=>({
    at:[plot.x(v[c.key]??c.start),controls.length===1?334:302+64*i],
    pick:x=>({[c.key]:plot.g.model(x,0)[0]})
  }));
  function captions(rule){
    if(!rule)return ["Bereiche überlappen","Grenzen prüfen"];
    const {lower,upper,reject}=rule.exact(law);
    const name=left&&right?"X ≤ "+rule.left+" oder X ≥ "+rule.right:left?"X ≤ "+rule.left:"X ≥ "+rule.right;
    return [name,left&&right?"Links ≈ "+percent(lower,digits)+"     Rechts ≈ "+percent(upper,digits):
      "P("+name+") ≈ "+percent(reject,digits)];
  }
  const widget=handles({paper,controls,points,axes:"x",alt,
    describe:v=>captions(read(v)).join(". "),
    paint({ctx,p,model:{positions:v}}){
      const rule=read(v),[header,msg]=captions(rule);
      plot.paint(ctx,p,rule??decision(n),{display:false,header});
      label(ctx,msg,380,258,{size:25,color:rule?p.ink:p.mark,weight:600,max:673});
      for(const [i,pin] of points(v).entries()){
        const c=controls[i],[x,y]=pin.at,ink=c.key===left?.key?p.other:p.mark;
        line(ctx,[[plot.x(c.min),y],[plot.x(c.max),y]],ink+"72",5);
        dot(ctx,x,y,22,ink,p.paper,2.4);
        label(ctx,v[c.key]??c.start,x,y,{size:23,weight:600,color:p.paper});
      }
    }});
  return {widget,points,read,plot};
}
