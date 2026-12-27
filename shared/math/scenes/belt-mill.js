import { millwheel } from "../material/wheel.js";
import { mirrorWater } from "../material/mirror.js";
import { landscape } from "../material/valley.js";
import { openBelt } from "../models/belt.js";
import { beltLayer,pulley } from "../view/belt.js";
import { line,box,label,dot } from "../view/draw.js";
import { decimal } from "../view/plot.js";

export function beltMill(){
  const wheel=millwheel(72),other=millwheel(102),sky=landscape(),water=mirrorWater({bank:330});
  const drive=openBelt(163,188,306,84,42),belt=beltLayer(drive);
  const x=drive.x,u=x+drive.d,y=drive.y;
  function paint(ctx,t,{time=0,show=true,caption=true}={}){
    const {first,second,travel}=drive.at(t),pin=[u+61*Math.cos(second),y-61*Math.sin(second)];
    water(ctx,c=>{
      sky(c,760,409,"autumn",255);
      for(const a of [x,u]){
        for(const z of [-1,1]){
          line(c,[[a,y],[a+z*79,334]],"#37201d",20);
          line(c,[[a,y],[a+z*79,334]],"#804627",12);
          line(c,[[a-4,y],[a-4+z*79,334]],"#e2ad55",2);
        }
      }
      wheel(c,x,y,119,first);
      other(c,u,y,65,second);
      pulley(c,x,y,drive.R,first);
      pulley(c,u,y,drive.r,second);
      belt(c,travel);
      for(const [a,R,angle,ink] of [[x,103,first,"#fbd056"],[u,61,second,"#87f8d8"]]){
        const end=[a+R*Math.cos(angle),y-R*Math.sin(angle)];
        line(c,[[a,y],end],"#192827",8);
        line(c,[[a,y],end],ink,4.7);
        dot(c,...end,8,ink,"#162a27",2.4);
      }
    },{time,tint:"#195453",wave:.8,opacity:.73});
    const stamp=(x,y,text,ink,w)=>{
      box(ctx,x-w/2,y-20,w,40,"#102d2ff7",14,"#d9b469");
      label(ctx,text,x,y,{size:22,color:ink,max:w-13});
    };
    if(caption){
      stamp(x,24,"x ≈ "+decimal(first,3),"#ffdc86",181);
      stamp(u,71,"u ≈ "+decimal(second,3),"#a1f7e3",178);
    }
    if(!show)return;
    box(ctx,574,85,155,205,"#193637f3",16,"#fee491");
    for(const i of [-1,0,1]){
      const z=y-i*61;
      line(ctx,[[592,z],[680,z]],"#fff2d6a5",2.4);
      label(ctx,decimal(i),704,z,{size:23,color:"#fff2d6"});
    }
    line(ctx,[[653,y],[653,pin[1]]],"#a4f9e3",10);
    line(ctx,[pin,[653,pin[1]]],"#0b292c",5);
    line(ctx,[pin,[653,pin[1]]],"#fffecc",2.1,[7,5]);
    dot(ctx,653,pin[1],7,"#ffdf84","#173937",2);
    stamp(642,318,"sin u ≈ "+decimal(Math.sin(second),3),"#fffcdd",206);
  }
  return {drive,paint};
}
