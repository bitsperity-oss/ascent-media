import { random } from "../core/numbers.js";
import { dot,box,arrow,label,line,polygon,group } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { landscape } from "../material/valley.js";
import { grain } from "../material/fibre.js";
import { pebble } from "../material/stone.js";
import { frond } from "../material/botany.js";
import { decimal } from "../view/plot.js";

// Cross-section from the surface down. Texture stays in world space.
// The moving water boundary, its outline and the depth arrow sample
// the same profile. This is a geometric comparison, not fluid dynamics.
export function depthSection(level,maxDepth,{seed=734}={}){
  const rand=random(seed),sky=landscape(),water=107,s=223/maxDepth;
  const a=level.lo.number(),b=level.hi.number(),x=t=>77+595*(t-a)/(b-a);
  const base=layer(760,400,ctx=>{
    sky(ctx,760,148,"lake",seed);
    box(ctx,0,water,760,400-water,gradient(ctx.createLinearGradient(0,water,95,400),
      "#c28b56","#654329","#3d2c22","#231a14"));
    for(let i=0;i<3200;i++){
      const X=rand()*760,Y=water+rand()*300;
      if(i<1100)pebble(ctx,i%10,X,Y,3+rand()**3*16);
      else dot(ctx,X,Y,.8+rand()*2.2,i%2?"#ffe29074":"#180f0d7c");
    }
    for(let i=0;i<99;i++){
      const X=i%2?70*rand():694+66*rand();
      pebble(ctx,i%10,X,water-5+22*rand(),3+rand()*25);
    }
    for(const [x,a,k] of [[-13,-.97,74],[4,-.79,102],[749,-2.16,71],[791,-2.67,126]])
      frond(ctx,x,123,k,a,seed+7);
    grain(ctx,16,seed);
  },1.8);
  const shine=Array.from({length:104},()=>[rand()*630+56,water+rand()*250,6+rand()*54]);
  return (ctx,p,time,{flat=0,position,guide=0,outline=0,readout=true,caption=""}={})=>{
    ctx.drawImage(base,0,0,760,400);
    const section=level.at(Number(flat.toFixed(5))),y=value=>water+s*value;
    const points=fn=>Array.from({length:901},(_,i)=>{
      const t=a+(b-a)*i/900;
      return [x(t),y(fn(t))];
    });
    const shore=points(section.value);
    const edge=[[x(a),water],...shore,[x(b),water]];
    group(ctx,{},()=>{
      polygon(ctx,edge,gradient(ctx.createLinearGradient(0,water,0,y(maxDepth)),
        "#97ece2","#2f94a2","#13546c","#122e42"));
      ctx.clip();
      for(const [u,v,d] of shine){
        const l=u+10*Math.sin(.64*time+v);
        line(ctx,[[l,v],[l+d,v]],"#cefdee57",1.3);
      }
      for(let j=0;j<20;j++){
        const X=x(a)+(j+.35)*31;
        polygon(ctx,[[X,water],[X+8+15*Math.sin(j+time*.27),water],[X-71,380]],"#ffffda12");
      }
    });
    line(ctx,edge,"#312c23",5);
    line(ctx,edge,"#ffdda0",2.4);
    line(ctx,[[x(a),water],[x(b),water]],"#eafff5",4.4);
    if(outline)group(ctx,{opacity:outline},()=>{
      const initial=points(level.at(0).value);
      line(ctx,initial,"#152f37",5,[8,7]);
      line(ctx,initial,"#fff4c9",2.7,[8,7]);
    });
    if(guide)group(ctx,{opacity:guide},()=>{
      const Y=y(level.mean.number());
      line(ctx,[[x(a)-23,Y],[x(b)+18,Y]],"#0c2836",7,[11,6]);
      line(ctx,[[x(a)-23,Y],[x(b)+18,Y]],"#fcf293",3.7,[11,6]);
    });
    if(position!==undefined){
      const X=x(position),h=section.value(position),Y=y(h);
      arrow(ctx,[X,water],[X,Y],"#113747",5.5,17);
      dot(ctx,X,water,6,"#fff4bd","#143445",2);
      if(readout){
        const u=Math.max(189,Math.min(562,X));
        box(ctx,u-138,39,276,51,"#152e32f2",16);
        label(ctx,"x ≈ "+decimal(position,2)+" m     "+decimal(h,2)+" m tief",u,65,
          {color:"#fff5d6",size:23,max:248});
      }
    }else{
      line(ctx,[[x(a),86],[x(b),86]],"#173d3a",3.3);
      for(const t of [a,b])line(ctx,[[x(t),75],[x(t),97]],"#173d3a",3.3);
      box(ctx,282,50,194,44,"#16393c",13);
      label(ctx,decimal(b-a)+" m breit",379,72,{size:25,color:"#fff2d6"});
    }
    if(caption){
      box(ctx,132,338,496,50,"#102d31ed",13);
      label(ctx,caption,380,363,{size:25,max:455,color:"#fff0c4"});
    }
  };
}
