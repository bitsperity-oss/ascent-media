import { sequence } from "../../shared/math/stage/sequence.js";
import { landscape,pine } from "../../shared/math/material/valley.js";
import { cottage,lantern } from "../../shared/math/material/cottage.js";
import { group,dot,line,box } from "../../shared/math/view/draw.js";
import { segmentMarks,arc } from "../../shared/math/view/geometry.js";
import { circumcircle } from "../../shared/math/models/loci.js";
import { interpolate } from "../../shared/math/models/plane.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { polar } from "../../shared/math/models/geometry.js";

const dusk=landscape(),night=landscape();
const roofs=[[326,208],[552,325],[182,305]],homes=[[352,62],[532,278],[218,292]];
const {center,radius}=circumcircle(...homes);
const pulse=track([0,0],[20,0],[36,1,linear],[42,1],[49,1.26],[54,1]);
const colors=["#ffc56c","#8af2ca","#f6e5c4"];
function map({ctx,m,w,h}){
  const turn=m.range(12,21),dark=m.range(0,14);
  dusk(ctx,w,h,"autumn",31);
  group(ctx,{opacity:dark},()=>night(ctx,w,h,"night",31));
  group(ctx,{opacity:1-turn},()=>{
    for(const [x,y,size] of [[292,234,64],[122,335,116],[623,384,146],[595,352,90],[89,347,163]]){
      pine(ctx,x,y,size,"#0a1f2c",x);
    }
  });
  group(ctx,{opacity:turn},()=>{
    box(ctx,0,0,w,h,"#0d2b37f5");
    for(let j=0;j<30;j++)line(ctx,Array.from({length:88},(_,k)=>{
      const x=k*9;
      return [x,16*j-45+29*Math.sin(.014*x+j*.26)+13*Math.cos(.029*x+j*.19)];
    }),j%5?"#6bb6a01d":"#90d9c344",1.25);
  });
  const r=m.at(pulse)*radius;
  const connect=m.range(54,63);
  homes.forEach((point,i)=>{
    const anchor=interpolate(roofs[i],point,turn);
    const on=m.stagger(i,3,1,2.4);
    group(ctx,{opacity:1-turn*.82},()=>cottage(ctx,anchor,{light:on,size:(i===0?.8:1.28)-turn*.37}));
    lantern(ctx,anchor,37,"#ffe096",on);
    if(!r)return;
    const c=colors[i],alpha=1-m.range(58,65)*.78;
    group(ctx,{opacity:alpha},()=>{
      dot(ctx,...point,r,c+"0b",c+"1f",9);
      dot(ctx,...point,r,null,c,2.3);
    });
    const target=interpolate(point,center,m.stagger(i,2.2,54,2.1));
    line(ctx,[point,target],c,3);
    group(ctx,{opacity:m.stagger(i,2.2,56)},()=>segmentMarks(ctx,point,center,c,2,9));
  });
  const meet=m.range(35.9,37)-m.range(41,42)+m.range(53.8,55);
  lantern(ctx,center,50,"#ffe099",meet);
  group(ctx,{opacity:connect},()=>{
    arc(ctx,center,radius,-Math.PI/2,-Math.PI/2+Math.PI*2*m.range(61,67),"#ffdf95",2.5);
    dot(ctx,...polar(center,radius,-Math.PI/2+Math.PI*2*m.range(61,67)),3.6,"#fff2cd");
  });
}
sequence([{paper:"night",paint:map,lines:[
  [0,"Am Hang geht das erste Licht an."],
  [6,"Dann antworten zwei Fenster weiter unten im Tal."],
  [12,"Von oben bleibt von jedem Haus ein Punkt. Wir messen Luftlinien auf dem ebenen Plan."],
  [21,"Stell dir um jedes Licht einen Kreis vor. Alle drei Radien wachsen gleich schnell."],
  [30,"Such einen Ort, an dem alle drei Kreislinien zugleich ankommen."],
  [36,"Hier. Einen Augenblick lang liegt dieser Punkt auf allen drei Kreisen."],
  [42,"Wachsen die Kreise weiter, verlieren sie den gemeinsamen Treffpunkt."],
  [50,"Holen wir ihn zurück. Könnte hier ein Brunnen für alle stehen?"],
  [55,"Drei gleich lange Wege, wenn wir geradeaus gehen dürfen."],
  [62,"Jetzt ist der Brunnen selbst das Zentrum. Ein einziger Kreis erreicht alle drei Fenster."]
]}],{cover:38});
