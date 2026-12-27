import { pool } from "../models/shore.js";
import { group,dot,polygon,line,box } from "../view/draw.js";
import { gradient,ellipse,layer } from "../view/surface.js";
import { random } from "../core/numbers.js";
import { clearing } from "./clearing.js";
import { rings } from "./ripple.js";

export function duckweed(seed=782){
  const water=pool(),forest=clearing(seed),rand=random(seed);
  const shore=layer(760,400,g=>{
    group(g,{x:-198,y:-5,sx:1.52,sy:1.03},()=>forest(g));
    polygon(g,water.outline,"#132a26","#53462c",14);
    polygon(g,water.outline,gradient(g.createLinearGradient(124,0,627,400),
      "#0c393e","#125262","#5b9c9b","#286476","#112e41"),"#d1b768",6);
    g.clip();
    for(let i=0;i<1100;i++){
      const x=rand()*760,y=rand()*400,n=rand()**3*43+3;
      line(g,[[x,y],[x+n,y+rand()*1.7]],i%2?"#faffdd22":"#0e333f21",.5+rand()*2);
    }
    for(let i=0;i<9;i++){
      const x=54+i*113;
      line(g,[[x,0],[x-276,400]],"#fff2ce0d",4+rand()*57);
    }
  },1.65);
  const mat=layer(760,400,g=>{
    box(g,0,0,760,400,gradient(g.createLinearGradient(52,0,661,323),"#367038","#93a839","#557d36","#9aab52"));
    const colors=["#336733","#419043","#639f40","#99bb4a","#bccc64","#b8cf53","#859637","#d9dc65"];
    for(let i=0;i<3600;i++){
      const x=rand()*632+62,y=rand()*365+21,r=1+rand()**2*5.8;
      const a=rand()*6.28;
      for(let j=0;j<3;j++){
        const t=a+j*2.08,u=x+r*.78*Math.cos(t),v=y+r*.78*Math.sin(t);
        ellipse(g,u+.8,v+1,r,r*.79,t);g.fillStyle="#113a27ad";g.fill();
        ellipse(g,u,v,r,r*.78,t);g.fillStyle=colors[Math.floor(rand()*colors.length)];g.fill();
        dot(g,u-r*.36,v-r*.36,r*.23,"#f7f78b9e");
      }
    }
  },1.65);
  return (ctx,f,time=0,{guide=0}={})=>{
    ctx.drawImage(shore,0,0,760,400);
    group(ctx,{},()=>{
      polygon(ctx,water.outline,"#1d535310");ctx.clip();
      for(const [x,y,t] of [[263,100,2],[498,248,1],[565,157,4.2],[327,302,6.1]])
        rings(ctx,x,y,72,(time+t)%7.3,{aspect:1,duration:4.7,color:"#fffacf79"});
      group(ctx,{},()=>{
        polygon(ctx,water.band(0,f),"#908e30");
        ctx.clip();
        ctx.drawImage(mat,0,0,760,400);
      });
      if(f>0&&f<1)line(ctx,water.edge(f),"#263e21c9",2.5);
      group(ctx,{opacity:guide},()=>{
        for(const y of [24,42,60,78,96]){
          const [a,b,c]=[0,.5,1].map(u=>water.edge(u)[y]);
          line(ctx,[a,c],"#fffde8",2.7,[5,6]);
          dot(ctx,...b,5.6,"#fff8c4","#16342c",2.4);
        }
        line(ctx,water.edge(.5),"#fff5b4",3);
      });
    });
    polygon(ctx,water.outline,null,"#13382dbe",3);
  };
}
