import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { growthTerm } from "../../shared/math/tasks/growth-rule.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { chart,series,crosshair } from "../../shared/math/view/chart.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { decimal } from "../../shared/math/view/plot.js";

const grid=plane([0,9],[0,54],[79,56,624,268]);
const axes={dx:1,dy:6,xTitle:"Zeit t in Tagen",yTitle:"Fläche A in m²",size:23};
const f=exponential(6,2,0,3),start=[[0,6]],days=[3,6,9];
const data=days.map(t=>[t,f.value(t)]);
exercise({decoration:false,lead:"Ein Pflanzenfeld bedeckt an Tag 0 genau 6 m² Wasser. Seine Fläche verdoppelt sich im Modell alle drei Tage. Bis Tag 9 ist ausreichend Platz.",
 steps:[{tag:"Messreihe",title:"Setze drei Zeitmarken",question:"Verschiebe die Punkte auf die richtige Höhe an den Tagen 3, 6 und 9. Gib an, wie viele Verdopplungen bis Tag 9 vergangen sind.",
   ...graph({grid,axes,paper:"tide",points:days.map(t=>[t,"v"+t]),connect:false,
    alt:"Die Messreihe beginnt bei 6 Quadratmetern an Tag null. Bewegliche Punkte an Tag 3, 6 und 9.",
    controls:days.map(t=>({key:"v"+t,label:"Tag "+t,min:0,max:54,start:6,format:v=>v+" m²"})),
    format:(x,y)=>"Tag "+x+" bei "+y+" Quadratmetern",
    underlay({ctx,p,model}){
      if(model.done)expGraph(ctx,p,grid,f,{ink:p.mark});
      series(ctx,p,grid,start,{ink:p.ink,r:7});
    },
    check(points){
      for(const [t,h] of points){
        if(h!==f.value(t))return "Prüfe Tag "+t+". Verdopple den unmittelbar vorherigen Wert bei Tag "+(t-3)+".";
      }
    }}),
   fields:[number("n","Verdopplungen bis Tag 9",3,{wrong:"Zähle die dreitägigen Zeitabschnitte. Tag 0 ist der Anfang."})],
   hint:"Von Tag 0 bis Tag 3 werden aus 6 schon 12 m². Nimm jetzt jeweils das Doppelte.",
   solution:"An den Tagen 3, 6 und 9 stehen die Punkte bei 12, 24 und 48 m². Das sind drei Verdopplungen. Für die Kurve dazwischen wählen wir ein stetiges Exponentialmodell."},
 {tag:"Funktion",title:"Was zählt der Exponent?",question:"Gib für das stetige Exponentialmodell den Term A(t) in m² und den Wert nach sechs Tagen an. Verwende * für mal und ^ für hoch. Setze einen mehrteiligen Exponenten in Klammern.",
  widget:reveal({paper:"linen",duration:4,alt:"Vier Messpunkte mit drei gleich langen Zwischenräumen von je drei Tagen.",
    explain:"Die Exponentialkurve geht durch alle Punkte, insbesondere durch das Wertepaar sechs Tage und 24 Quadratmeter.",
    paint({ctx,p,m,model}){
      chart(ctx,p,grid,axes);
      if(model.show)expGraph(ctx,p,grid,f,{to:9*m.range(0,3.8)});
      series(ctx,p,grid,[],{marks:[...start,...data],r:8});
      if(model.show&&m.t>=3)crosshair(ctx,p,grid,6,24);
    }}),
  fields:[growthTerm("rule","A(t)","t",{a:6,q:2,period:3},{wrong:"Prüfe A(0) = 6 und A(t + 3) = 2 · A(t). Im Exponenten zählt jeder volle Dreitagesabschnitt als eins."}),
   number("area","A(6)",24,{unit:"m²",wrong:"In sechs Tagen liegen zwei Verdopplungen. Rechne vom Anfangswert aus."}),
   choice("reason","Bedeutung des Exponenten zur Basis 2",{t:"Die Zahl der einzelnen Tage",divide:"Die Zeit in Einheiten von drei Tagen",times:"Die Zahl der Tage mal drei"},"divide",{wrong:"Setze Tag 3 ein. Im Exponenten soll dann genau 1 stehen."})],
  hint:"t geteilt durch 3 ergibt die Zahl der Wachstumsintervalle. Setze diesen Ausdruck hinter das Potenzzeichen.",
  solution:"A(t) = 6 · 2^(t/3). An Tag 6 sind 6/3 = 2 Schritte vergangen. A(6) = 6 · 2² = 24 m²."},
 {tag:"Dazwischen",title:"Was steht in der Mitte?",question:"Nach 1,5 Tagen ist eine halbe Verdopplungszeit vergangen. Gib die Fläche als exakten Wurzelterm an, etwa in der Schreibweise 3*sqrt(5). Warum ist der Wert kleiner als das arithmetische Mittel von 6 und 12?",
   paper:"meadow",alt:"Ein Ausschnitt mit 6 m² am Anfang und 12 m² nach drei Tagen. Die gestrichelte Gerade gehört zur linearen Annahme.",
   paint({ctx,p,model}){
     const g=plane([0,3],[6,12],[89,60,604,256]);
     chart(ctx,p,g,{dx:.5,dy:1,size:23,xTitle:"Zeit in Tagen",yTitle:"Fläche in m²"});
     series(ctx,p,g,[[0,6],[3,12]],{dash:[9,7]});
     crosshair(ctx,p,g,1.5,9,{ink:p.other,r:5});
     if(model.done){
       expGraph(ctx,p,g,f);
       crosshair(ctx,p,g,1.5,f.value(1.5));
     }
   },
   fields:[radical("half","A(1,5)",6,2,{unit:"m²",simplify:false,wrong:"Welcher positive Faktor ergibt zweimal angewendet genau 2? Multipliziere ihn mit 6."}),
    choice("why","Vergleiche die Zuwächse",{same:"Die Teilzeiten sind gleich. Deshalb sind beide Zuwächse gleich groß.",more:"Der zweite Abschnitt startet bei einer größeren Fläche. Derselbe Faktor größer als 1 bringt dann mehr hinzu."},"more",{wrong:"Unterscheide Faktor und absoluten Zuwachs."})],
   hint:"Der Faktor s pro halbem Abschnitt erfüllt s² = 2. Die Mitte auf der Geraden entspricht dagegen zwei gleichen Zuwächsen.",
   solution:"Es gilt A(1,5) = 6√2 ≈ "+decimal(f.value(1.5),2)+" m². Der erste Zuwachs ist kleiner als der zweite. Daher liegt der Wert unter den 9 m² der geraden Verbindung."}]});
