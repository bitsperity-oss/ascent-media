import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { storage } from "../../shared/math/models/storage.js";
import { greenhouse,rainfallOverRoof } from "../../shared/math/material/greenhouse.js";
import { oakTank,supplyPipe } from "../../shared/math/material/oak-tank.js";
import { label,line,box,group } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { frond } from "../../shared/math/material/botany.js";

const garden=greenhouse(),sky=landscape();
const tanks=[6,12].map((area,i)=>{
  const radius=Math.sqrt(area/Math.PI)*78;
  return {x:[183,536][i],radius,drum:oakTank(radius,234,i+73),model:storage({area,rate:1.5,capacity:3*area})};
});
function pair(ctx,t,amount,stream,band=0){
  const ends=tanks.map(({x,radius})=>x-radius*.23);
  supplyPipe(ctx,[[ends[0],64],[ends[0],45],[ends[1],45],[ends[1],64]]);
  for(const {x,model,drum} of tanks){
    const fill=model.at(amount).level.div(30).number();
    drum(ctx,{x,y:340,time:t,stream,fill,band});
  }
}
function outside({ctx,m}){
  const r=m.range(1,9),time=m.reduced?0:m.t;
  const [x,y,z]=m.at(track([0,[380,200,1]],[9,[345,167,1.3]],[19,[506,242,1.45]]));
  group(ctx,{sx:z,x:Math.max(760-760*z,380-x*z),y:200-y*z},()=>{
    garden(ctx);
    box(ctx,0,0,760,400,"rgba(25,57,59,"+(.29*r)+")");
    rainfallOverRoof(ctx,time,r);
    supplyPipe(ctx,[[460,173],[460,194],[577,194],[577,205]]);
    group(ctx,{x:406,y:185,sx:.45},()=>pair(ctx,time,0,0));
  });
}
function close({ctx,m}){
  const time=m.reduced?0:m.t,duration=m.range(6,40,linear);
  const minutes=10*duration;
  const stream=m.range(4,6)-m.range(40,42),band=m.range(13,20);
  sky(ctx,760,400,"lake",292);
  box(ctx,0,0,760,400,"#183c4273");
  for(let i=0;i<100;i++){
    const x=(i*83)%769,y=(i*58+time*300)%440-18;
    group(ctx,{opacity:1-m.range(28,41)},()=>line(ctx,[[x,y],[x-3,y+15]],"#fff2d285",1.3));
  }
  box(ctx,0,279,760,121,"#345d48");
  supplyPipe(ctx,[[371,-12],[371,45]]);
  pair(ctx,time,minutes.toFixed(5),stream,band);
  for(const [x,a] of [[-36,-1.15],[776,-2.14]])frond(ctx,x,406,172,a,673);
  group(ctx,{opacity:m.range(23,28)},()=>{
    for(const {x} of tanks){
      box(ctx,x-69,352,138,39,"#173932",14);
      label(ctx,(1.5*minutes).toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})+" l",x,372,
        {color:"#fff8c4",size:26});
    }
  });
  group(ctx,{opacity:m.range(41,46)},()=>{
    for(const i of [0,1]){
      const y=340-[195,97.5][i];
      line(ctx,[[i?383:291,y],[i?315:383,y]],"#fff9b8",2.5,[7,5]);
    }
  });
}
sequence([
 {paper:"meadow",paint:outside,lines:[
   [0,"Wochenlang lagen die Scheiben trocken in der Sonne. Hörst du in Gedanken die ersten Tropfen?"],
   [8,"Du kennst die Rinne am Gewächshaus. Diesmal führt sie zu zwei leeren Fässern."],
   [15,"Wir teilen das gesammelte Wasser genau zur Hälfte. Ein Fass ist breiter. Beide stehen eben und sind gleich hoch."]
 ]},
 {paper:"dusk",paint:close,lines:[
   [22,"Blicke auf die zwei Messlatten. Auf welcher Seite wird das Wasser zuerst die Mitte erreichen?"],
   [29,"Das Wasser läuft. Zwei gleich starke Ströme, gleichzeitig gestartet. Im Film vergeht die Füllzeit schneller."],
   [37,"Eine schmale Lichtspur folgt jedem Wasserstand. Links steigt die Spur schneller. Bekommt dieses Fass mehr Wasser?"],
   [46,"Die kleinen Anzeigen zählen die angekommenen Liter. Sie stimmen in jedem Augenblick überein."],
   [55,"Denk dir in jedes Fass eine einen Zentimeter hohe Schicht. Welche Schicht müsste mehr Tropfen aufnehmen?"],
   [63,"Die Rinne ist leer. Beide Fässer haben fünfzehn Liter aufgenommen. Die Spuren stehen jetzt still."],
   [70,"Links steht das Wasser doppelt so hoch. Wie passen gleiche Literzahlen dazu?"]
 ]}
],{cover:60});
