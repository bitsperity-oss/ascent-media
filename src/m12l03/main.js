import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,term } from "../../shared/math/tasks/answer.js";
import { polynomialSketch } from "../../shared/math/tasks/polynomial-sketch.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal,shade } from "../../shared/math/view/plot.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";

const pond=quadraticStock([30,6,-1],0,5),q=pond.rate.value;
const rate=plane([0,5],[-4,6],[82,61,590,260]),g=plane([0,5],[26,42],[82,61,590,260]);
function cut(ctx,p,t){
  chart(ctx,p,rate,{dx:1,dy:2,yTitle:"Rate in m³/h",xTitle:"Zeit in h"});
  for(const [a,b,ink] of [[0,t,p.other],[t,5,p.mark]]){
    shade(ctx,rate,q,a,Math.min(3,b),ink+"5a");
    shade(ctx,rate,q,Math.max(3,a),b,ink+"5a");
  }
  line(ctx,[rate.point(0,0),rate.point(5,0)],p.ink,2.4);
  curve(ctx,rate,q,p.ink,{width:4});
  line(ctx,[rate.point(t,-4),rate.point(t,6)],p.mark,3,[7,4]);
  dot(ctx,...rate.point(t,q(t)),12,p.glow,p.ink,2.6);
  label(ctx,"t = "+decimal(t)+" h",633,37,{size:25,color:p.mark,align:"right"});
}
const marker=handles({paper:"tide",axes:"x",alt:"Zwei farbige Bereiche lassen sich an einer beweglichen Zeitgrenze trennen.",
  controls:[{key:"mark",label:"Grenze in Stunden",min:0,max:10,start:3,format:n=>decimal(n/2)}],
  describe:({mark})=>"Der linke Bereich endet bei "+decimal(mark/2)+" h mit der Rate "+decimal(q(mark/2))+" m³/h.",
  points:({mark})=>[{at:rate.point(mark/2,q(mark/2)),pick:x=>({mark:2*rate.model(x,0)[0]})}],
  paint:({ctx,p,model})=>cut(ctx,p,model.positions.mark/2)});
const sketch=polynomialSketch({grid:g,drawAxes:chart,axes:{dx:1,dy:2,yTitle:"V in m³",xTitle:"t in h"},paper:"meadow",
  nodes:[{key:"a",x:0,start:27,target:30,wrong:"Die Startmenge ist bekannt. Sie ist keine Fläche unter der Rate."},
    {key:"b",x:3,start:34,target:39,wrong:"Addiere das erste Dreieck zum Anfangsbestand."},
    {key:"c",x:5,start:41,target:35,wrong:"Ziehe den Betrag des zweiten Dreiecks vom Höchststand ab."}],
  alt:"Vergrößerter Ausschnitt von 26 bis 42 Kubikmetern. Die Kurve geht durch alle drei verschiebbaren Punkte.",
  background({ctx,p}){line(ctx,[g.point(0,30),g.point(5,30)],p.other,2.8,[7,4]);}});
