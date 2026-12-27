import { handles } from "./handles.js";
import { parameterAxis } from "../view/parameter.js";
import { lineWindow } from "../models/line-window.js";
import { path3 } from "../view/line-window.js";
import { spot3 } from "../view/space.js";
import { decimal } from "../view/plot.js";
import { label,dot } from "../view/draw.js";

// A highlighted interval can be edited in either the projected scene
// or the parameter strip. The closest point on the *projected* line
// recovers t. A view along the line is only editable via the strip.
export function pathInterval({frame:c,g,min,max,step=1,initial=[min,max],paper="tide",alt,
  name="t",labels=["Beginn","Ende"],unit="",before,after}){
  const path=lineWindow(g,c.box),ruler=parameterAxis([min,max],{y:333});
  const project=t=>c.project(path.at(t));
  if(!path||min<path.from||max>path.to||!(step>0))throw RangeError("Skala außerhalb des Bildes");
  const [x,y]=project(0),[a,b]=project(1),u=a-x,v=b-y,d=u*u+v*v;
  const read=(X,Y)=>((X-x)*u+(Y-y)*v)/d;
  const keys=["start","stop"],format=n=>decimal(n*step)+unit;
  return handles({paper,alt,controls:keys.map((key,i)=>({key,label:labels[i],
    min:min/step,max:max/step,start:initial[i]/step,format})),
    describe:values=>keys.map((key,i)=>labels[i]+" bei "+format(values[key])).join(". ")+".",
    points:values=>{
      // Decide the representation before comparing handle distances.
      // A point in the drawing can lie closer to a tap on the ruler
      // than either end of the ruler. Keep both choices until release.
      let key,locate;
      return [{at:[380,200],pick:(X,Y)=>{
        if(!key){
          if(Y<278&&d<=1e-8)return {};
          locate=Y>=278?ruler.read:read;
          const n=locate(X,Y)/step;
          const first=Math.abs(values.start-n),last=Math.abs(values.stop-n);
          key=first<last||first===last&&n<=values.start?"start":"stop";
        }
        return {[key]:locate(X,Y)/step};
      }}];
    },
    paint(frame){
      const {ctx,p,model}=frame;
      const [a,b]=keys.map(k=>model.positions[k]*step);
      before?.(frame,a,b);
      path3(ctx,c,path,p.ink,{width:2.7,dash:[6,6]});
      if(a<=b)path3(ctx,c,path,p.mark,{a,b,width:7});
      for(const [i,t] of [a,b].entries())
        spot3(ctx,p,c,path.at(t),{ink:i?p.other:p.mark,r:i&&a===b?6:9});
      ruler.paint(ctx,p,{span:a<=b?[a,b]:null,step,name});
      if(a>b)label(ctx,"Grenzen vertauscht",380,293,{color:p.mark,size:24});
      for(const [i,t] of [a,b].entries()){
        const x=ruler.at(t);
        const ink=i?p.other:p.mark;
        dot(ctx,x,ruler.y,i&&a===b?6:10,ink,p.paper,2);
      }
      after?.(frame,a,b);
    }});
}
