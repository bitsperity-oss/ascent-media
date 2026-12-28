import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { bloom } from "../../shared/math/material/flower.js";
import { line,label,dot,group,box,polygon } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { period } from "../../shared/math/models/groups.js";
import { whole } from "../../shared/math/tasks/natural.js";

const meet=period(12,18);
const flowers=reveal({paper:"dusk",alt:"Beide Blüten öffnen sich bei null. Die helle alle zwölf, die rote alle achtzehn Stunden.",
  explain:"Die erste Zeitreihe führt von null über zwölf zu vierundzwanzig Stunden. Die zweite beginnt mit null und achtzehn Stunden.",
  paint({ctx,p,m,model}) {
    for(const [j,n] of [12,18].entries()){
      const k=m.range(.42*j,.83+.64*j);
      const x=202+j*356*(1-k)-108*k,y=175-95*k+j*181*k;
      const color=j?"poppy":"pearl";
      bloom(ctx,x,y,135-73*k,{color,n:j?7:15,rotation:j*.4});
      label(ctx,n+" h",x,y+168-82*k,{size:31,color:p.ink,face:"Fraunces"});
      group(ctx,{opacity:m.range(1.47,1.68)},()=>{
        const v=90+j*181;
        line(ctx,[[212,v],[689,v]],p.ink,2);
        for(let t=0;t<=36;t+=6){
          const u=223+12*t;
          dot(ctx,u,v,3,p.ink);
          if(t%n===0&&t<=(model.done?36:24)){
            group(ctx,{opacity:m.stagger(t/6,.14,1.65,.4)},()=>{
              bloom(ctx,u,v,28,{color,n:j?7:15});
              label(ctx,t,u,v+53,{size:27,color:p.ink});
            });
          }
        }
      });
    }
  }});
// The lamps glow steadily. Only the marks on the time line count flashes.
const shore=landscape();
function lamp(ctx,x,stripes,light){
  for(let i=0;i<4;i++){
    const y=214-27*i,r=23-3*i;
    polygon(ctx,[[x-r,y],[x+r,y],[x+r-3,y-27],[x-r+3,y-27]],stripes[i%2],"#17232f",1.2);
  }
  box(ctx,x-18,100,36,7,"#27323b",2);
  box(ctx,x-10,79,20,22,light,3,"#17232f");
  polygon(ctx,[[x-15,79],[x,65],[x+15,79]],"#27323b");
  glow(ctx,x,90,44,light);
}
const second=t=>112+10.4*t;
const lamps=reveal({paper:"night",alt:"Zwei Leuchttürme am nächtlichen Ufer. Darunter liegt für jede Lampe ein Zeitstrahl, der bei null beginnt.",
  explain:({done})=>done?"Beide Zeitstrahlen treffen sich zum ersten Mal wieder bei 56 Sekunden.":
    "Die erste Lampe blinkt bei 8, 16 und 24 Sekunden, die zweite bei 14 und 28. Noch treffen sie sich nicht.",
  paint({ctx,p,m,model}){
    shore(ctx,760,244,"night",523);
    box(ctx,0,214,760,186,p.paper);
    lamp(ctx,218,["#d5d4ce","#6d7f87"],"#ffe08a");
    lamp(ctx,542,["#ae4835","#e8dcc6"],"#ffab6b");
    const last=model.done?56:28;
    for(const [j,n] of [8,14].entries()){
      const y=268+72*j,color=j?"#ffab6b":"#ffe08a";
      label(ctx,n+" s",54,y,{size:27,color,face:"Fraunces"});
      line(ctx,[[second(0),y],[second(58),y]],"#fff8dd8c",2);
      for(let t=0;t<=last;t+=n)group(ctx,{opacity:t?m.stagger(t/8,.3,.2,.4):1},()=>{
        dot(ctx,second(t),y,8,color);
        label(ctx,t,second(t),y+29,{size:23,color:p.ink});
      });
    }
    if(model.done)group(ctx,{opacity:m.range(2.5,3.1)},()=>{
      for(const y of [268,340])dot(ctx,second(56),y,15,null,p.mark,3);
    });
  }});
shortTest({decoration:false,lead:"Die beiden Blüten sind erfunden. Sie halten ihre Zeiten ganz genau ein.",
 steps:[{title:"Das erste Wiedersehen",question:"Beide beginnen jetzt, sich zu öffnen. Die helle Blüte wiederholt das alle 12 Stunden, die rote alle 18. Wann beginnen beide zum nächsten Mal gemeinsam?",
   widget:flowers,fields:[
     number("time","Zeit ab jetzt",meet,{unit:"h",wrong:s=>{
       const t=whole(s,0,9999);
       if(t===0)return "Jetzt ist der Start. Gesucht ist ein späterer Zeitpunkt.";
       if(t===6)return "Sechs teilt beide Zeitabstände. Das erste Wiedersehen liegt aber bei einem Vielfachen beider Abstände.";
       if(t>0&&t%meet===0)return "Dein Zeitpunkt funktioniert. Findest du einen früheren nach dem Start?";
       return "Teile die Zeit durch 12 und durch 18. Jeder Quotient muss eine ganze Zahl sein.";
     }}),
     number("white","Volle Abstände der hellen Blüte",3,{wrong:"Wie viele Zeitabschnitte zu je 12 Stunden sind vergangen?"}),
     number("red","Volle Abstände der roten Blüte",2,{wrong:"Wie viele Zeitabschnitte zu je 18 Stunden sind vergangen?"})],
   hint:"Schreibe die ersten positiven Vielfachen beider Abstände auf. Suche den ersten gemeinsamen Eintrag.",
   solution:"Die helle beginnt nach 12, 24 und 36 Stunden, die rote nach 18 und 36 Stunden. 36 ist das kleinste positive gemeinsame Vielfache. 3 · 12 = 2 · 18 = 36."}],
 ending:"Das Ergebnis gilt für einen gemeinsamen Start. Bei versetzten Startzeiten brauchst du auch die Startpunkte."}, {title:"Zwei Leuchtfeuer am Ufer",
  question:"Zwei Lampen blitzen jetzt gemeinsam auf. Die erste blinkt alle 8 Sekunden, die zweite alle 14 Sekunden. Wann blitzen sie zum nächsten Mal gemeinsam? Wie oft hat die erste bis dahin nach dem Start geblinkt? Zähle den gemeinsamen Schlussblitz mit.",
  widget:lamps,
  fields:[number("t","Wartezeit",56,{unit:"s",wrong:"Dein Zeitpunkt muss durch acht und durch vierzehn teilbar sein. Suche den ersten positiven gemeinsamen Wert."}),
    number("count","Weitere Blitze der ersten Lampe",7,{wrong:"Zähle die vollen Abschnitte von je acht Sekunden nach dem Start."})],
  hint:"Beginne mit 14, 28, 42 und prüfe jeweils, ob die erste Lampe dann ebenfalls blinkt.",
  solution:"14, 28 und 42 sind keine Vielfachen von 8. Nach 56 s sind bei der zweiten Lampe vier Abstände und bei der ersten sieben vergangen. 4 · 14 = 7 · 8."});
