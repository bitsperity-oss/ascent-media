import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { elementaryTerm } from "../../shared/math/tasks/elementary.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { chart } from "../../shared/math/view/chart.js";
import { dial } from "../../shared/math/view/dial.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { growth,eulerPath } from "../../shared/math/models/evolution.js";
import { solutionPath } from "../../shared/math/view/directions.js";

const law=growth("exponential",.2),match=growth("exponential",Math.log(1.2));
const discrete=eulerPath(law,10,2,2);
const g=plane([0,2.1],[9,16],[86,69,589,231]);
function trace(adapt){
  return calculation(reveal({paper:"linen",duration:3.4,
    alt:"Die drei Tagespunkte zeigen die schon berechneten Bestände 10, 12 und 14,4.",
    explain:adapt?"Mit k = ln(1,2) geht die stetige Kurve genau durch alle Tagespunkte.":"Die stetige Kurve liegt bei Tag eins und zwei oberhalb der Tagespunkte.",
    paint({ctx,p,m,model}){
      chart(ctx,p,g,{dx:.5,dy:1,yTitle:"Bestand in g",xTitle:"Tage"});
      if(model.show){
        if(adapt)solutionPath(ctx,p,g,law,10,{end:2,dash:[8,7],width:2.6,ink:p.grid,tip:false});
        solutionPath(ctx,p,g,adapt?match:law,10,{end:2*m.range(0,3.3),ink:p.other,tip:false});
      }
      for(const {t,B} of discrete.nodes){
        line(ctx,[g.point(t,g.y0),g.point(t,B)],p.mark,2.2,[5,6]);
        dot(ctx,...g.point(t,B),8,p.glow,p.mark,3);
      }
      label(ctx,model.show?"Tagespunkte und stetige Lösung":"Tagespunkte",364,363,{size:25,color:p.ink});
    }}),{example:adapt?"ln(1,5)":"3 · e^(0,7)"});
}
exercise({decoration:false,lead:"Zwei Modelle für eine Pflanzenmasse in Gramm. Beide starten bei 10 g. Die Zeit t wird in Tagen gemessen. Der erste Bestand steigt täglich um 20 %. Für den zweiten gilt zu jedem Zeitpunkt B′(t) = 0,2 · B(t).",
  steps:[{tag:"Täglich",title:"Rechne in ganzen Schritten",
    question:"Bestimme für Modell eins den Bestand am Ende des ersten Tages, den Zuwachs allein im zweiten Tag und den Bestand nach zwei Tagen.",
    paper:"night",alt:"Zwei Tagesuhren mit gleichem Zeitmaß. Zu Beginn des zweiten Tages zählt der Bestand am Ende des ersten Tages.",
    paint({ctx,p}){
      for(const [x,name] of [[195,"Erster Tag"],[565,"Zweiter Tag"]]){
        dial(ctx,p,x,173,116,1,{ticks:24,readout:name});
      }
      label(ctx,"Tagesfaktor   ·   1 + 20 %",380,371,{size:26,color:p.other});
    },
    fields:[number("first","Bestand nach einem Tag",12,{unit:"g",wrong:"Addiere 20 % der Startmasse zur Startmasse."}),
      number("change","Zuwachs im zweiten Tag","2,4",{unit:"g",wrong:"Der zweite Zuwachs bezieht sich auf die Masse nach dem ersten Schritt."}),
      number("two","Bestand nach zwei Tagen","14,4",{unit:"g",wrong:"Wende den Faktor 1,2 genau zweimal an."})],
    hint:"Schreibe die 20 % als 0,2. Der Zuwachs ist nur der neue Anteil, der Bestand enthält auch den vorherigen.",
    solution:"10 · 1,2 = 12 g. Im zweiten Tag kommen 0,2 · 12 = 2,4 g hinzu. Damit liegen nach zwei Tagen 14,4 g vor."},
    {tag:"Stetig",title:"Ein Gesetz für jeden Augenblick",
    question:"Gib die Funktion des zweiten Modells in t an. Berechne B(2) und den Vorsprung vor der Tagesbilanz auf Hundertstel Gramm. Runde erst am Schluss. Nutze e^(…) oder exp(…).",
    widget:trace(false),
    fields:[elementaryTerm("B","B(t)","10e^(0,2t)",{variable:"t",wrong:"Prüfe sowohl B(0) als auch den Faktor, der beim Ableiten entsteht."}),
      rounded("final","B(2)","14,92",{unit:"g",wrong:"Setze zwei in den Exponenten ein. Die 0,2 beschreibt eine momentane relative Rate."}),
      rounded("gap","Vorsprung nach zwei Tagen","0,52",{unit:"g",wrong:"Subtrahiere die Tagesbilanz vom ungerundeten Wert der stetigen Lösung."})],
    hint:"Eine Funktion der Form a · e^(kt) hat die Ableitung k mal diese Funktion. Lies a und k aus den Angaben ab.",
    solution:"B(t) = 10e^(0,2t) erfüllt beide Bedingungen. B(2) = 10e^0,4 ≈ 14,92 g. Der Vorsprung beträgt rund 0,52 g. Im stetigen Modell erhöht der Zuwachs sofort die nächste Rate."},
    {tag:"Abgleichen",title:"Dieselben Tageswerte",
    question:"Ändere nur k im stetigen Gesetz B′ = kB. Nach jeweils einem Tag soll die Masse exakt mit 1,2 multipliziert sein. Gib k auf fünf Nachkommastellen an. Was folgt für das Modell mit dem exakten k?",
    widget:trace(true),
    fields:[rounded("k","Relative Rate k","0,18232",{unit:"pro Tag",wrong:"Welcher Exponent zur Basis e ergibt genau 1,2?"}),
      choice("test","Vergleich",{once:"Die Werte stimmen nur am ersten vollen Tag überein.",
        all:"An jedem ganzen Tag stimmen die Werte. Die Tagesbilanz allein legt die Zwischenwerte nicht fest.",
        line:"Beide Verläufe müssen zwischen den Tagespunkten auf Geraden liegen."},"all",
      {wrong:"Vergleiche e^(kn) mit (e^k)ⁿ. Was sagt ein einzelner Tagesschritt über die Zeit dazwischen?"})],
    hint:"Setze e^k = 1,2. Die Umkehrfunktion ist ln. Beide Modelle beginnen mit demselben Wert.",
    solution:"k = ln(1,2) ≈ 0,18232 pro Tag. Für alle ganzen n ≥ 0 gilt 10e^(kn) = 10(e^k)ⁿ = 10 · 1,2ⁿ. Die Tagespunkte stimmen exakt. Über Zwischenzeiten macht die reine Tagesregel keine Aussage."}
  ]});
