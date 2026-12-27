import { pebble } from "./stone.js";
import { landscape } from "./valley.js";
import { layer,gradient } from "../view/surface.js";
import { random } from "../core/numbers.js";
import { group,line,polygon,dot,box } from "../view/draw.js";

// An illuminated cross-section. The top edge comes from the same
// samples that clip the sediment, so a moving camera cannot expose gaps.
export function gravel(g,f,{seed=181,level=0}={}){
  const rand=random(seed),sky=landscape(),water=g.y(level);
  const pts=Array.from({length:1521},(_,i)=>{
    const x=g.model(i/2,0)[0];return g.point(x,f.value(x));
  });
  const bottom=[[760,440],[0,440]];
  const dry=layer(760,400,ctx=>{
    sky(ctx,760,400,"autumn",seed);
    box(ctx,0,0,760,400,"#1b372d65");
    group(ctx,{},()=>{
      polygon(ctx,[...pts,...bottom],"#402719");ctx.clip();
      const depth=gradient(ctx.createLinearGradient(0,0,40,400),"#eba750","#aa6f33","#6b3b22","#402819");
      box(ctx,0,0,760,400,depth);
      for(let j=0;j<3200;j++){
        const x=760*rand(),y=400*rand(),r=1+rand()**3*16;
        if(y+r<pts[Math.round(x*2)][1])continue;
        if(j<650)pebble(ctx,j%12,x,y,r*1.7);
        else dot(ctx,x,y,r*.2,j%2?"#ffd47666":"#27190984");
      }
      for(let j=0;j<415;j++){
        const [x,y]=pts[Math.floor(rand()*1520)];
        if(y>410||y<0)continue;
        pebble(ctx,j%12,x,y+rand()**2*26,3+rand()*8);
      }
    });
    line(ctx,pts,"#382218",5);
    line(ctx,pts,"#ffe494",2.5);
  },2.3);
  const glints=Array.from({length:151},()=>[rand()*860-50,rand()*178,rand()*47+6]);
  return (ctx,time=0)=>{
    ctx.drawImage(dry,0,0,760,400);
    group(ctx,{},()=>{
      // Skyward side of the terrain, restricted to points below the water plane.
      polygon(ctx,[[0,-5],[760,-5],...pts.toReversed()]);ctx.clip();
      box(ctx,0,water,760,410-water,gradient(ctx.createLinearGradient(0,water,0,401),"#65c2ccf2","#16445c","#0b2333"));ctx.clip();
      for(const [x,y,w] of glints){
        const s=x+7*Math.sin(y+time);
        line(ctx,[[s,y+water],[s+w,y+water]],"#c7ffef81",1.3);
      }
      line(ctx,[[0,water],[760,water]],"#dcfffb",6);
    });
    line(ctx,[[0,water],[760,water]],"#b8ffff",2.3,[8,6]);
  };
}
