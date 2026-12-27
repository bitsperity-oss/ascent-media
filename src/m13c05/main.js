import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { directionField } from "../../shared/math/tasks/direction-field.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { growth } from "../../shared/math/models/evolution.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,line,label } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const law=growth("logistic",.1,80),levels=[0,20,40,60,80,100];
const field=directionField({levels,alt:"Richtungsfeld über der Zeit. Jede der sechs Zeilen hat einen eigenen Wert für die Steigung. Rechts steht eine vergrößerte Richtung."});
const g=plane([0,100],[-3,3],[85,62,576,237]);
exercise({lead:"B ist die Trockenmasse einer Wiese in kg. Die Zeit t zählt Wochen. Für B ≥ 0 gilt die logistische Gleichung B′ = r(B) = 0,1 · B · (1 − B/80). Die beiden Faktoren beschreiben vorhandene Pflanzenmasse und die Wirkung der begrenzten Ressourcen.",
  decoration:false,steps:[
    {tag:"Zeichnen",title:"Gib den Pfeilen ihre Richtung",
      question:"Wähle die Zeile über den Bestand B. Ziehe rechts den goldenen Punkt oder nutze den Regler. Stelle in jeder Zeile die Rate in kg pro Woche ein. Gib alle Gleichgewichtsbestände an, getrennt durch ein Semikolon.",
      widget:field.widget,
      validate(v){
        const index=field.read(v).findIndex((r,i)=>Math.abs(r-law.rate(levels[i]))>1e-10);
        if(index<0)return null;
        const B=levels[index];
        return "Prüfe die Zeile B = "+B+". "+(B===0?"Ein Faktor ist der Bestand selbst.":B===80?"Berechne die Klammer zuerst.":B===100?"Für B über 80 wechselt ein Faktor das Vorzeichen.":"Multipliziere "+B/10+" mit dem noch verbleibenden Anteil 1 − "+B+"/80.");
      },
      fields:[solutionSet("eq","Gleichgewichte in kg",law.equilibria,{domain:"R",wrong:"Eine waagerechte Pfeilreihe zeigt ein Gleichgewicht. Prüfe jeden Faktor von r(B) auf Nullstellen."})],
      hint:"Die Zeit kommt rechts gar nicht vor. Rechne für jede Höhe genau einmal. Bei einer positiven Rate zeigt der Pfeil aufwärts, bei einer negativen abwärts.",
      solution:"Für B = 0, 20, 40, 60, 80 und 100 lauten die Raten 0, 1,5, 2, 1,5, 0 und −2,5 kg pro Woche. Die konstanten Lösungen sind 0 und 80 kg. Auch über 80 ist die Gleichung definiert, dort nimmt die Masse ab."},
    {tag:"Nachweisen",title:"Gibt es dazwischen noch mehr?",
      question:"Die sechs Zeilen reichen für einen Beweis des Maximums nicht aus. Leite r nach dem Bestand B ab. Bestimme den Bestand mit der größten Rate und die Rate selbst. Begründe den Schritt von den Stichproben zu allen B ≥ 0.",
      ...sealed({alt:"Die momentane Rate ist eine quadratische Funktion des Bestands. Gesucht ist ihr Maximum auf der nichtnegativen Halbachse.",
        explain:"Die nach unten geöffnete Parabel r hat den Scheitel (40 | 2) und Nullstellen bei 0 und 80.",paper:"linen",duration:2.6,
        paint({ctx,p,m,model}){
          if(!model.open){
            notation(ctx,p,["r(B) = 0,1 B −",pow("B",2),"/ 800"],380,143,{size:44,ink:p.other});
            label(ctx,"Wie ändert sich die Rate mit dem Bestand?",380,270,{size:28,color:p.ink});
            return;
          }
          coordinateWindow(ctx,p,g,{dx:20,dy:1,xTitle:"B",yTitle:"r(B)"});
          const a=m.range(0,2.4);
          if(a)curve(ctx,g,law.rate,p.other,{end:100*a,width:5});
          for(const B of levels)if(B<=100*a)dot(ctx,...g.point(B,law.rate(B)),6,p.glow,p.ink,2.3);
          if(a>=.4)line(ctx,[g.point(40,0),g.point(40,2),g.point(0,2)],p.mark,2.6,[5,6]);
          label(ctx,"Waagerechte Achse    ·    Bestand in kg",380,365,{size:23,color:p.ink});
        }}),
      fields:[term("d","r′(B)","B","0,1-B/400",{wrong:"Beim Ableiten von −B²/800 kommt der Faktor zwei dazu. Verwende ein großes B."}),
        number("B","Bestand",law.peak.B,{unit:"kg",wrong:"Setze die Ableitung der Rate gleich null, nicht die Rate."}),
        number("top","Größte Rate",law.peak.rate,{unit:"kg/Woche",wrong:"Setze den gefundenen Bestand in die ursprüngliche Rate ein."}),
        choice("argument","Warum ein globales Maximum?",{point:"Der höchste eingezeichnete Pfeil genügt.",
          zero:"Bei einer Nullstelle von r ist die Masse besonders groß.",
          signs:"Die Ableitung der Rate ist davor positiv und danach negativ. Die Rate steigt bis dahin und fällt dann auf der ganzen restlichen Halbachse."},"signs",
          {wrong:"Was macht r zwischen den Zeilen des Feldes und jenseits der letzten Zeile?"})],
      hint:"Suche den Scheitel der nach unten geöffneten Parabel r(B). In diesem Diagramm ist die waagerechte Achse der Bestand, nicht die Zeit.",
      solution:"r′(B) = 0,1 − B/400. Diese Gerade wechselt bei B = 40 von plus nach minus. Der größte Wert ist r(40) = 4 · 1/2 = 2 kg pro Woche. Die Pflanzendecke wächst bei halbem Gleichgewichtsbestand am schnellsten."}
  ]});
