import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { drag } from "../../shared/math/tasks/drag.js";
import { shower } from "../../shared/math/models/rain.js";
import { beech,rainfall } from "../../shared/math/material/rain.js";
import { label,box } from "../../shared/math/view/draw.js";

const edges=[[313,140],[526,112]];
const rain=shower({edges});
const forest=beech(edges);
const pos=n=>80+10*n;
const place=x=>x<240?"Unter den Blättern":edges.some(([edge])=>Math.abs(x-edge)<=54)?
  x>498?"Am äußeren Blattrand":"Unter der Blattspitze":x>580?"Im Freien":"Zwischen den Blattspitzen";
function describe({point=23}){
  const x=pos(point),n=rain.catchment(x);
  return place(x)+". Hier wären es in acht Sekunden "+(n===1?"eine Portion Wasser":n+" Portionen Wasser")+". "+
    (n<=3?"Wo fallen die dicken Tropfen?":n>=32?"Wohin läuft das Wasser vom Blatt?":"Wie viel fängst du am Blattrand auf?");
}
const slide=instrument({ambient:true,paper:"dusk",describe,
 controls:[{key:"point",label:"Messort",start:23,min:0,max:60,format:n=>"Ort "+(n+1),duration:.16}],
 paint({ctx,m,model}){
   const t=m.reduced?rain.seconds:Math.min(rain.seconds,m.t%(rain.seconds+1.6));
   const x=pos(model.positions.point);
   forest(ctx);rainfall(ctx,rain,x,t);
   box(ctx,574,18,162,63,"#0d3338da",26);
   label(ctx,Math.floor(t)+" von 8 s",655,48,{color:"#fff9dc",size:29});
   box(ctx,x-59,223,118,46,"#0c3033e6",21);
   label(ctx,rain.catchment(x,54,t),x,246,{color:"#ffeda5",size:31,face:"Fraunces"});
 }});
observe({lead:"Die Erde duftet. Ziehe die Schale unter der Buche entlang. An jedem Ort siehst du denselben Regen im Modell. Nach acht Sekunden beginnt er von vorn.",
 comment:describe,widget:drag(slide,{toValue:x=>(x-80)/10})});
