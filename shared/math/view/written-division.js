import { box,label,line,group } from "./draw.js";
import { mix } from "../core/numbers.js";

// A literal paper layout: align the units of the subtrahend with the
// last digit used, not with the right edge of the original dividend.
// Times are per-step and can equally well be driven by a solution clip.
export function writtenDivision(ctx,p,work,stages,{width=474,height=400}={}){
  const n=work.input.length,m=work.steps.length,k=String(work.d).length;
  const dx=(width-22)/(n+k+m+2.6),dy=(height-36)/(2*m+1);
  const x=i=>13+dx*(i+1.23),y=i=>18+dy*(i+.48);
  const size=Math.min(dx*1.03,dy*.79);
  const digit=(s,a,b,color=p.ink)=>label(ctx,s,a,b,{color,size,weight:580});
  const align=(v,i,j,color)=>{
    const text=String(v);
    for(const [a,d] of [...text].entries())digit(d,x(i+a-text.length+1),y(j),color);
  };
  box(ctx,10,12,width-14,height-24,p.paper,13,p.grid);
  for(const [i,d] of work.input.entries())digit(d,x(i),y(0));
  const tail=x(n-1);
  digit(":",tail+.88*dx,y(0));
  for(const [i,d] of [...String(work.d)].entries())digit(d,tail+(1.71+i)*dx,y(0));
  digit("=",tail+(k+1.72)*dx,y(0));
  for(const [a,s] of work.steps.entries()){
    const stage=stages[a];
    if(!stage)break;
    const {index:i,available,digit:q,rest,taken}=s,j=2*a,xx=x(i);
    if(a===0)line(ctx,[[x(0)-.36*dx,y(0)+dy*.42],[xx+.37*dx,y(0)+dy*.42]],p.other,2.4);
    if(a>0&&stage.down>0){
      const f=stage.down;
      if(f<1)line(ctx,[[xx,y(0)+dy*.51],[xx,y(j)]],p.grid,2,[4,6]);
      group(ctx,{opacity:Math.min(f*3,1)},()=>digit(s.next,xx,mix(y(0),y(j),f),p.mark));
    }
    const progress=stage.take??0;
    if(progress>0)group(ctx,{opacity:progress},()=>{
      digit(q,tail+(k+2.75+a)*dx,y(0),p.mark);
      const left=x(i-String(available).length);
      align(taken,i,j+1,p.ink);
      digit("−",left,y(j+1),p.ink);
      line(ctx,[[left-dx*.36,y(j+1)+dy*.49],[xx+dx*.44,y(j+1)+dy*.49]],p.ink,2.6);
    });
    if(stage.rest>0&&!(rest===0&&stages[a+1]?.down>0))
      group(ctx,{opacity:stage.rest},()=>align(rest,i,j+2,p.other));
  }
}
