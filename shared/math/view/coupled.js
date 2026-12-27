import { random } from "../core/numbers.js";
import { decimal } from "./plot.js";
import { dot,line,label,box } from "./draw.js";

// Use the same independent U_i for each hypothetical value of p.
// One threshold per *model*, never a new random sample per frame.
export function coupled(n,{seed=202,view=[82,72,621,226]}={}){
  if(!Number.isInteger(n)||n<1||n>150)throw RangeError("Ein bis 150 Beobachtungen wählen");
  const rng=random(seed),u=Array.from({length:n},rng);
  const [l,t,w,h]=view,x=i=>l+(i+.5)*w/n,y=p=>t+h*(1-p);
  const at=p=>{
    if(!Number.isFinite(p)||p<0||p>1)throw RangeError("Schwelle prüfen");
    const bits=u.map(a=>a<p),count=bits.reduce((s,b)=>s+Number(b),0);
    return {p,bits,count};
  };
  function paint(ctx,p,value,{title="Gleiche Zufallszahlen",labelText="Treffer",guide}={}){
    const {bits,count}=at(value),r=Math.min(8.5,.4*w/n);
    label(ctx,title,l,t-39,{size:26,max:w*.73,align:"left",color:p.ink});
    label(ctx,"p = "+decimal(value,2),l+w,t-39,{size:26,weight:600,align:"right",color:p.mark});
    box(ctx,l,y(value),w,h*value,p.other+"28");
    for(let i=0;i<=5;i++){
      const v=i/5;
      line(ctx,[[l,y(v)],[l+w,y(v)]],p.grid,1.8);
      label(ctx,decimal(v),l-14,y(v),{color:p.ink,size:22,align:"right"});
    }
    for(let i=0;i<n;i++){
      line(ctx,[[x(i),y(0)],[x(i),y(u[i])]],bits[i]?p.other+"65":p.ink+"35",2.3);
      dot(ctx,x(i),y(u[i]),r,bits[i]?p.other:p.paper,bits[i]?p.paper:p.ink,2.1);
      if(bits[i])box(ctx,x(i)-r,y(0)+7,2*r,8,p.other,2);
    }
    if(guide!==undefined)line(ctx,[[l,y(guide)],[l+w,y(guide)]],p.ink,2,[7,6]);
    line(ctx,[[l-4,y(value)],[l+w+4,y(value)]],p.mark,3.8);
    label(ctx,count+" "+labelText+" von "+n,380,361,{size:29,color:p.ink,weight:600});
    return count;
  }
  return {at,paint,x,y};
}
