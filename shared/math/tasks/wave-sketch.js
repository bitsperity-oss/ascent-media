import { quarterWave } from "../models/quarter-wave.js";
import { plane } from "../models/plane.js";
import { piLabel } from "../models/wave.js";
import { waveWindow,wavePlot } from "../view/wave.js";
import { line,label,dot } from "../view/draw.js";
import { handles } from "./handles.js";

// The fifth grip is a periodic copy of the first. Dragging either end
// therefore edits one shared value. Four keyboard controls have parity.
export function waveSketch({name,prefix,alt,source,sourceName,range=3,start=[0,0,0,0],paper="linen"}){
  const half=Math.PI/2,keys=start.map((_,j)=>prefix+j);
  const g=plane([0,2*Math.PI],[-range-.4,range+.4],[68,59,620,267]);
  const read=v=>keys.map((k,j)=>v[k]??start[j]);
  const controls=keys.map((key,i)=>({key,label:name+" bei "+piLabel(i*half),start:start[i],min:-range,max:range}));
  function anchors(v){
    const y=read(v);
    return [0,1,2,3,0].map((j,i)=>({at:g.point(i*half,y[j]),pick:(x,y)=>({[keys[j]]:g.model(x,y)[1]})}));
  }
  const widget=handles({paper,controls,points:anchors,axes:"y",alt,
    describe:v=>controls.map((c,i)=>c.label+" ist "+read(v)[i]).join(". "),
    paint({ctx,p,model}){
      const samples=read(model.positions);
      waveWindow(ctx,p,g,{size:23});
      if(source){
        wavePlot(ctx,p,g,source,{ink:p.other,dash:[10,8],width:4});
        label(ctx,"┄  "+sourceName,74,26,{color:p.other,align:"left",size:25,max:326});
      }
      label(ctx,"●  "+name,686,26,{color:p.mark,align:"right",size:25,max:259});
      wavePlot(ctx,p,g,quarterWave(samples),{width:5.5});
      for(const {at:[x,y]} of anchors(model.positions)){
        line(ctx,[[x,y],[x,g.y(0)]],p.ink+"a2",1.9,[6,6]);
        dot(ctx,x,y,18,p.mark+"2b");
        dot(ctx,x,y,10,p.glow,p.ink,3.8);
      }
    }});
  return {keys,read,widget,wave:values=>quarterWave(read(values))};
}
