import { sequence } from "../../shared/math/stage/sequence.js";
import { alpineLake } from "../../shared/math/material/alpine-lake.js";
import { weatherDial,signedGauge } from "../../shared/math/view/weather-dial.js";
import { group } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const lake=alpineLake();
function dawn({ctx,m}){
  const t=m.t;
  lake(ctx,m.reduced?0:t,{shade:.83*(1-m.range(0,10))});
  const lift=m.range(16.6,18.3);
  const charts=m.range(18.3,19.6)-m.range(62,64.1);
  const leaving=1-m.range(64.2,68.6);
  const next=t>=42;
  const start=next?5:0,end=start-3;
  const path=next?m.range(47.7,51.8):m.range(30.4,34.6);
  const position=next?mix(start,end,path):end;
  const y=mix(247,102,lift);
  for(let i=0;i<2;i++){
    const u=m.stagger(i,1.8,6.4,1.65);
    const title=i?"seit gestern":"Luft heute";
    const value=i?"−3":next?path===1?"+2":null:"−3";
    group(ctx,{opacity:u*leaving,y:48*(1-u)},()=>{
      weatherDial(ctx,i?547:210,y,{title:t<12?"…":title,value,accent:i===1});
    });
  }
  if(charts>0)group(ctx,{opacity:charts},()=>{
    const arrow=t>=26;
    signedGauge(ctx,{start:arrow?start:undefined,end,point:t<19.7?undefined:position,amount:path,
      heading:arrow?undefined:"Stand der Lufttemperatur in °C",changeText:"−3 °C"});
  });
}
sequence([{paint:dawn,paper:"night",lines:[
  [0,"Am See wird es hell. Die Wetterstation auf dem Steg hat zwei Anzeigen."],
  [6,"Auf beiden steht minus drei. Messen die Geräte dasselbe? Schau auf die Beschriftung."],
  [16,"Links steht die Temperatur der Luft. Minus drei Grad Celsius. Auf der Skala ist das ein Punkt, drei Schritte links von null."],
  [26,"Rechts steht die Änderung seit gestern. Drei Grad kälter. Gestern waren es null Grad. Folge dem Pfeil bis zur heutigen Temperatur."],
  [36,"Die Zahl am Punkt und die Zahl am Pfeil stimmen hier überein. Das liegt am Start bei null."],
  [42,"Stell dir einen anderen Morgen vor. Gestern waren es fünf Grad. Die Luft ist wieder drei Grad kälter geworden."],
  [52,"Diesmal landen wir bei plus zwei Grad. Der Pfeil bedeutet immer noch minus drei, aber die Temperatur liegt jetzt über null.","5 + (−3) = 2"],
  [62,"Wenn du eine Zahl mit Vorzeichen siehst, frag dich zuerst, ob sie einen Stand oder eine Änderung beschreibt."]
]}],{cover:14});
