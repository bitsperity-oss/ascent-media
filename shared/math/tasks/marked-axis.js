import { spotMap } from "./spot-map.js";
import { arrow,label,dot,line } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// A finite selection on a number line. Keep the coordinate a value,
// never an array index or a pixel position. The caller can draw the
// image or preimage above it, including branches with no solutions.
export function markedAxis({key="marks",min,max,step=1,axis="x",paper="linen",points,alt,format=decimal}){
  const n=Math.round((max-min)/step);
  if(![min,max,step].every(Number.isFinite)||!(max>min&&step>0&&n>=1&&n<=12)||Math.abs(min+n*step-max)>1e-8)
    throw Error("Bis zwölf gleich große Schritte angeben");
  const values=Array.from({length:n+1},(_,i)=>Number((min+i*step).toPrecision(12)));
  const at=v=>55+(v-min)/(max-min)*643;
  return ({container,record,update})=>{
    const current=()=>record.values[key]??[];
    const y=276;
    const select=i=>{
      const a=values[i];
      update(key,current().includes(a)?current().filter(v=>v!==a):[...current(),a].sort((a,b)=>a-b));
    };
    const spots=values.map(a=>({x:at(a),y:y+24,w:Math.min(96,640/n),h:134,
      name:axis+" = "+format(a),pressed:()=>current().includes(a)}));
    function paint({ctx,p}){
      points?.({ctx,p,model:record,at,selected:current()});
      arrow(ctx,[24,y],[739,y],p.ink,3.8,14);
      label(ctx,axis,730,y-35,{size:31,color:p.ink,face:"Fraunces"});
      for(const a of values){
        const x=at(a),active=current().includes(a);
        dot(ctx,x,y,active?21:15,active?p.mark:p.paper,active?p.ink:p.other,3.8);
        if(active)line(ctx,[[x-10,y],[x-3,y+7],[x+10,y-8]],p.paper,4.2);
        label(ctx,format(a),x,y+62,{size:34,color:active?p.mark:p.ink,max:604/n});
      }
    }
    return spotMap(container,{label:alt,spots,select,frame:()=>({paper,paint})});
  };
}
