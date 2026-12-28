import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { spotMap } from "../../shared/math/tasks/spot-map.js";
import { rootRule } from "../../shared/math/tasks/root-rule.js";
import { ray } from "../../shared/math/tasks/ray.js";
import { rational } from "../../shared/math/models/triple.js";
import { plane } from "../../shared/math/models/plane.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { stonePass } from "../../shared/math/scenes/stone-pass.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { label,line,box,dot } from "../../shared/math/view/draw.js";
import { testLine } from "../../shared/math/view/test-line.js";
import { pebble } from "../../shared/math/material/stone.js";

const g=plane([-2,6],[0,11],[80,48,600,297]),f=vertexForm(1,2,0),pass=stonePass(g,f);
const [a,b]=f.intersections(9);
function profile({ctx,p},side=-1,lights=[]){
  pass.paint(ctx,p,{left:side!==0,right:side!==1,lights});
  coordinateWindow(ctx,p,g,{size:21,xGap:13,halo:p.paper});
  line(ctx,[g.point(-2,9),g.point(6,9)],p.ink,2.4,[11,6]);
  pebble(ctx,7,...g.point(2,0),24);
}
const gates=[-0.65,4.65].map(x=>pass.point(x));
function block({container,record,update}){
  const closed=()=>record.values.closed??-1;
  const spots=gates.map(([x,y],i)=>({x,y,w:202,h:105,
    name:(i?"Rechten":"Linken")+" Ast sperren",pressed:()=>closed()===i}));
  function paint(frame){
    const {ctx,p}=frame;
    const c=closed();
    profile(frame,c);
    testLine(ctx,p,g,9,[a,b].filter((_,i)=>i!==c),{ink:p.mark,r:9});
    gates.forEach(([x,y],i)=>{
      const locked=c===i,ink=locked?"#ffb770":"#bcf7d2";
      box(ctx,x-98,y-40,196,80,"#142923f5",15,ink);
      const u=x-68;
      ctx.beginPath();ctx.arc(u+(locked?0:10),y-6,11,Math.PI,2*Math.PI);
      ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke();
      box(ctx,u-16,y-7,32,28,ink,5);
      dot(ctx,u,y+5,4,p.paper);
      label(ctx,locked?"Gesperrt":"Offen",x+19,y,{size:26,color:ink,weight:600});
    });
  }
  return spotMap(container,{label:"Wähle die Seite, deren Eingaben entfallen sollen. Der Scheitel bleibt zugelassen.",
    spots,select:i=>update("closed",closed()===i?-1:i),frame:()=>({paper:"night",paint})});
}
const half=(key,name,variable,value,wrong)=>ray(key,name,{kind:"ray",op:"≥",bound:rational(value)},
  {variable,wrongBound:wrong,wrongEdge:"Auch der Scheitel (2 | 0) bleibt auf dem erlaubten Weg."});

