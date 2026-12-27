import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { dyeBowl } from "../../shared/math/material/dye.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { label,line,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const bowl=dyeBowl(451),f=exponential(12,Math.exp(-.3)),hours=f.inverse(5);
const g=plane([0,5],[0,12],[66,51,620,269]);
const v=plane([174,177],[4.94,5.04],[126,52,533,253]);
const timer=sealed({alt:"Ein Kontrollgerät nimmt nur bei vollen Minuten eine Probe. Fünf Milligramm sind die Entscheidungsgrenze.",
  explain:"Bei Minute 175 liegen noch 5,0023 Milligramm vor, in Minute 176 nur noch 4,9774. Dazwischen liegt der Schnittpunkt der Kurve mit der Marke fünf.",
  duration:3,paper:"meadow",checkLabel:"Kontrollen vergleichen",
  paint({ctx,p,m,model}){
    chart(ctx,p,v,{dx:1,dy:.02,yTitle:"Menge in mg",xTitle:"Zeit in min",size:21});
    line(ctx,[v.point(174,5),v.point(177,5)],p.mark,3,[7,6]);
    if(model.open){
      expGraph(ctx,p,v,exponential(12,Math.exp(-.3),0,60),{ink:p.other,to:174+3*m.range(0,2.4)});
      for(const i of [175,176])if(m.t>i-174)dot(ctx,...v.point(i,f.value(i/60)),8,p.glow,p.ink,2.4);
      if(m.t>2.6)dot(ctx,...v.point(hours*60,5),5,p.mark);
    }
  }});
