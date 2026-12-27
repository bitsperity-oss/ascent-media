import { brassRule } from "../material/brass-rule.js";
import { handles } from "./handles.js";
import { dot,line,label,box } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// The integer divisions marked by both cursors are retained for grading.
// No float comparison and no reordering of swapped limits.
export function brassBand({min,max,scale=100,major=1,minor=10,low,high,center,
  alt,caption,unit="",digits=2,width=636}){
  if(!(Number.isSafeInteger(scale)&&scale>0&&low.key!==high.key&&min<max))
    throw RangeError("Einteilung und Regler prüfen");
  const plate=brassRule(min/scale,max/scale,{width,major,minor});
  const controls=[low,high].map(c=>({min,max,...c,format:n=>decimal(n/scale,digits)+unit}));
  const read=v=>controls.map(c=>v[c.key]??c.start);
  const x=v=>380+plate.x(v/scale);
  const points=v=>read(v).map((value,i)=>({at:[x(value),i?356:280],
    pick:u=>({[controls[i].key]:min+(u-380+width/2)*(max-min)/width})}));
  const describe=v=>{
    const [a,b]=read(v);
    return a>b?"Grenzen vertauscht":"von "+controls[0].format(a)+" bis "+controls[1].format(b);
  };
  const widget=handles({paper:"night",axes:"x",alt,controls,points,describe,
    paint({ctx,model:{positions:v}}){
      const [a,b]=read(v);
      plate.paint(ctx,380,177,center,{lo:a/scale,hi:b/scale});
      label(ctx,caption,380,28,{size:27,color:"#fff0cd",weight:600,max:695});
      const pins=points(v);
      for(const [i,pin] of pins.entries()){
        const c=controls[i],u=pin.at[0],y=pin.at[1];
        const ink=i?"#a8e0de":"#fed38d";
        line(ctx,[[x(c.min),y],[x(c.max),y]],ink+"6e",4);
        line(ctx,[[u,248],[u,y]],ink,2.7,i?[4,6]:[]);
      }
      for(const [i,pin] of pins.entries()){
        const [u,y]=pin.at,ink=i?"#a8e0de":"#fed38d";
        dot(ctx,u,y,22,ink,"#13261e",3);
        label(ctx,i?"b":"a",u,y,{color:"#13261e",weight:600,size:26});
      }
      box(ctx,158,301,444,34,"#132738",7);
      label(ctx,describe(v),380,318,{size:24,color:"#fff0cd",max:424});
    }});
  return {read,points,widget};
}
