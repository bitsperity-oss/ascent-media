import { handles } from "./handles.js";
import { normal } from "../models/normal.js";
import { densityFrame } from "../view/density-chart.js";
import { bell } from "../view/bell.js";
import { decimal } from "../view/plot.js";
import { dot,line,box,label } from "../view/draw.js";

const dragControl=(c,step)=>({...c,format:n=>decimal(n*step)});

// Moving the centre carries both inflections. Moving the right
// inflection alone changes spread while preserving total mass.
export function bellSketch({grid,axes,mean,sd,step=1,paper="tide",alt}){
  if(!(step>0)||sd.min<=0||mean.key===sd.key||
    mean.min*step-sd.max*step<grid.x0||mean.max*step+sd.max*step>grid.x1||
    normal(0,sd.min*step).height(0)>grid.y1)throw RangeError("Skalen für Gipfel und Wendepunkte prüfen");
  const [mu,sigma]=[mean.key,sd.key];
  const read=v=>normal((v[mu]??mean.start)*step,(v[sigma]??sd.start)*step);
  const points=v=>{
    const X=read(v);
    return [0,1].map(k=>{
      const x=X.raw(k);
      return {at:grid.point(x,X.height(x)),
        pick:u=>k?{[sigma]:(grid.model(u,0)[0]-X.mean)/step}:{[mu]:grid.model(u,0)[0]/step}};
    });
  };
  const widget=handles({paper,axes:"x",alt,controls:[mean,sd].map(c=>dragControl(c,step)),
    describe:v=>{
      const X=read(v);
      return "Mitte "+decimal(X.mean)+", Wendestellen "+decimal(X.raw(-1))+" und "+decimal(X.raw(1))+".";
    },points,paint({ctx,p,model}){
      const X=read(model.positions);
      densityFrame(ctx,p,grid,axes);
      bell(ctx,p,grid,X,{center:1,turns:1});
      const [a,b]=points(model.positions);
      dot(ctx,...a.at,15,p.mark,p.paper,2.7);
      box(ctx,b.at[0]-13,b.at[1]-13,26,26,p.other,4,p.paper);
      for(const pin of [a,b])line(ctx,[[pin.at[0]-7,pin.at[1]],[pin.at[0]+7,pin.at[1]]],p.paper,3.8);
      label(ctx,"Wendestellen   "+decimal(X.raw(-1))+" und "+decimal(X.raw(1)),363,368,{color:p.ink,size:26});
    }});
  return {widget,read,points};
}

// Two separate lanes still have distinct touch targets for [a,a].
// Reversed endpoints stay reversed until the learner fixes them.
export function bellBand({law,grid,axes,low,high,step=1,paper="linen",alt,after}){
  if(!(step>0)||low.key===high.key||[low,high].some(c=>c.min*step<grid.x0||c.max*step>grid.x1))
    throw RangeError("Zwei passende Intervallregler erforderlich");
  const read=v=>[low,high].map(c=>(v[c.key]??c.start)*step);
  const points=v=>read(v).map((value,i)=>({at:[grid.x(value),311+55*i],
    pick:x=>({[i?high.key:low.key]:grid.model(x,0)[0]/step})}));
  const describe=v=>{
    const [a,b]=read(v);
    return a>b?"Grenzen vertauscht":a===b?"Punkt bei "+decimal(a):"von "+decimal(a)+" bis "+decimal(b);
  };
  const widget=handles({paper,axes:"x",alt,controls:[low,high].map(c=>dragControl(c,step)),points,describe,
    paint(frame){
      const {ctx,p,model:{positions:v}}=frame;
      const [a,b]=read(v);
      densityFrame(ctx,p,grid,axes);
      bell(ctx,p,grid,law,a<=b?{lo:a,hi:b}:{});
      label(ctx,describe(v),grid.x(grid.x1),33,{align:"right",size:25,color:p.ink,max:342});
      for(const [i,pin] of points(v).entries()){
        const [x,y]=pin.at,ink=i?p.other:p.mark,c=i?high:low;
        line(ctx,[[grid.x(c.min*step),y],[grid.x(c.max*step),y]],ink+"70",4);
        dot(ctx,x,y,19,ink,p.paper,2);
        label(ctx,i?"b":"a",x,y,{color:p.paper,size:24,weight:600});
      }
      after?.(frame,a,b);
    }});
  return {widget,read,points};
}
