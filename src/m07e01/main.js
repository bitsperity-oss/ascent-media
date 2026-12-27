import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { vessel } from "../../shared/math/models/water.js";
import { glass } from "../../shared/math/view/vessel.js";
import { group,label,line,box,polygon } from "../../shared/math/view/draw.js";
import { ellipse,layer } from "../../shared/math/view/surface.js";
import { rings } from "../../shared/math/material/ripple.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { linen } from "../../shared/math/material/cloth.js";
import { wood } from "../../shared/math/material/wood.js";
import { clamp,mix } from "../../shared/math/core/numbers.js";

const counter=layer(760,400,ctx=>{
  mountainAir(ctx,760,270,"dawn",29);
  ctx.save();
  ctx.translate(0,261);
  wood(ctx,760,139,112);
  ctx.restore();
  for(const x of [211,549]){
    ellipse(ctx,x-8,322,135,27);ctx.fillStyle="#44261060";ctx.fill();
  }
},1.7);
function chip(ctx,x,y,t){
  group(ctx,{x,y,angle:.03*Math.sin(1.7*t)},()=>{
    polygon(ctx,[[-61,-8],[-44,-15],[-25,-11],[8,-16],[45,-12],[65,-4],[52,6],[24,9],[-52,5]],"#794128","#52321b",2);
    polygon(ctx,[[-61,-8],[-44,-15],[-25,-11],[8,-16],[45,-12],[65,-4],[30,-1],[-28,-4]],"#cc8c54");
    for(let i=0;i<8;i++){
      const n=-43+11*i;
      line(ctx,[[n,-8+3*Math.sin(i)],[n+12,-9+2*Math.cos(i)]],"#613620",2);
      line(ctx,[[n,1],[n+6,3]],"#ebaa74",1.3);
    }
    line(ctx,[[-45,-15],[-27,-11],[8,-16],[45,-12]],"#ffe3a2",2);
  });
}
const shape=vessel("cylinder",107,227),bottom=316;
function view({ctx,m,model}){
  const {left,lift}=model.positions;
  ctx.drawImage(counter,0,0,760,400);
  linen(ctx,760,344,m.t,{y:32});
  for(const [i,x] of [211,549].entries()){
    const n=i?100-left:left;
    const displaced=i?0:1.6*clamp(n/4)*clamp(1-10*lift);
    const volume=shape.capacity*(n+displaced)/110;
    glass(ctx,{model:shape,x,y:bottom,height:227,volume,edge:"#143d42"});
    const y=bottom-shape.level(volume);
    if(n>0)rings(ctx,x,y,93,m.t%4.5,{aspect:.185,color:"#fffee8ad"});
    if(!i){
      const z=mix(Math.min(309,y-1),47,lift);
      line(ctx,[[x+2,-4],[x+2,z-9]],"#744725",2.4);
      line(ctx,[[x+4,-4],[x+4,z-9]],"#ffe7aa",1.2);
      chip(ctx,x,z,m.t);
    }
    box(ctx,x-111,340,222,48,"#16382eeb",24);
    label(ctx,(i?1000-Math.round(left*10):Math.round(left*10))+" ml",x,364,{size:31,color:"#fffbea"});
  }
}
function caption({left=65,lift=0}){
  return left+" % links, "+(100-left)+" % rechts. "+(lift?"Die Rinde ist draußen.":"Die Rinde zählt nicht zum Wasser.")+" Zusammen bleibt es ein Liter.";
}
observe({lead:"Verteile einen Liter. Heb die Rinde an und beobachte das linke Glas.",
 widget:instrument({ambient:true,paint:view,paper:"meadow",describe:caption,
   controls:[{key:"left",start:65,min:0,max:100,label:"Anteil links",format:n=>n+" %",duration:.44},
     {key:"lift",start:0,toggle:n=>n?"Rinde absenken":"Rinde anheben",duration:1.25}]}),
 comment:caption});
