import { gradient } from "../view/surface.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { interpolate } from "../models/plane.js";

// A translucent three-panel sail. Seams and eyelets travel with the fabric.
// The first two vertices define the foot and the third one the head.
export function sail(ctx,points,{ink="#773724",shade="#b94a20",light="#ffd581",opacity=.9,edge=3}={}){
  const [a,b,c]=points;
  group(ctx,{opacity},()=>{
    const fill=gradient(ctx.createLinearGradient(...a,...b),light,shade,light,shade);
    polygon(ctx,points,fill,ink,edge);
    for(let i=1;i<40;i++){
      const v=i/40;
      line(ctx,[interpolate(a,c,v),interpolate(b,c,v)],i%9?"#fff0c72c":"#65342680",i%9?1:1.75);
    }
    for(const u of [.31,.65]){
      const foot=interpolate(a,b,u);
      line(ctx,[foot,c],"#6d512b9e",1.4);
      line(ctx,[foot,c],"#fff4d9ab",.95,[5,3]);
    }
    const hem=points.map((q,i)=>interpolate(q,interpolate(points[(i+1)%3],points[(i+2)%3],.5),.09));
    line(ctx,[...hem,hem[0]],"#fce5b0d1",1.25,[3,3]);
    for(const q of hem)dot(ctx,...q,3.8,"#ffdf81","#654827",1.5);
  });
}
export const ocean={ink:"#164656",shade:"#378387",light:"#aad9b5"};
