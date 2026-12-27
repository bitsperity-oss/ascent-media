import { group,dot,line,polygon,box,trace } from "../view/draw.js";
import { lens } from "../view/lens.js";
import { layer,gradient } from "../view/surface.js";
import { landscape } from "../material/valley.js";
import { spruce } from "../material/spruce.js";
import { bloom } from "../material/flower.js";
import { random,mix } from "../core/numbers.js";
import { shadow } from "../models/similarity.js";
import { rightMark,wedge,parallelMark } from "../view/angles.js";

export function clearing(){
  const sky=landscape(),fir=spruce(),rng=random(1107);
  const a=shadow([95,326],44,176/3),b=shadow([322,326],264,352);
  const shade=layer(358,88,g=>{
    g.save();
    g.transform(0,.37,-4/3,0,0,44);
    fir(g,0,0,264);
    g.restore();
    g.globalCompositeOperation="source-in";
    box(g,0,0,358,88,"#173e32b8");
  },2);
  const grass=layer(800,130,g=>{
    g.fillStyle=gradient(g.createLinearGradient(0,0,0,130),"#bdba65","#9fa351","#627338","#1b4234");
    g.fillRect(0,0,800,130);
    for(let i=0;i<1450;i++){
      const x=rng()*800,y=rng()*130;
      const len=(3+13*rng())*y/130;
      line(g,[[x,y],[x+(rng()-.5)*len,y-len]],i%2?"#f4cf7059":"#163f276b",.45+rng()*.91);
    }
    for(let j=0;j<68;j++)bloom(g,rng()*800,69+rng()*60,1+rng()*4,{color:j%3?"pearl":"poppy",n:7});
  },3);
  return function({ctx,p},{close=0,ray=1,other=1,paper=0,angles=0,time=0}={}){
    const zoom=5.1**close;
    const c=lens([mix(380,122,close),326-(126-21*close)/zoom],zoom);
    group(ctx,{opacity:1-paper},()=>{
      group(ctx,{x:801+close*32,y:-10*close,sx:-1,sy:1},()=>sky(ctx,1170,389,"dawn",143));
      c.draw(ctx,()=>{
        ctx.drawImage(grass,-20,299,800,130);
        line(ctx,[a[1],a[2]],"#173f349e",2.4);
        ctx.drawImage(shade,322,282,358,88);
        fir(ctx,322,326,264);
        box(ctx,93.65,282,2.7,44,"#66300f",.26);
        line(ctx,[[94.25,283],[94.25,326]],"#ffc974",.74);
        for(let i=1;i<9;i++)line(ctx,[[95,282+4.4*i],[96.35,282+4.4*i]],"#fbc775",.32);
        for(let j=0;j<17;j++){
          const x=58+(j*47%111),y=336+(j*19%14);
          const shift=Math.sin(j+time*.95)*1.1;
          line(ctx,[[x,y],[x-1,y-5],[x+shift,y-11]],"#456027",.51);
          if(j%3===0)dot(ctx,x+shift,y-11,1.3,"#ffe7a4");
        }
      });
    });
    for(const [i,t] of [a,b].entries()){
      const [top,base,tip]=t.map(c.project);
      const ink=paper>.51?(i?p.other:p.mark):"#fff1a7";
      group(ctx,{opacity:paper},()=>{
        polygon(ctx,[top,base,tip],ink+"14");
        line(ctx,[top,base,tip],ink,3.8);
      });
      const d=i?other:ray;
      const before=[top[0]-196,top[1]-147];
      group(ctx,{opacity:1-paper},()=>{
        line(ctx,trace([before,top],Math.min(d*3,1)),ink,2.6,[8,5]);
        line(ctx,trace([top,tip],d),"#58351685",6.4);
      });
      line(ctx,trace([top,tip],d),ink,3.2);
      if(d===1){
        dot(ctx,...tip,4.6,ink);
        group(ctx,{opacity:angles},()=>{
          const r=i?32:17;
          parallelMark(ctx,top,tip,ink,{size:i?14:7});
          rightMark(ctx,p,top,base,tip,{size:i?20:10,ink});
          wedge(ctx,p,base,tip,top,{ink,r,weight:3});
        });
      }
    }
  };
}
