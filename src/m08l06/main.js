import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { beaker } from "../../shared/math/view/amount.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { plane } from "../../shared/math/models/plane.js";
import { storage } from "../../shared/math/models/storage.js";

const drum=storage({initial:5,rate:3,capacity:50});
const time=drum.when(23);
function compare({ctx,p,m,model}){
  for(const [i,t] of [0,6,12].entries()){
    const y=95+i*111,x=158;
    label(ctx,t+" min",75,y,{size:26,color:p.ink});
    line(ctx,[[x,y+27],[x+531,y+27]],p.ink,1.8);
    if(!model.show&&i!==1){
      label(ctx,"?",x+23,y,{color:p.mark,size:31});
      continue;
    }
    const a=i===1?1:m.stagger(i,.7,.1,1.3);
    const {change,stock}=drum.at(t);
    const dx=change.number()*11*a;
    group(ctx,{opacity:a},()=>{
      box(ctx,x,y-24,55,48,p.glow,2,p.ink);
      label(ctx,"5",x+27,y,{size:23,color:p.ink});
      if(dx>0)box(ctx,x+55,y-24,dx,48,p.other,2);
      if(dx>95)label(ctx,"+"+change,x+55+dx/2,y,{size:26,color:p.paper});
      if(a===1)label(ctx,stock+" l",x+dx+77,y,{size:25,color:p.ink,align:"left"});
    });
  }
}
const minutes=plane([0,12],[0,40],[80,56,600,262]);
const outflow=reveal({paper:"tide",alt:"Ein Behälter mit 40 l und einer Marke bei 16 l. Jede Minute fließen 4 l ab.",
  explain:({done})=>done?"Nach sechs Minuten sind es 16 l, nach zehn Minuten null. Danach bleibt die Linie am Boden.":"Der Pegel sinkt bis zur Marke. Zähle, wie viel bis dahin abgeflossen ist.",
  paint({ctx,p,m,model}){
    if(model.done){
      chart(ctx,p,minutes,{dx:2,dy:8,yTitle:"Vorrat in l",xTitle:"Zeit in min",size:22});
      const t=12*m.range(.1,2.2);
      series(ctx,p,minutes,t<=10?[[0,40],[t,40-4*t]]:[[0,40],[10,0],[t,0]],{marks:[[6,16],[10,0]].filter(([a])=>a<=t)});
      return;
    }
    const low=model.show?m.range(.2,2.2):0;
    const at=beaker(ctx,p,{x:310,y:342,unit:6.9,capacity:43,w:210,volume:40-24*low,markers:[0,16,40],size:26,parts:.25});
    line(ctx,[[190,at(16)],[468,at(16)]],p.mark,3,[9,7]);
    label(ctx,"Marke",515,at(16),{size:27,color:p.mark});
    label(ctx,"− 4 l je Minute",588,118,{size:30,color:p.other,face:"Fraunces"});
  }});
shortTest({decoration:false,lead:"Im Fass sind schon 5 l. Gleichmäßig kommen 3 l pro Minute hinzu. Das Fass fasst 50 l und es fließt nichts ab.",
 steps:[
 {tag:"Rückwärts",title:"Wann ist die Marke erreicht?",question:"Bei 23 l sitzt eine Kerbe. Wie viele Liter fehlen am Anfang und wie lange dauert es, bis das Wasser die Kerbe erreicht?",
  fields:[number("need","Fehlende Menge",18,{unit:"l",wrong:"Ein Teil des Ziels ist schon im Fass."}),
    number("time","Zeit seit Beginn",time,{unit:"min",wrong:"Teile nur die fehlende Menge durch die Rate."})],
  hint:"Was würdest du bei Minute null messen? In der Gleichung 5 + 3t = 23 ziehst du zuerst die 5 ab.",
  solution:"Es fehlen 23 − 5 = 18 l. Bei 3 l/min kommen diese 18 l in 6 min an."},
 {tag:"Doppelte Zeit",title:"Jetzt noch einmal genauso lange",
  question:"Trage den Vorrat bei Minute null und bei Minute zwölf ein. Was verdoppelt sich zwischen Minute sechs und zwölf?",
  widget:reveal({paint:compare,paper:"linen",duration:3,alt:"Für sechs Minuten ist ein Balken aus 5 l Start und 18 l Zuwachs vorgegeben.",
    explain:"Die Startmenge bleibt 5 l. Nur der Zuwachs wächst von 18 auf 36 l. Bei Minute zwölf sind es 41 l."}),
  fields:[number("start","Bei Minute null",5,{unit:"l",wrong:"Die Uhr beginnt mit dem Öffnen der Leitung. Was war vorher schon da?"}),
    number("stock","Bei Minute zwölf",drum.at(12).stock,{unit:"l",wrong:"Beim Verdoppeln der 23 l zählst du den Anfangsvorrat zweimal."}),
    choice("what","Verdoppelt hat sich",{total:"der gesamte Vorrat",flow:"der Zufluss je Minute",gain:"die seit Beginn zugeflossene Menge"},"gain",
      {wrong:"Vergleiche die Änderung gegenüber Minute null nach sechs und nach zwölf Minuten."})],
  hint:"Bei doppelter Zeit verdoppelt sich der Term 3t. Welcher Summand bleibt unverändert?",
  solution:"Zu Beginn sind es 5 l. Nach zwölf Minuten sind es 5 + 3 · 12 = 41 l, keine 46 l. Nur der Zuwachs hat sich von 18 auf 36 l verdoppelt."}],
 ending:"Ein proportionaler Zusammenhang hätte bei t = 0 den Wert null. Hier ist der Vorrat von Anfang an um 5 l größer als der proportionale Zuwachs."}, {title:"Diesmal fließt Wasser ab",widget:outflow,
  question:"Im Behälter sind 40 l. Pro Minute fließen gleichmäßig 4 l ab. Wann bleiben 16 l übrig? Was passiert, wenn seit dem Start doppelt so viel Zeit wie bis zu diesem Zeitpunkt vergeht?",
  fields:[number("t","Zeit bis 16 l übrig sind",6,{unit:"min",wrong:"Bis 16 l übrig sind, müssen 24 l abfließen."}),
    number("empty","Zeit bis zum leeren Behälter",10,{unit:"min",wrong:"Verteile die gesamten 40 l auf Abschnitte von je 4 l."}),
    choice("end","Nach der doppelten Zeit",{neg:"Die Formel ergibt einen negativen Vorrat. So viel Wasser fehlt im Behälter.",zero:"Der Behälter ist schon leer. Der Abfluss hat aufgehört.",twice:"Es sind 32 l übrig."},"zero",{wrong:"Können jede Minute noch vier Liter abfließen, wenn kein Wasser mehr vorhanden ist?"})],
  hint:"Vergleiche die doppelte Zeit mit der Zeit bis zum vollständigen Leerlaufen.",
  solution:"40 − 4t = 16 liefert t = 6 min. Nach 10 min ist der Behälter leer. Bei 12 min sind es weiterhin null Liter. Die einfache lineare Formel gilt hier nur bis zur Leerung."});
