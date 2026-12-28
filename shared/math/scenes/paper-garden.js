import { gardenFloor } from "./tied-bed.js";
import { layer,gradient } from "../view/surface.js";
import { group,dot,box,polygon,line,label } from "../view/draw.js";
import { rightMark } from "../view/angles.js";
import { random } from "../core/numbers.js";
import { grain } from "../material/fibre.js";
import { bloom } from "../material/flower.js";
import { sprout } from "../view/garden.js";
import { foot } from "../models/geometry.js";
import { interpolate,distance } from "../models/plane.js";

const cream="#fff7d4",ink="#0e3734",gold="#ffcb64",mint="#aaf3e4";

// Paint a miniature plan on paper. Keep the printed blossoms anchored
// to the actual cut edges, including when a second piece turns over 180°.
export function paperGarden(seed=577){
  const grass=gardenFloor(seed),r=random(seed);
  const pattern=layer(760,400,g=>{
    box(g,0,0,760,400,gradient(g.createLinearGradient(0,0,640,370),"#9c5425","#754726","#633320"));
    for(let i=0;i<800;i++)dot(g,r()*760,r()*400,r()*2.2,i%2?"#ffd8853d":"#3f2a0a92");
    for(let i=0;i<20;i++)for(let j=0;j<9;j++){
      const x=18+40*i,y=16+47*j;
      sprout(g,x,y,23,i+j*21+seed);
      if(r()>.12)bloom(g,x,y,13,{color:["pearl","sky","poppy"][(i+2*j)%3],n:7,rotation:r()*4});
    }
    grain(g,14,seed,2);
  },1.3);
  function stage(ctx){
    grass(ctx);
    box(ctx,0,0,760,400,"#061f1bc2");
  }
  function patch(ctx,pts,{anchor=pts[0],angle=0,edge=cream,tint,shade=5,width=3.1}={}){
    if(pts.length<3)return;
    group(ctx,{x:shade*.4,y:shade},()=>polygon(ctx,pts,"#05191193",null));
    group(ctx,{},()=>{
      polygon(ctx,pts,"#7e4920");
      ctx.clip();
      ctx.translate(...pts[0]);ctx.rotate(angle);ctx.translate(-anchor[0],-anchor[1]);
      ctx.drawImage(pattern,0,0,760,400);
    });
    polygon(ctx,pts,tint,edge,width);
  }
  return {stage,patch};
}
export function dimension(ctx,a,b,text,{color=cream,offset=[0,27],size=31,t=1}={}){
  const v=interpolate(a,b,t),[x,y]=interpolate(a,b,.5);
  line(ctx,[a,v],ink,10);
  line(ctx,[a,v],color,5.2);
  if(t===1&&text)label(ctx,text,x+offset[0],y+offset[1],{size,color,halo:ink,haloWidth:7});
}
export function altitude(ctx,p,q,a,b,text,{color=mint,t=1,offset=[-41,0],size=31}={}){
  const f=foot(q,a,b);
  const A=distance(a,f),B=distance(b,f);
  if(A+B>distance(a,b)+1e-6)line(ctx,[A<B?a:b,f],cream,4,[9,8]);
  dimension(ctx,q,f,text,{color,t,offset,size});
  if(t===1){
    const toward=B>A?b:a;
    rightMark(ctx,p,q,f,toward,{ink,size:21,weight:7});
    rightMark(ctx,p,q,f,toward,{ink:color,size:21,weight:3.3});
  }
  return f;
}
export function footnote(ctx,text,y=356){
  box(ctx,69,y-27,622,54,ink,9,cream);
  label(ctx,text,380,y+1,{size:31,max:605,color:gold});
}
