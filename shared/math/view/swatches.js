import { group,line,box,label } from "./draw.js";
import { gradient } from "./surface.js";
import { mix } from "../core/numbers.js";
import { decimal } from "./plot.js";

// Each embroidered rectangle represents its own initial amount. Morph
// the units of the two axes separately. The inlaid mark and the colour
// always move with their axis, even midway through the change of scale.
export function swatches(ctx,p,rows,{width=506,normal=0,mark=.5,unit="mg",x=47,top=128,gap=127}={}){
  const max=Math.max(...rows.map(r=>r.initial));
  for(const [i,{initial,value,ink}] of rows.entries()){
    if(!(initial>0&&value>=0&&value<=initial+1e-10))throw Error("Farbmenge außerhalb der Skala");
    const f=Math.min(1,value/initial),w=width*mix(initial/max,1,normal);
    group(ctx,{x,y:top+gap*i},()=>{
      box(ctx,3,-23,w,62,"#170d084d",3);
      box(ctx,0,-31,w,62,"#f7e6cb",3,"#583730");
      if(f){
        const dye=gradient(ctx.createLinearGradient(0,-37,0,35),ink,"#ffffff2e",ink+"b3");
        box(ctx,0,-31,w*f,62,ink,2);
        box(ctx,0,-31,w*f,62,dye,2);
      }
      for(let j=3;j<w;j+=3.8)line(ctx,[[j,-31],[j,31]],j%6<3?"#fffae83a":"#46260c1a",1.3);
      for(const h of [-24,24])line(ctx,[[4,h],[w-4,h]],"#48211b95",1.3,[5,6]);
      if(mark!==null){
        const u=mark*w;
        line(ctx,[[u,-36],[u,38]],"#ffeec7",6);
        line(ctx,[[u,-36],[u,38]],"#48211b",2.4);
      }
      const percent=normal===1;
      const name=percent?"100 %":decimal(initial)+" "+unit;
      label(ctx,name,0,-54,{color:p.ink,align:"left",size:25});
      label(ctx,percent?decimal(100*f,2)+" %":decimal(value,2)+" "+unit,width+15,0,
        {color:p.ink,align:"left",size:32,max:760-x-width-29});
    });
  }
}