exercise({lead:"Ein heller Stein markiert die Sohle einer Schlucht. Im Modell ist die Höhe y = (x − 2)². x beschreibt die waagerechte Lage, die Höhenachse ist im Bild gestaucht. Kann eine Höhenangabe den Ort eindeutig bestimmen?",decoration:false,
  steps:[{tag:"Markieren",title:"Zwei Orte auf Höhe neun",
    question:"Trage den linken Ort A und den rechten Ort B bei y = 9 ein. Tippe auf die beiden Gitterpunkte oder gib Koordinaten ein. Was geht verloren, wenn nur die Höhe übertragen wird?",
    widget:coordinates({grid:g,axes:{size:21},targets:[{id:"A",name:"A",offset:[21,-22]},{id:"B",name:"B",offset:[-21,-22]}],
      alt:"Talprofil mit tiefstem Punkt (2 | 0). Eine gestrichelte Waagerechte zeigt die Höhe 9. x reicht von −2 bis 6.",
      paper:"night",underlay:frame=>profile(frame)}),
    fields:[point("A","A links",[a,9],{wrong:(_,i)=>i?"Gesucht ist die Höhe neun.":"Gehe vom Stein drei Einheiten nach links."}),
      point("B","B rechts",[b,9],{wrong:(_,i)=>i?"B liegt genauso hoch wie A.":"Wie weit liegt B rechts vom Stein?"}),
      choice("missing","Verlorene Information",{height:"Der Betrag des Abstands zur Talachse.",side:"Das Vorzeichen von x − 2 und damit die Seite.",nothing:"Nichts, die Höhe genügt immer."},"side",
        {wrong:"Beide Orte liegen gleich weit von x = 2 entfernt. Was unterscheidet sie?"})],
    hint:"Aus (x − 2)² = 9 folgt |x − 2| = 3. Berücksichtige beide Vorzeichen.",
    solution:"A(−1 | 9) und B(5 | 9) haben denselben Funktionswert. Aus der Höhe lässt sich der Abstand zur Talachse, aber keine eindeutige Seite rekonstruieren."},
  {tag:"Einschränken",title:"Eine Sperre am Hang",
    question:"Sperre auf der Zeichnung den linken Ast. Der Stein selbst bleibt erreichbar. Welche Ungleichung beschreibt alle jetzt erlaubten Eingaben x? Wie viele Orte gibt es jeweils zur Höhe null und zu einer beliebigen positiven Höhe? Denke über den Bildrand hinaus.",
    widget:block,validate:({closed=-1})=>closed===0?null:closed===1?"Dieser Weg behält A. Für die Suche rechts vom Stein muss B bleiben.":"Wähle eines der Schlösser im Bild.",
    fields:[half("domain","Verbleibende x","x",2,"Die neue Eingabemenge beginnt am Stein."),
      number("zero","Orte auf Höhe 0",1,{wrong:"Beide ursprünglichen Äste teilen den Scheitel."}),
      number("pos","Orte je positiver Höhe",1,{wrong:"Der rechte Ast steigt stetig über jede noch so große Höhe."})],
    hint:"Behalte nur den Scheitel und die Orte rechts davon. Verfolge eine Waagerechte nach oben.",
    solution:"Es bleibt x ≥ 2. Zu y = 0 gehört nur der Stein bei x = 2. Jede positive Höhe wird auf dem stetig streng steigenden rechten Ast genau einmal erreicht."},
  {tag:"Umkehren",title:"Von der Höhe zurück zum Ort",
    question:"Der Eingang der Umkehrfunktion ist y, ihr Ausgang x. Gib die Vorschrift als Term in y ein. Beschreibe Definitions- und Wertemenge jeweils als Ungleichung. Warum funktioniert die Umkehrung am linken Ort A nicht?",
    paper:"night",alt:"Im Modell bleibt nur der rechte Ast einschließlich des Steins. Auf Höhe neun liegt rechts der Punkt B.",
    paint(frame){profile(frame,0,[b]);},
    fields:[rootRule("back","x in Abhängigkeit von y","y","2+sqrt(y)"),
      half("from","Eingaben der Umkehrfunktion","y",0,"Welche Höhen erreicht der rechte Ast?"),
      half("to","Ausgaben der Umkehrfunktion","x",2,"Das Ergebnis ist eine erlaubte Lage auf dem rechten Ast."),
      choice("A","Was ergibt der Hin- und Rückweg ab −1?",{error:"Wurzelziehen ist bei der Höhe neun unmöglich.",minus:"Wir erhalten −1 zurück.",right:"Die ursprüngliche Formel liefert 9, der Rückweg liefert 5. −1 ist als Startort ausgeschlossen."},"right",
        {wrong:"√((x − 2)²) ist |x − 2|. Welches Vorzeichen hat −1 − 2?"})],
    hint:"Wegen x ≥ 2 ist x − 2 nichtnegativ. Ziehe die nichtnegative Wurzel und löse nach x auf.",
    solution:"x = 2 + √y für y ≥ 0 mit allen Ausgaben x ≥ 2. Einsetzen ergibt (2 + √y − 2)² = y. Andersherum gilt 2 + |x − 2| = x genau für x ≥ 2. Für den ausgeschlossenen Ort −1 ergibt dieser Ausdruck 5."}]});
