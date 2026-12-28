import { group,dot,box,label,line,polygon,arrow } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { mountainAir } from "../material/valley.js";
import { pebble } from "../material/stone.js";
import { grain } from "../material/fibre.js";
import { random } from "../core/numbers.js";
import { readRegion } from "../view/reading.js";
import { decimal } from "../view/plot.js";

export const ice=98,unit=50;
export const coordinate=(depth,level=3)=>depth-level;
export const signed=n=>(n>0?"+":"")+decimal(n,1);
let backdrop;
function water(ctx){
  if(!backdrop)backdrop=layer(760,400,c=>{
    const rand=random(715);
    mountainAir(c,760,122,"lake",9);
    c.fillStyle=gradient(c.createLinearGradient(0,ice,0,390),"#52999a","#205771","#123d53","#112b3f");
    c.fillRect(0,ice,760,400-ice);
    for(let i=0;i<18;i++){
      const x=760*rand();
      polygon(c,[[x,ice],[x+42*rand(),ice],[x-85,390],[x-184,390]],"#ffffff09");
    }
    for(let i=0;i<60;i++){
      const u=rand()*760;
      ellipse(c,u,ice+8+rand()*12,rand()*60,2);
      c.fillStyle="#beefee35";c.fill();
    }
    polygon(c,[[0,334],[61,337],[148,343],[316,357],[490,341],[625,338],[760,308],[760,400],[0,400]],"#1b383b");
    polygon(c,[[760,228],[667,247],[579,254],[498,270],[462,281],[528,302],[571,312],[582,349],[760,363]],"#35494a");
    line(c,[[759,225],[672,246],[579,254],[498,270],[462,281]],"#629691",4);
    for(let i=0;i<28;i++){
      const x=rand()*768;
      pebble(c,i,x,355+rand()*40,10+rand()*14);
    }
    box(c,0,ice-8,760,12,"#dff6f3");
    for(let i=0;i<64;i++){
      const x=rand()*760;
      polygon(c,[[x,95],[x+26,95],[x+13,94+rand()*14]],"#ddf9ffd9");
    }
    grain(c,9,853);
  },1.65);
  ctx.drawImage(backdrop,0,0,760,400);
}
export function lake({ctx,m,model}){
  const {depth=0,level=3,origin=true,show=true,caption=true,measure=false}=model;
  const y=d=>ice+d*unit;
  water(ctx);
  const rand=random(911);
  for(let i=0;i<52;i++){
    const x=180+rand()*574,v=(rand()*207+(m.reduced?0:m.t*4))%207;
    dot(ctx,x,324-v,1.3+2*rand(),null,"#deffff55",1.3);
  }
  pebble(ctx,12,551,y(level),34);
  dot(ctx,551,y(level),5,"#f9d488");
  if(!origin)return;
  if(caption)readRegion(ctx,48,65,show?390:131,314);
  box(ctx,54,70,113,303,"#132f38eb",14);
  for(let i=0;i<=5;i++){
    const v=y(i);
    line(ctx,[[133,v],[161,v]],"#e7f6f1",3);
    label(ctx,signed(coordinate(depth,i)),108,v,{size:25,color:"#fffbea",align:"right"});
    if(i===5)continue;
    line(ctx,[[147,v+unit/2],[161,v+unit/2]],"#dcefea",2);
  }
  const u=y(depth),v=y(level);
  line(ctx,[[131,u],[704,u]],"#ffbe6e",3,[6,6]);
  box(ctx,657,u-20,84,40,"#563317",15);
  label(ctx,"0 m",699,u,{size:25,color:"#ffedcb"});
  if(show){
    line(ctx,[[161,v],[548,v]],"#e1fffe",2,[8,7]);
    box(ctx,239,v-26,147,51,"#eff9ec",17);
    label(ctx,signed(coordinate(depth,level))+" m",312,v,{color:"#163949",face:"Fraunces",size:32});
  }
  if(measure&&depth!==level){
    arrow(ctx,[418,u],[418,v],"#ffdc8a",4,15);
    line(ctx,[[406,u],[431,u]],"#ffdc8a",4);
  }
  if(caption){
    box(ctx,22,17,273,39,"#173e41cf",15);
    label(ctx,"Nach oben positiv",158,37,{size:23,color:"#fff7e2"});
  }
}
