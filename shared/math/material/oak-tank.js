import { clamp } from "../core/numbers.js";
import { group,line,box } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { staff } from "./staff.js";
import { rings } from "./ripple.js";
import { grain } from "./fibre.js";

// The shell is cached per radius and height. Its sight glass and staff use
// exactly the same distance from the bottom. Height never scales with radius.
export function oakTank(radius,height,seed=218){
  const r=radius,h=height,a=.14*r;
  const wood=layer(2*r+28,h+2*a+24,g=>{
    g.translate(r+14,h+a+12);
    const drum=gradient(g.createLinearGradient(-r,0,r,0),"#583320","#ac6034","#fbc175","#b46934","#71391a","#41281d");
    box(g,-r,-h,2*r,h,drum);
    ellipse(g,0,0,r,a);g.fillStyle=drum;g.fill();
    for(let i=1;i<13;i++){
      const d=Math.PI*i/13,x=r*Math.cos(d);
      line(g,[[x,-h],[x,a*Math.sin(d)]],"#4d2819b9",1.9);
      line(g,[[x+2,-h],[x+2,a*Math.sin(d)]],"#ffca8536",1.5);
    }
    for(const k of [.1,.82]){
      const arc=Array.from({length:41},(_,i)=>[r*Math.cos(Math.PI*i/40),a*Math.sin(Math.PI*i/40)-h*k]);
      for(const [color,width] of [["#d6b985",h*.086],["#34493e",h*.072]])line(g,arc,color,width);
      line(g,arc.slice(17,30),"#91a79488",h*.052);
    }
    ellipse(g,0,-h,r,a);
    g.fillStyle="#22332f";g.fill();g.strokeStyle="#d49b5c";g.lineWidth=5;g.stroke();
    grain(g,13,seed);
  },1.65);
  return (ctx,{x,y,fill=0,stream=0,time=0,band=0,ticks,staffWidth=Math.min(48,r*.46)}={})=>{
    const level=clamp(fill)*h,center=-.23*r;
    group(ctx,{x,y},()=>{
      ellipse(ctx,0,3,r*1.14,a*1.5);ctx.fillStyle="#14241e55";ctx.fill();
      ctx.drawImage(wood,-r-14,-h-a-12,2*r+28,h+2*a+24);
      const left=center-.24*r,w=.48*r;
      box(ctx,left-3,-h-3,w+6,h+6,"#18302f",5,"#f0c07f");
      if(level>0)box(ctx,left,-level,w,level,gradient(ctx.createLinearGradient(0,-level,0,0),"#95f2d6","#3bafaf","#216385"),2);
      line(ctx,[[left+5,-h+6],[left+5,-4]],"#e6fff950",3.1);
      const gauge=()=>staff(ctx,{x:.38*r,y:0,height:h,w:staffWidth,ticks:ticks??Array.from({length:11},(_,i)=>[i*h/10,null])});
      const numbered=ticks?.some(([,value])=>value!=null);
      if(!numbered)gauge();
      group(ctx,{opacity:band},()=>{
        for(const [size,color] of [[17,"#f8ff932c"],[8,"#ffed9777"],[3,"#fff9b8"]]){
          line(ctx,[[-r,-level],[r,-level]],color,size);
        }
      });
      if(numbered)gauge();
      line(ctx,[[left,-level],[left+w,-level]],"#efffdf",3.4);
      group(ctx,{opacity:stream},()=>{
        const x=-r*.23;
        line(ctx,[[x,-h-42],[x,-h]],"#379698",9);
        line(ctx,[[x-2,-h-42],[x-2,-h]],"#cefff5",3);
        rings(ctx,x,-h,r*.46,time%2.1,{aspect:.21,duration:1});
      });
    });
  };
}
export function supplyPipe(ctx,points){
  for(const [ink,width] of [["#4a2d1f",16],["#b46e3b",12],["#f2ba74",3]])line(ctx,points,ink,width);
}