const steps=[
  {tag:"Modell",title:"Was bedeutet die 0,3?",question:"Das Flüssigkeitsvolumen bleibt gleich. Berechne den Faktor für eine Stunde und den prozentualen Verlust dieser Stunde. Runde auf vier Nachkommastellen beim Faktor und zwei beim Prozentwert oder gib die Terme ein.",
    widget:calculation(reveal({paper:"night",duration:3.2,
      alt:"Eine Schale enthält den Farbstoff. Die Farbtiefe illustriert die Menge. Maßgeblich sind allein die Zahlen.",
      explain:"Die erste Schale steht für den Beginn mit 12 mg, die zweite für den Stand nach einer Stunde mit rund 8,89 mg.",
      paint({ctx,p,m,model}){
        const t=model.show?m.range(.1,2.6):0;
        for(const [x,u,name] of [[193,0,"Start"],[564,t,"Nach 1 h"]]){
          const hidden=x>300&&!model.show;
          if(!hidden)bowl(ctx,x,175,134,f.value(u)/12,{time:m.reduced?0:m.t,ink:1});
          else label(ctx,"?",x,175,{size:96,face:"Fraunces",color:p.other});
          label(ctx,hidden||x<300||u===1?name:"Nach "+decimal(u,2)+" h",x,337,{size:26,color:p.ink});
          if(!hidden)label(ctx,decimal(f.value(u),3)+" mg",x,372,{size:24,color:p.mark});
        }
      }}),{example:"exp(−0,1)"}),
    fields:[rounded("q","Stundenfaktor","0,7408",{wrong:"Setze eine Stunde in den Exponenten ein. Benutze exp(…) für die natürliche Exponentialfunktion."}),
      rounded("loss","Verlust in einer Stunde","25,92",{unit:"%",wrong:"Vom Startanteil eins bleibt der Stundenfaktor übrig. Wandle die Differenz in Prozent um."})],
    hint:"Der Faktor ist das Verhältnis M(1)/M(0). Die 12 kürzt sich heraus.",
    solution:"Der Faktor ist e^(−0,3) ≈ 0,7408. Der Verlust beträgt rund 25,92 %. Die 0,3 pro Stunde ist der Betrag der kontinuierlichen relativen Abnahmerate. Für den Verlust über eine ganze Stunde muss man den Exponentialfaktor auswerten."},
  {tag:"Zeitpunkt",title:"Die Fünf-Milligramm-Marke",question:"Wann erreicht M(t) die Menge 5 mg? Wähle zuerst die Umformung nach dem Teilen durch 12. Gib t in Stunden auf zwei Nachkommastellen an oder verwende den ungerundeten Rechenterm.",
    widget:calculation(reveal({paper:"tide",duration:3.3,alt:"Eine fallende Kurve startet bei 12 mg. Die gestrichelte Höhe ist 5 mg.",
      explain:"Die Hilfslinien am Schnittpunkt führen zur Zeit von rund 2,92 Stunden.",
      paint({ctx,p,m,model}){
        chart(ctx,p,g,{dx:1,dy:2,yTitle:"Menge in mg",xTitle:"Zeit in h"});
        expGraph(ctx,p,g,f,{ink:p.other});
        line(ctx,[g.point(0,5),g.point(5,5)],p.mark,2.9,[6,6]);
        if(model.show){
          const t=hours*m.range(.1,2.5);
          crosshair(ctx,p,g,t,f.value(t));
        }
      }}),{example:"ln(3/2)"}),
    fields:[choice("log","Nach dem Logarithmieren",{a:"−0,3t = ln(5/12)",b:"−0,3t = ln 5 / ln 12",c:"0,3t = ln(5/12)"},"a",{wrong:"ln wirkt auf den gesamten Bruch. Links bleibt der Exponent samt Vorzeichen."}),
      rounded("time","Zeitpunkt","2,92",{unit:"h",wrong:"Der Logarithmus eines Werts zwischen 0 und 1 ist negativ. Teile ihn durch −0,3."})],
    hint:"ln(exp(z)) = z. Auf der rechten Seite steht nach dem Teilen ein positives Verhältnis kleiner als eins.",
    solution:"exp(−0,3t) = 5/12. Also −0,3t = ln(5/12) und t = ln(12/5)/0,3 ≈ 2,918229 h, gerundet 2,92 h. Da M streng fällt, gibt es genau diesen Zeitpunkt."},
  {tag:"Kontrolle",title:"Zwischen zwei Messungen",question:"Setze die gerundeten 2,92 h in M ein. Gib die Menge auf drei Nachkommastellen oder als Term an. Das Gerät kontrolliert ab t = 0 einmal pro voller Minute. Bei welchen zwei aufeinanderfolgenden Minuten liegt die Menge zuletzt über 5 mg und erstmals darunter?",
    ...timer,widget:calculation(timer.widget,{example:"12*exp(−0,3*2)"}),
    fields:[rounded("probe","M(2,92)","4,997",{unit:"mg",wrong:"Setze die gerundete Zeit ein. Eine gerundete Eingabe trifft die Marke nur ungefähr."}),
      number("above","Letzte Messung über 5 mg",175,{unit:"min",wrong:"Wandle den ungerundeten Zeitpunkt in Minuten um und nimm die kleinere benachbarte ganze Zahl."}),
      number("below","Erste Messung unter 5 mg",176,{unit:"min",wrong:"Die erste Kontrolle nach dem Unterschreiten liegt auf der nächsten vollen Minute."}),
      choice("test","Probe mit der exakten Zeit",{ok:"12 · exp(−ln(12/5)) = 12 · (5/12) = 5",bad:"12 · exp(−ln(12/5)) = 12 · (12/5)"},"ok",{wrong:"Das Minus im Exponenten bildet den Kehrwert des Faktors."})],
    hint:"2,92 Stunden sind keine 2 Stunden und 92 Minuten. Eine Stunde hat 60 Minuten. Zur Gegenprobe berechne M(175/60).",
    solution:"M(2,92) ≈ 4,997 mg. Exakt gilt M(ln(12/5)/0,3) = 5 mg. Der Schnitt liegt bei rund 175,094 min. Bei Minute 175 sind es noch rund 5,0023 mg, bei Minute 176 rund 4,9774 mg. Das Gerät meldet den Wechsel später als das stetige Modell."}
];
exercise({decoration:false,lead:"Im Licht nimmt die Farbstoffmenge nach M(t) = 12 · exp(−0,3t) ab. M in Milligramm, t in Stunden ab null. Für das Modell bleiben die Lichtverhältnisse gleich.",steps});
