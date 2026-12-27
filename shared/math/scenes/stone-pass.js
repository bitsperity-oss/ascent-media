import { random } from "../core/numbers.js";
import { layer,gradient } from "../view/surface.js";
import { group,dot,line,polygon,box } from "../view/draw.js";
import { parabola } from "../view/parabola.js";
import { mountainAir,pine } from "../material/valley.js";
import { pebble } from "../material/stone.js";
import { frond } from "../material/botany.js";
import { grain } from "../material/fibre.js";
import { glow } from "../material/fireflies.js";

// A model cross-section in a dark valley. Terrain, rail, trail markers
// and branch selection all refer to the same horizontal world coordinate.
export function stonePass(g,f,{seed=436,sky="night"}={}){
  if(!(f.a>0&&g.x0<f.h&&f.h<g.x1&&g.y0<=f.k&&g.y1>f.k))throw RangeError("Talboden im Ausschnitt halten");
  const point=x=>g.point(x,f.value(x)),rand=random(seed);
  const xL=g.model(-5,0)[0],xR=g.model(765,0)[0];
  const art=layer(760,400,ctx=>{
    mountainAir(ctx,761,429,sky,seed);
    const pts=Array.from({length:301},(_,i)=>point(xL+(xR-xL)*i/300));
    for(let i=0;i<170;i++){
      const x=xL+rand()*(xR-xL),[u,v]=point(x);
      if(Math.abs(x-f.h)<.7||v<0)continue;
      pine(ctx,u,v+5,9+rand()**3*77,i%3?"#142f35":"#0b292c",i+seed);
    }
    group(ctx,{},()=>{
      polygon(ctx,[[0,400],...pts,[760,400]],gradient(ctx.createLinearGradient(0,0,0,400),
        "#ae8350","#557454","#193e37","#0b2228"));
      ctx.clip();
      for(let j=0;j<20;j++){
        line(ctx,pts.map(([x,y])=>[x,y+9*j+6*Math.cos(x/37+j/4)+j*j/3]),j%3?"#d6e7ab20":"#0b201f61",2+rand()*7);
      }
      for(let j=0;j<1250;j++){
        const x=760*rand(),y=400*rand(),d=x<g.x(f.h)?1:-1;
        line(ctx,[[x,y],[x+10*rand()*d,y+8*rand()]],j%3?"#ffc87640":"#05282265",.8+3*rand());
      }
      const [x,y]=point(f.h);
      polygon(ctx,[[x-5,y],[x+5,y],[x+164,405],[x-85,405]],gradient(ctx.createLinearGradient(0,y,0,400),"#4c9798","#163d47"));
      for(let i=0;i<48;i++){
        const t=rand(),u=x+t*(rand()*201-63),v=y+(400-y)*t;
        line(ctx,[[u-3,v],[u+18*t,v]],"#d6f5c762",.6+rand());
      }
      for(let i=0;i<94;i++){
        const u=xL+(xR-xL)*rand(),[a,b]=point(u);
        if(b>0&&Math.abs(u-f.h)>.5)pebble(ctx,i+seed,a,b+12+rand()*55,4+rand()*15);
      }
    });
    for(const d of [1,-1])for(let i=0;i<7;i++)
      frond(ctx,380-d*(365-rand()*91),418,89+rand()*153,-Math.PI/2+d*(rand()-.25)*1.5,seed+i);
    grain(ctx,12,seed);
  },1.65);
  function paint(ctx,p,{left=true,right=true,lights=[],veil=.25}={}){
    ctx.drawImage(art,0,0,760,400);
    box(ctx,0,0,760,400,"rgba(4,22,32,"+veil+")");
    for(const [a,b,on] of [[g.x0,f.h,left],[f.h,g.x1,right]]){
      const segment={left:a,right:b};
      if(on)parabola(ctx,p,g,f,{...segment,ink:"#061e24b6",width:9});
      parabola(ctx,p,g,f,{...segment,ink:on?p.other:"#efefdb6a",width:on?4:2.6,dash:on?[]:[5,9]});
    }
    for(const x of lights){
      const [u,v]=point(x);
      glow(ctx,u,v,37,"#ffbb51");
      dot(ctx,u,v,9,p.mark,"#311908",2.4);
      dot(ctx,u-2,v-2,3,"#fff8c5");
    }
  }
  return {point,paint};
}
