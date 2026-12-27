import { spaceFrame } from "../models/space-frame.js";
import { layer,gradient } from "../view/surface.js";
import { group,line,dot,label,box } from "../view/draw.js";
import { landscape,pine } from "../material/valley.js";
import { mirrorWater } from "../material/mirror.js";
import { hemp,stanchions } from "../material/hemp.js";
import { boards } from "../material/jetty.js";
import { tern } from "../material/tern.js";
import { staff } from "../material/staff.js";

// Orthographic elevation. The timber, the graduations and the free surface
// all use the same height datum. Shift a square reflection buffer with the
// moving waterline so a metre in the reflection remains exactly one metre.
export function gaugeCrossing({clearance=3,seed=521}={}){
  if(!(clearance>=2.4&&clearance<=3.35))throw RangeError("Brückenhöhe außerhalb des Ausschnitts");
  const y=h=>383-70*h,under=y(clearance),anchor=under-91;
  const ticks=Array.from({length:17},(_,i)=>[i*17.5,i%4?null:i/4]);
  const water=mirrorWater({height:800,bank:400,seed});
  const sky=landscape(),post=stanchions(seed),deck=boards(768,24,{planks:2,seed:seed+1});
  const ridge=layer(760,400,g=>{
    sky(g,760,310,"dawn",seed);
    box(g,0,310,760,90,"#173d38");
    for(const [x,h] of [[48,222],[-8,274],[730,219],[773,307]])pine(g,x,292,h,"#153d35",x+seed);
    const posts=[-76,144,377,614,837];
    for(let i=1;i<posts.length;i++){
      const left=posts[i-1],len=posts[i]-left;
      const at=t=>[left+t*len,anchor+113*t*(1-t)];
      for(let j=1;j<10;j++){
        const [x,a]=at(j/10);
        line(g,[[x,a],[x,under-17]],"#59361f",2.4);
        line(g,[[x+1.4,a],[x+1.4,under-17]],"#e5af67",1);
      }
      hemp(g,at,{width:5.5,count:42});
    }
    for(const x of posts.slice(1,-1)){
      const pier=x!==377;
      post(g,[x,pier?400:under-9],[x,anchor],{w:pier?29:19});
      if(pier)box(g,x-14,under,28,186,gradient(g.createLinearGradient(0,under,0,under+86),"#2b1d16be","#2841353d"));
    }
    deck(g,-4,under-24);
    for(let x=14;x<760;x+=33){
      line(g,[[x,under-24],[x+28,under-24]],"#ffe6af",2.8);
      for(const depth of [6,17])dot(g,x+14,under-depth,1.7,"#452716");
    }
    line(g,[[0,under-1],[760,under-1]],"#4e2716",2);
  },1.65);
  const c=spaceFrame({target:[0,0,0],center:[380,48],unit:41,yaw:.13,pitch:.29});
  function draw(ctx,h,{time=0,badge="",mark=false,scale=true}={}){
    if(!(h>=1.15&&h<=4))throw RangeError("Pegel außerhalb des Ausschnitts");
    const level=y(h);
    group(ctx,{y:level-400},()=>water(ctx,g=>group(g,{y:400-level},()=>{
      box(g,0,-300,760,302,gradient(g.createLinearGradient(0,-300,0,0),"#4c8692","#b5cbc7"));
      g.drawImage(ridge,0,0,760,400);
      const x=-7.2+time*2.7;
      if(x<11)tern(g,c,[x,0,.24*Math.sin(time*1.6)],[1,0,0],{phase:time*11,span:1.55});
    }),{time,tint:"#165653",wave:.84,opacity:.64}));
    if(scale){
      staff(ctx,{x:117,y:y(0),height:280,w:77,ticks,size:24});
      box(ctx,78,level,78,400-level,"#084a585f");
      for(const [a,b] of [[45,104],[155,202]]){
        line(ctx,[[a,level],[b,level]],"#113333",5.5);
        line(ctx,[[a,level],[b,level]],"#fff2c2",2.6);
      }
    }
    if(mark){
      line(ctx,[[164,under],[591,under]],"#fac371",3,[10,6]);
      dot(ctx,377,under,7,"#ffe49e","#492516",3);
    }
    if(badge){
      box(ctx,318,322,409,57,"#102d2eea",8,"#fbd99d8f");
      label(ctx,badge,522,351,{size:28,max:384,color:"#ffefca"});
    }
  }
  return {draw,y,under};
}
