import { forestTable } from "../material/bark.js";
import { quadrant } from "../material/quadrant.js";
import { group,dot,line,label,box,polygon } from "../view/draw.js";
import { gradient,layer } from "../view/surface.js";
import { arc } from "../view/geometry.js";
import { rad } from "../models/geometry.js";
import { polar } from "../models/rotation.js";
import { decimal } from "../view/plot.js";
import { grain } from "../material/fibre.js";

// The plate, the needle and the graduation share a single convention.
// Zero points east. Angles can cross zero, and may accumulate many turns.
export function angleDesk(seed=314){
  const desk=forestTable(),center=[209,200];
  const face=layer(760,400,ctx=>{
    desk(ctx);
    const [x,y]=center;
    group(ctx,{},()=>{
      ctx.shadowOffsetY=10;ctx.shadowColor="#140e0bbd";ctx.shadowBlur=27;
      dot(ctx,x,y,191,"#3c1b09");
      box(ctx,432,53,299,295,"#321c10",19);
    });
    dot(ctx,x,y,189,gradient(ctx.createRadialGradient(x+17,y-18,12,x,y,128),"#25594c","#1a403e","#112320"),"#d09858",3.9);
    for(let j=0;j<16;j++)group(ctx,{x,y,angle:j*Math.PI/8},()=>{
      const L=j%4===0?105:j%2===0?88:63;
      polygon(ctx,[[7,-15],[L,0],[7,15]],"#87d0b328","#97d8c64f",.9);
      polygon(ctx,[[7,-15],[L,0],[7,0]],"#defce927");
    });
    for(const r of [45,73,102,108])dot(ctx,x,y,r,null,"#d1e6bc96",1);
    box(ctx,432,51,299,291,gradient(ctx.createLinearGradient(420,41,724,347),
      "#ecd092","#fff8d8","#f5e1ad","#ffecbd"),17,"#60371c");
    box(ctx,442,61,279,271,null,11,"#927341");
    for(const u of [455,708])for(const v of [75,318]){
      dot(ctx,u,v,6,"#956333","#472d1f",1.3);
      line(ctx,[[u-3,v-3],[u+3,v+3]],"#fff2c7",1.8);
    }
    line(ctx,[[456,128],[708,128]],"#7354297c",1.6);
    grain(ctx,11,seed,2);
  },1.65);
  return function(ctx,degrees,{base,mark="Winkel",line1,line2,display=decimal(degrees,1)+"°",points=[]}={}){
    ctx.drawImage(face,0,0,760,400);
    if(base!==undefined){
      const span=degrees-base;
      arc(ctx,center,89,-rad(base),-rad(base+Math.sign(span)*Math.min(360,Math.abs(span))),"#a1e5d6",6);
    }
    for(const d of points){
      const [x,y]=polar(103,-rad(d));
      dot(ctx,center[0]+x,center[1]+y,6,"#ffdb87","#1e2b27",2);
    }
    quadrant(ctx,center,151,degrees,{start:0,end:360,step:30,size:18,reference:base,accent:"#b8341d"});
    label(ctx,mark,581,99,{size:31,max:231,face:"Fraunces",color:"#644122"});
    label(ctx,display,581,183,{size:52,weight:600,max:243,color:"#943d20"});
    if(line1)label(ctx,line1,581,248,{size:28,max:251,weight:600});
    if(line2)label(ctx,line2,581,292,{size:24,max:243});
  };
}
