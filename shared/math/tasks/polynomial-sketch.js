import { handles } from "./handles.js";
import { interpolatePolynomial } from "../models/interpolation.js";
import { rational } from "../models/triple.js";
import { coordinateWindow } from "../view/system.js";
import { curve,decimal } from "../view/plot.js";
import { dot,line } from "../view/draw.js";

// Each adjustable ordinate is an actual interpolation condition, never
// a Bezier control point. Fit exactly in model space. The UI shares a
// single integer lattice with the solution check and screen reader.
export function polynomialSketch({grid,axes,parts=1,nodes,alt,paper="linen",background,overlay,drawAxes=coordinateWindow}){
  if(!Number.isSafeInteger(parts)||parts<1||nodes.length<2||nodes.length>5||
    new Set(nodes.map(v=>v.x)).size!==nodes.length||new Set(nodes.map(v=>v.key)).size!==nodes.length)
    throw Error("Zwei bis fünf verschiedene Stützstellen und Schlüssel angeben");
  const controls=nodes.map(({key,name,x,start})=>({key,label:name??"Höhe bei "+decimal(x),start,
    min:Math.ceil(grid.y0*parts),max:Math.floor(grid.y1*parts),format:y=>decimal(y/parts)}));
  for(const [i,{x,target}] of nodes.entries()){
    const level=rational(target).mul(parts);
    if(!Number.isFinite(x)||x<grid.x0||x>grid.x1||level.d!==1n||
      level.n<controls[i].min||level.n>controls[i].max)
      throw RangeError("Ziel liegt außerhalb des Zeichenrasters");
  }
  const read=v=>nodes.map(({x,key,start=0})=>({x,y:rational(v[key]??start).div(parts)}));
  const fit=v=>interpolatePolynomial(nodes.length-1,read(v)).polynomial;
  const widget=handles({paper,controls,axes:"y",alt,
    points:()=>nodes.map(({x,key})=>({at:grid.point(x,grid.y0),pick:(_,y)=>({[key]:grid.model(0,y)[1]*parts})})),
    describe:v=>read(v).map(({x,y})=>"Bei "+decimal(x)+" die Höhe "+decimal(y.number())+".").join(" "),
    paint(frame){
      const {ctx,p,model}=frame,f=fit(model.positions);
      drawAxes(ctx,p,grid,axes);
      background?.(frame,f);
      curve(ctx,grid,f.value,p.mark,{width:4.7});
      for(const {x,y} of read(model.positions)){
        line(ctx,[grid.point(x,grid.y0),grid.point(x,grid.y1)],p.ink+"a5",2,[6,6]);
        dot(ctx,...grid.point(x,y.number()),11,p.glow,p.ink,3.3);
      }
      overlay?.(frame,f);
    }});
  function validate(v){
    const i=read(v).findIndex(({y},j)=>!y.equals(rational(nodes[j].target)));
    if(i<0)return null;
    return controls[i].label+" · "+nodes[i].wrong;
  }
  return {widget,fit,validate,read};
}
