import { bloom } from "../material/flower.js";
import { bee } from "../material/bee.js";
import { frond } from "../material/botany.js";
import { grain } from "../material/fibre.js";
import { group,dot,box,line,label } from "../view/draw.js";
import { ellipse,gradient,layer } from "../view/surface.js";
import { random } from "../core/numbers.js";

const side=172;
const samples=[
  [[26,29],[81,29],[135,43],[39,86],[113,91],[30,137],[83,138],[141,135]],
  [[35,33],[82,24],[144,37],[24,80],[79,76],[141,89],[41,139],[95,128],[144,142]],
  [[44,69],[113,105]],[[93,61]]
];
export const windows=samples.map((pts,i)=>{
  const x=208+side*(i%2),y=44+side*Math.floor(i/2);
  return {x,y,w:side,h:side,id:"ABCD"[i],count:pts.length,flowers:pts.map(([u,v])=>[x+u,y+v])};
});

export function verge(seed=795){
  const r=random(seed);
  const fields=layer(760,400,ctx=>{
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,35,0,400),"#dcc174","#a7a84c","#689052","#225443"));
    for(let i=0;i<4700;i++){
      const x=r()*760,y=r()*400,h=3+r()**3*29,a=(x/260+.5*Math.sin(y*.06)+r()*3);
      const c=i%4?"#2348334f":"#f5dd7e80";
      group(ctx,{x,y,angle:a},()=>{
        ctx.beginPath();ctx.moveTo(-2,0);ctx.quadraticCurveTo(-3,-.6*h,5,-h);
        ctx.quadraticCurveTo(1,-.38*h,2,0);ctx.fillStyle=c;ctx.fill();
      });
    }
    const path=Array.from({length:62},(_,i)=>[i*13-6,9+4*Math.sin(i/9)]);
    line(ctx,path,"#8a693c",58);line(ctx,path,"#efcc8d",52);
    for(let i=0;i<270;i++){
      const x=r()*760,y=r()*33+4*Math.sin(x/117);
      ellipse(ctx,x,y,r()*5+1,r()*2+.7,r()*.51);ctx.fillStyle=i%2?"#fde5b6b0":"#9d744764";ctx.fill();
    }
    for(let i=0;i<95;i++){
      const right=i%2;
      const x=right?785-r()*150:r()*145-20,y=r()*390+30;
      frond(ctx,x,y,44+r()*77,(right?Math.PI:0)+r()*2.9-1.42,seed+i);
    }
    for(let i=0;i<700;i++){
      const a=r()*Math.PI*2,dist=r()**.5;
      const x=483+dist*Math.cos(a)*603,y=567+dist*Math.sin(a)*335;
      dot(ctx,x,y,7+r()*22,"#112d2b12");
    }
    for(const plot of windows)for(const [x,y] of plot.flowers){
      dot(ctx,x+3,y+5,18,"#25442769");
      bloom(ctx,x,y,19+r()*3,{n:12+Math.floor(r()*5),rotation:r()*6});
    }
    grain(ctx,11,seed);
  },2.3);
  return (ctx,{grid=0,visitor,chosen=[],titles=0,numbers=false}={})=>{
    ctx.drawImage(fields,0,0,760,400);
    if(visitor)bee(ctx,visitor.x,visitor.y,visitor.r??15,visitor);
    for(const [i,{x,y,id,count}] of windows.entries()){
      const on=chosen.includes(i);
      if(grid)group(ctx,{opacity:grid},()=>{
        box(ctx,x,y,side,side,on?"#fff5b422":null,1,on?"#ffed95":"#fff7dd");
        if(on)box(ctx,x+4,y+4,side-8,side-8,null,1,"#fff387");
      });
      if(titles)group(ctx,{opacity:titles},()=>{
        const cx=i%2?614:146;
        line(ctx,[[cx,y+86],[i%2?x+side:x,y+86]],"#fff2c1",3);
        box(ctx,cx-47,y+58,94,56,on?"#ffe59f":"#143c2f",18,"#ffeda1");
        label(ctx,id+(numbers?" · "+count:""),cx,y+86,{size:29,color:on?"#283927":"#fffada",weight:600});
      });
    }
  };
}