const panels=stockPanels(pond,{stockRange:[25,41],rateRange:[-6,6]});
exercise({lead:"Ein Teich enthält anfangs 30 m³. Sein Nettozufluss q(t) = 6 − 2t in m³/h gilt fünf Stunden lang. t zählt die Stunden seit Beginn. Der Teich hat genug Platz.",decoration:false,
  steps:[{tag:"Teilen",title:"Der Strom dreht um",
    question:"Ziehe die Zeitgrenze so, dass links nur Zuwachs und rechts nur Abnahme liegt. Nenne den Grund für die Trennung.",
    widget:marker,validate:({mark=3})=>mark===6?null:mark<6?"Rechts ist noch ein Stück oberhalb der Zeitachse.":"Links liegt schon ein Stück unterhalb der Zeitachse.",
    fields:[choice("why","An der Grenze …",{zero:"ist der Teich leer.",corner:"ist der Zufluss am größten.",flip:"wechselt q von positiv zu negativ."},"flip",
      {wrong:"Der Graph zeigt eine Rate. Lies die Werte unmittelbar vor und nach deiner Grenze ab."})],
    hint:"Wo schneidet die Gerade q(t) = 6 − 2t die Zeitachse?",
    solution:"6 − 2t = 0 ergibt t = 3. Bis dahin ist die Steigung von V positiv, danach negativ."},
  {tag:"Bilanz",title:"Zwei Dreiecke, zwei Vorzeichen",
    question:"Trage den Beitrag jedes Zeitabschnitts mit Vorzeichen ein. Bestimme dann die gesamte Änderung und die insgesamt in beide Richtungen bewegte Menge. Am Anschluss gibt es nur eine Flussrichtung zugleich.",
    ...ledger({caption:"Beiträge zur Bilanz",columns:["Zeit in h","Breite in h","Änderung in m³"],
      rows:[["0 bis 3",3,number("in","Erster Beitrag",9,{wrong:"Dreieck mit Grundseite 3 und Höhe 6. Die Hälfte des Rechtecks zählt."})],
        ["3 bis 5",2,number("out","Zweiter Beitrag",-4,{wrong:"Die Rate endet bei −4. Das Dreieck liegt unter der Achse."})]],
      visual:{paint:({ctx,p})=>cut(ctx,p,3),paper:"tide",alt:"Zwei Dreiecke mit Breiten 3 und 2 und vorzeichenbehafteten Höhen 6 und −4."}}),
    fields:[number("net","Änderung",5,{unit:"m³",wrong:"Addiere beide Beiträge mit ihren Vorzeichen."}),
      number("total","Bewegte Menge",13,{unit:"m³",wrong:"Für den Durchfluss zählt auch der Betrag des negativen Beitrags."})],
    hint:"Breite mal halbe Randhöhe. Der zweite Beitrag senkt den Bestand. Die bewegte Menge erhältst du aus den Beträgen.",
    solution:"3 · 6/2 = 9 m³ und 2 · (−4)/2 = −4 m³. Die Änderung beträgt +5 m³. Durch den Anschluss gingen insgesamt 9 + 4 = 13 m³."},
  {tag:"Konstruieren",title:"Eine Kurve für den ganzen Nachmittag",
    question:"Ziehe die drei Punkte auf die tatsächlichen Vorräte bei 0, 3 und 5 Stunden. Die Skala beginnt bei 26 m³. Gib V(t) an. Prüfe, ob die Ableitung für jede Zeit stimmt.",
    widget:sketch.widget,validate:sketch.validate,fields:[term("V","V(t)","t","30+6t-t^2",{
      wrong:"Welcher Term hat die Ableitung −2t? Vergiss den Anfangswert von 30 m³ nicht."})],
    hint:"Starte bei 30. Nach dem ersten Abschnitt sind 9 hinzugekommen. In den letzten beiden Stunden gehen 4 verloren.",
    solution:"V(t) = 30 + 6t − t² = 39 − (t − 3)². Die Punkte (0 | 30), (3 | 39) und (5 | 35) bestimmen diese Parabel eindeutig. V′(t) = 6 − 2t und V(0) = 30."},
  {tag:"Umkehren",title:"Ein zweiter Strich am Ufer",
    question:"Bei 35 m³ berührt das Wasser einen hellen Stein. Wann geschieht das erstmals? Wie schnell ändert sich der Vorrat dort und bei der zweiten Berührung?",
    paint:({ctx,p})=>panels.paint(ctx,p,5,{unit:"m³",timeUnit:"h",marks:[0,3,5]}),paper:"linen",
    alt:"Die Kurve verläuft von 30 über das Maximum 39 zu 35. Darunter fällt die Rate von 6 auf −4.",
    fields:[number("first","Erste Berührung",1,{unit:"h",wrong:"Die Parabel ist symmetrisch um die Gerade t = 3."}),
      number("up","Rate beim ersten Mal",4,{unit:"m³/h",wrong:"Setze deine frühere Zeit in q ein."}),
      number("down","Rate beim zweiten Mal",-4,{unit:"m³/h",wrong:"Beim zweiten Mal sinkt die Wasserlinie."})],
    hint:"39 − (t − 3)² = 35 führt zu zwei Möglichkeiten für t − 3. Welche liegen im Zeitfenster?",
    solution:"(t − 3)² = 4 ergibt t = 1 und 5. q(1) = +4 m³/h, q(5) = −4 m³/h. Derselbe Bestand gehört hier zu entgegengesetzten Flussrichtungen."}]});
