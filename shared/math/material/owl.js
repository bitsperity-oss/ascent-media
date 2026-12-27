import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";

export function owl(seed=228){
  const rand=random(seed);
  const feathers=layer(252,330,g=>{
    g.translate(126,124);
    for(const s of [-1,1]){
      polygon(g,[[6*s,121],[54*s,117],[46*s,197],[2*s,205]],"#47302b","#201e22",1.9);
      polygon(g,[[16*s,121],[23*s,126],[22*s,181]],"#a6774b");
    }
    ellipse(g,0,50,82,112);
    g.fillStyle=gradient(g.createLinearGradient(-84,-10,72,126),"#744534","#b87845","#eabf85","#f4daac","#754134");
    g.fill();
    group(g,{},()=>{
      g.clip();
      for(let j=0;j<11;j++)for(let i=-6;i<=6;i++){
        const x=i*15+(j%2)*7,y=20+j*15;
        group(g,{x,y,angle:-.22*x/60},()=>{
          polygon(g,[[-5,0],[.6,4],[5,1],[0,9]],rand()<.4?"#864327b6":"#6030237e");
          line(g,[[-4,5],[0,10],[4,6]],"#f9ebba",1.6);
        });
      }
    });
    for(const s of [-1,1]){
      ellipse(g,s*72,69,27,105,s*.047);
      g.fillStyle=gradient(g.createLinearGradient(s*45,12,s*80,110),"#a05f3e","#6c3e30","#392528");
      g.fill();
      group(g,{},()=>{
        g.clip();
        for(let i=0;i<96;i++){
          const x=s*(50+rand()*43),y=rand()*169;
          line(g,[[x-3,y],[x,y+13],[x+2,y+5]],i%2?"#fbe2b669":"#140f1847",1.2+rand()*2);
        }
      });
    }
    grain(g,13,seed);
  },2);
  const face=layer(250,193,g=>{
    g.translate(125,94);
    ellipse(g,0,0,109,88);g.fillStyle=gradient(g.createLinearGradient(-80,0,78,87),"#301d20","#7d4835","#ad7249");g.fill();
    for(let i=0;i<400;i++){
      const a=rand()*Math.PI*2,r=62+23*rand(),x=1.27*r*Math.cos(a),y=r*Math.sin(a);
      line(g,[[x*.88,y*.88],[x,y]],i%2?"#ffcd9273":"#170d19a6",1+rand()*2);
    }
    for(const s of [-1,1]){
      const x=s*42;
      ellipse(g,x,7,52,61,s*.2);
      g.fillStyle=gradient(g.createRadialGradient(x,8,2,x,7,64),"#754535","#ffefbf","#cc894f","#492a26");g.fill();
      for(let i=0;i<280;i++){
        const a=rand()*Math.PI*2,r=25+rand()*24;
        const u=Math.cos(a),v=Math.sin(a)*1.12;
        line(g,[[x+r*u,7+r*v],[x+(r+7)*u,7+(r+7)*v]],i%4?"#ffeac699":"#69342572",1.3);
      }
      polygon(g,[[s*3,-12],[s*76,-45],[s*79,-35],[s*9,2]],"#f3e3b5");
    }
    grain(g,11,seed+7);
  },2);
  return (ctx,x,y,{scale=1,tilt=0,blink=0,clasp}={})=>{
    group(ctx,{x,y, sx:scale},()=>{
      ctx.drawImage(feathers,-126,-273,252,330);
      group(ctx,{y:-208,angle:tilt},()=>{
        ctx.drawImage(face,-125,-94,250,193);
        for(const s of [-1,1]){
          const x=s*42;
          dot(ctx,x,6,26,"#462b23");
          group(ctx,{x,y:6,sy:Math.max(.05,1-blink),sx:1},()=>{
            dot(ctx,0,0,21,gradient(ctx.createLinearGradient(3,-21,-4,20),"#aa4517","#ffa635","#ffe177"));
            dot(ctx,0,0,14,"#120e17");
            dot(ctx,-5,-6,5,"#fdfcee");dot(ctx,5,4,1.8,"#ffecba");
          });
        }
        polygon(ctx,[[-10,27],[0,22],[10,27],[3,45],[0,49],[-3,45]],"#df9a49","#703b28",1.8);
        line(ctx,[[0,24],[0,43]],"#ffe6a5",2.5);
      });
      clasp?.();
      for(const s of [-1,1])for(let i=-1;i<=1;i++){
        const X=s*39+i*9;
        line(ctx,[[X,-9],[X,3],[X-3,10]],"#331e1a",9);
        line(ctx,[[X,-11],[X,3],[X-2,7]],"#eda952",6);
        dot(ctx,X,-5,2,"#fdd194");
      }
    });
  };
}
