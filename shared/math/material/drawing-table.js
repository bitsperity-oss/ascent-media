import { wood } from "./wood.js";
import { layer,gradient } from "../view/surface.js";
import { group,dot,box,line } from "../view/draw.js";
import { frond } from "./botany.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

// The paper, marks and shadows sit on z = 0. The drawing callback gets
// a canvas in table units, positive y away from the front of the desk.
export function drawingTable(seed=451){
  const w=1610,h=1512,s=54,r=random(seed);
  const woodwork=layer(w,h,g=>{
    wood(g,w,h,seed);
    group(g,{x:w/2,y:h/2},()=>{
      for(let j=-5;j<=5;j++){
        line(g,[[-w,121*j+38],[w,121*j+38]],"#4c2b21b3",3.1);
        line(g,[[-w,121*j+41],[w,121*j+41]],"#ffe6b5b3",1.3);
      }
      box(g,-w/2,-h/2,w,h,"#602d1c77");
      group(g,{angle:-.045},()=>{
        group(g,{},()=>{
          g.shadowColor="#25130bb3";g.shadowBlur=10;g.shadowOffsetY=6;
          box(g,-260,-187,520,374,"#d49852",4);
        });
        box(g,-260,-187,520,374,gradient(g.createLinearGradient(-189,-186,249,161),
          "#e7bb72","#fff0c1","#ffebb1","#f4ce88"),4,"#9f6730");
        for(const [inset,c] of [[11,"#77361c72"],[14,"#94572961"]])
          box(g,-260+inset,-187+inset,520-2*inset,374-2*inset,null,1,c);
        for(let j=0;j<8700;j++){
          const x=r()*516-258,y=r()*368-184;
          line(g,[[x,y],[x+2*r(),y+r()]],j%2?"#7f4e1f19":"#fff7e550",r()+.1);
        }
        for(const i of [-1,1])for(const j of [-1,1]){
          const x=i*244,y=j*170;
          dot(g,x+1,y+2,7,"#502b19a6");
          dot(g,x,y,6,gradient(g.createLinearGradient(x-4,y-6,x+6,y+5),
            "#7b3818","#ffdb76","#94521f"),"#632f1c");
          line(g,[[x-3,y+1],[x+3,y-1]],"#76401d",1.5);
        }
      });
      for(const [x,y,a,l] of [[-376,189,-1.13,304],[-295,213,-2.14,146],[-401,267,-1.12,211],
        [394,-139,1.71,231],[370,-210,2.4,159],[408,-267,2.06,293],[311,330,-1.42,139]]){
        group(g,{y:6,x:6,opacity:.37},()=>frond(g,x,y,l,a,l));
        frond(g,x,y,l,a,l);
      }
      for(let j=0;j<6;j++){
        const a=j*182-657;
        group(g,{x:a,y:-h/2,angle:-.46},()=>{
          box(g,0,0,125,h*1.6,gradient(g.createLinearGradient(0,0,125,0),"#fffdb800","#fff2b63e","#fffdb800"));
        });
      }
    });
    grain(g,13,seed+7,2);
  },1.15);
  return function(ctx,c,center,marks){
    const [u,v]=c.directions,[x,y]=c.project([0,0,0]);
    group(ctx,{},()=>{
      ctx.transform(u[0],u[1],v[0],v[1],x,y);
      group(ctx,{x:center[0],y:center[1],sx:1/s,sy:-1/s},()=>ctx.drawImage(woodwork,-w/2,-h/2,w,h));
      marks?.(ctx);
    });
  };
}
