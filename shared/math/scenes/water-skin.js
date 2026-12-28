import { darter } from "../material/darter.js";
import { mirrorWater } from "../material/mirror.js";
import { landscape } from "../material/valley.js";
import { rings } from "../material/ripple.js";
import { flightRig,overWater } from "../models/dragonfly-flight.js";
import { spaceFrame } from "../models/space-frame.js";
import { track } from "../core/motion.js";
import { group,dot,line,label,box,polygon } from "../view/draw.js";
import { ellipse,gradient,layer } from "../view/surface.js";
import { random } from "../core/numbers.js";

function sedges(seed){
  const rand=random(seed);
  return layer(760,400,ctx=>{
    for(const dir of [-1,1]){
      const x=dir>0?731:21;
      for(let j=0;j<20;j++){
        const a=x+rand()*74-30,b=404+rand()*25,h=50+rand()**2*255;
        const bend=(rand()-.72)*137*dir;
        const pt=(t,w=0)=>[a+Math.sin(t*1.35)*bend+w,b-h*t];
        const shade=gradient(ctx.createLinearGradient(a,b,a,b-h),"#102e2e","#41674a","#9baf61");
        polygon(ctx,[pt(0,-6),pt(.46,-4.8),pt(.75,-2.8),pt(1),pt(.6,3),pt(.35,6),pt(0,5)],shade);
        line(ctx,[pt(0),pt(.4),pt(.77),pt(1)],"#d5da9445",1.3);
      }
      for(let i=0;i<3;i++){
        const u=(dir>0?662:93)+rand()*101-53,y=165+rand()*124;
        line(ctx,[[x,400],[u+dir*11,y+68],[u,y-43]],"#5b6d38",3.1);
        line(ctx,[[u+dir*8,y+43],[u,y-18]],"#372a21",10.6);
        line(ctx,[[u+dir*8-2,y+41],[u-2,y-18]],"#b9783f",4.1);
      }
    }
    for(let i=0;i<52;i++){
      const x=(i%2?705:73)+(rand()-.5)*208,y=300+rand()*119,r=6+rand()*24;
      ellipse(ctx,x,y,r,.22*r);ctx.fillStyle=i%3?"#476745":"#7e9053";ctx.fill();
      line(ctx,[[x-r*.72,y-r*.08],[x+.34*r,y-r*.12]],"#ffe29461",1.5);
    }
  },1.7);
}
const turn=track([0,.53],[16,-.32],[26,.34],[40,-.64],[54,.24],[69,-.42]);
export function waterSkin(seed=115){
  const pool=mirrorWater({bank:113,seed}),air=landscape(),wing=darter(),edge=sedges(seed);
  return function(ctx,p,m){
    const t=m.t,h=overWater(t,m.reduced),time=m.reduced?0:t;
    const c=spaceFrame({target:[0,0,0],center:[339,204],pitch:.22,yaw:0,unit:170/(1.59+h.tail[2])});
    const rig=flightRig(h.tail,{yaw:m.at(turn),phase:time*8.46+.47});
    pool(ctx,g=>air(g,760,113,"dawn",seed),{time,tint:"#27716c",opacity:.54,wave:.42});
    box(ctx,0,113,760,287,gradient(ctx.createLinearGradient(0,113,0,400),"#4c998751","#164a5a55","#112c36ac"));
    const rand=random(813);
    for(let j=0;j<115;j++){
      const x=rand()*760,y=116+rand()*284,u=rand();
      dot(ctx,x+3*Math.sin(time*.7+x),y,1.3*u,"#ffeeab9e");
      line(ctx,[[x-9*u,y],[x+10*u,y]],"#fff2cc33",.86);
    }
    const a=c.project(h.tail),b=c.project(h.mirror),foot=c.project(h.foot);
    group(ctx,{opacity:.67},()=>wing(ctx,c,rig,{mirror:true}));
    if(h.ring!==null){
      const r=m.reduced?2.45:h.ring;
      const center=c.project([0,0,0]);
      group(ctx,{opacity:1-m.range(47,51)},()=>{
        rings(ctx,...center,221,r,{aspect:Math.sin(.22),duration:6.7,color:"#fff2c6"});
        if(h.ring<.48)dot(ctx,...center,5,"#fff4c4");
      });
    }
    wing(ctx,c,rig);
    ctx.drawImage(edge,0,0,760,400);
    const guide=m.range(9,14)*(1-m.range(26,32))+m.range(48,52)*(1-m.range(61,67));
    group(ctx,{opacity:guide},()=>{
      line(ctx,[[a[0]-75,foot[1]],[a[0]+74,foot[1]]],"#e9fff0a8",1.9,[6,6]);
      line(ctx,[a,b],"#ffdc83",2.5);
      dot(ctx,...foot,4.6,"#fffce2","#194848",1.9);
      for(const [i,Q] of [a,b].entries()){
        const y=(Q[1]+foot[1])/2;
        line(ctx,[[Q[0]-7,y],[Q[0]+7,y]],"#ffe1aa",3.2);
        dot(ctx,...Q,5.2,"#ffca73","#61391d",1.6);
        if(t>48)label(ctx,i?"−h":"+h",Q[0]-33,y,{size:23,color:p.ink,halo:"#193f40"});
      }
    });
  };
}
