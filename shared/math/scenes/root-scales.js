import { radicalScale } from "../models/radical-scale.js";
import { group,box,line,label,dot,polygon } from "../view/draw.js";
import { unfold } from "./unfold.js";

// Each rail has its own scale. Select one tenth before expanding
// it into the full width of the next rail. Read endpoint labels
// from the exact fractions, never back from the marker position.
export function rootScales(area,{first=0,count=4,paper="linen",alt,explain,start,finish}){
  if(!Number.isInteger(first)||first<0||![3,4].includes(count))throw RangeError("Drei oder vier Maßstäbe wählen");
  const rows=radicalScale(area,first+count-1).slice(first);
  if(rows.length!==count||rows[0].exact)throw RangeError("Eine nichtquadratische Fläche wählen");
  const h=104*count,top=53,delta=104;
  return unfold({body:h,foot:113,paper,alt,explain,start,finish,develop:(count-2)*1.78+.73,
    draw({ctx,p,m,model}){
      const on=Number(model.show);
      const shift=(count-2)*delta/2*(1-on*m.range(.04,.75));
      for(const [i,row] of rows.entries()){
        const y=top+shift+i*delta,t=(i-2)*1.78;
        const show=i<2?1:on*m.range(t+.72,t+1.54);
        if(!show)continue;
        const a=149,b=611,span=(b-a)/10,u=a+span*row.digit,v=u+span;
        const x=a+row.mark*(b-a);
        if(i<count-1){
          const pick=i?on*m.range(t+1.96,t+2.42):1;
          const stretch=i?on*m.range(t+2.42,t+3.26):1;
          group(ctx,{opacity:pick},()=>{
            if(stretch)polygon(ctx,[[u,y+12],[v,y+12],[v+(b-v)*stretch,y+12+81*stretch],
              [u+(a-u)*stretch,y+12+81*stretch]],p.other+"2c");
            box(ctx,u,y-13,span,26,p.glow,2,p.ink);
          });
        }
        group(ctx,{opacity:show},()=>{
          line(ctx,[[a,y],[b,y]],p.ink,3.8);
          for(let k=0;k<=10;k++){
            const l=k%5?7:14;
            line(ctx,[[a+span*k,y-l],[a+span*k,y+l]],p.ink,2.4);
          }
          label(ctx,row.left,a-22,y,{align:"right",size:31,max:112,color:p.ink});
          label(ctx,row.right,b+22,y,{align:"left",size:31,max:112,color:p.ink});
          dot(ctx,x,y,7.5,p.mark,p.paper,2.2);
        });
      }
    }});
}
