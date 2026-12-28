import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { benchLine } from "../../shared/math/scenes/bench-line.js";
import { decimal } from "../../shared/math/view/plot.js";

const {x,offsets,draw}=benchLine();
const alt="Der Baum steht drei Meter von der geraden Wegmitte entfernt. F ist der Lotfuß auf dem Weg.";
const side=n=>n===0?"bei F":Math.abs(n)+" m "+(n<0?"links":"rechts");
const possible=offsets(5);
function spots(){
  const controls=["a","b"].map((key,i)=>({key,label:"Platz "+key.toUpperCase(),
    min:-8,max:8,start:i?7:-7,format:side}));
  const read=({a=-7,b=7})=>[a,b];
  return {widget:afterAnswer(handles,{alt:alt+" Die Kreislinie liegt fünf Meter vom Stamm entfernt.",
    axes:"x",controls,points:v=>read(v).map((n,i)=>({at:[x(n),i?303:267],
      pick:u=>({[controls[i].key]:(u-380)/30})})),
    describe:v=>read(v).map((n,i)=>"AB"[i]+", Abstand zum Stamm etwa "+decimal(Math.hypot(n,3),2)+" Meter.").join(" "),
    paint({ctx,p,m,model}){const show=m.range(.1,1.3);
      draw(ctx,p,5,{tape:true,markers:show===1?[]:read(model.positions),show});}}),
    validate:v=>{
      const [a,b]=read(v);
      if(a===b)return "Beide Marken stehen am selben Platz. Suche noch einen zweiten.";
      if(!possible.includes(a)||!possible.includes(b))return "Prüfe, wo der goldene Kreis die Weglinie schneidet. Die Meter am Weg zählen ab F, der Radius zählt ab dem Baum.";
    }};
}
function cases(open){
  return reveal({duration:6.5,requireAnswer:!open,alt:alt+" Vergleiche den Radius mit den drei Metern.",
    explain:"Ein Kreis von zwei Metern erreicht den Weg nicht. Bei drei Metern berührt er ihn in F, bei "+(open?"fünf":"vier")+" Metern schneidet er ihn an zwei Stellen.",
    paint({ctx,p,m,model}){
      if(!model.show){draw(ctx,p,open?5:3,{t:0});return;}
      const r=m.t<2?2:m.t<4?3:open?5:4;
      draw(ctx,p,r,{show:m.reduced?1:m.range(r===2?0:r===3?2:4,r===2?1:r===3?2.45:4.45)});
    }});
}
exercise({decoration:false,steps:[
  {title:"Wo gilt dieselbe Entfernung?",tag:"Kreis",
    question:"Für den Plan zählen die Mitte der Bank und die Mitte des Stamms als Punkte. Die Bankmitte soll auf der geraden Weglinie liegen. Stelle die goldene Zirkelöffnung so ein, dass die Linie alle Orte im Abstand von genau 5 m zum Baum zeigt. Was brauchst du dafür?",
    widget:afterAnswer(pointer,{min:1,max:6,start:2,left:x(1),right:x(6),label:"Zirkelöffnung",alt,
      describe:n=>n+" m vom Stamm",paint({ctx,p,m,model}){draw(ctx,p,model.pos,{scale:true,t:model.done?m.range(0,1.8):1});}}),
    validate:({position=2})=>position===5?null:"Miss von der Stammmitte bis zur goldenen Linie. Der Zirkel braucht den Radius.",
    fields:[choice("shape","Alle Orte genau 5 m vom Baum",{disc:"Die ganze Kreisfläche",edge:"Nur die Kreislinie",line:"Eine Parallele zum Weg"},"edge",
      {wrong:"Ein Punkt im Inneren wäre näher am Baum. Eine Parallele hält den Abstand zum Weg."})],
    hint:"Zähle fünf Meter ab dem Baum. Der Weg ist erst die zweite Bedingung.",
    solution:"Der Kreis um den Baum mit Radius 5 m gibt genau die gesuchten Abstände an. Die Bank darf nur dorthin, wo die Kreislinie und die Gerade denselben Punkt haben."},
  {title:"Beide Möglichkeiten einzeichnen",tag:"Schnitt",
    question:"Schiebe A und B an die beiden möglichen Orte. Die Griffe liegen knapp über und unter der Weglinie. Jeder kleine Strich auf dem Weg zählt 1 m vom Lotfuß F aus. Wie weit sind die beiden möglichen Bankmitten voneinander entfernt?",
    ...spots(),fields:[number("gap","Von A bis B",8,{unit:"m",wrong:"Zähle beide Strecken von F aus. Die fünf Meter ab dem Baum sind schräg gemessen."})],
    hint:"Gehe von F auf dem Weg nach links bis zum Kreis. Gehe dann von F nach rechts ebenso weit.",
    solution:"Jeder Schnittpunkt liegt 4 m von F entfernt. Die beiden Plätze liegen 8 m auseinander. Ein Zirkel und ein Lineal genügen. Die 4 m liest du hier am gezeichneten Weg ab."},
  {title:"Weniger Platz als gedacht",tag:"Grenze",
    question:"Der kürzeste Weg vom Stamm zur Geraden misst 3 m. Wie viele Plätze gäbe es auf derselben Geraden, wenn der Baumabstand genau 2 m, genau 3 m oder genau 4 m betragen soll?",
    widget:cases(false),
    fields:[2,3,4].map(r=>number("n"+r,"Plätze bei "+r+" m",offsets(r).length,
      {wrong:r<3?"Kann der Kreis schon bis zum Weg reichen?":r===3?"Das Lot ist die kürzeste Verbindung. Wie viele Lotfußpunkte hat der Baum auf dieser Geraden?":"Stell dir den Kreis etwas größer als den Abstand vor. Auf wie vielen Seiten von F schneidet er den Weg?"})),
    hint:"Denke dir einen Kreis, der vom Baum aus wächst. Wann erreicht er zum ersten Mal die Gerade?",
    solution:"Bei 2 m fehlt noch ein Meter bis zum Weg. Bei 3 m berührt der Kreis die Gerade genau in F. Bei 4 m hat er zwei Schnittpunkte. Das gilt auch dann, wenn die Punkte nicht an ganzen Meterstrichen liegen."},
  {title:"Eine Regel für jede Entfernung",tag:"Begründen",
    question:"Die Wegmitte wird als unbegrenzt lange Gerade gedacht. Erkläre dem Gartenteam, wie es ohne Probieren erkennt, ob es keinen, einen oder zwei Plätze gibt. Was müsste es bei einem kurzen Wegstück zusätzlich prüfen?",
    widget:cases(true),fields:[writing("rule","Meine Regel für den Kreis und das Lot")],
    criteria:["Ich habe erklärt, warum jeder Platz auf der Kreislinie und zugleich auf dem Weg liegen muss.",
      "Ich habe den Radius mit dem kürzesten Abstand verglichen und alle drei Fälle erklärt.",
      "Ich habe geprüft, ob die Schnittpunkte auf dem wirklichen Wegstück liegen."],
    hint:"Was passiert, wenn der Radius kleiner, gleich groß oder größer als der Lotabstand wird? Eine Gerade reicht in zwei Richtungen unbegrenzt weit.",
    solution:"Die Mitte muss auf Weg und Kreis liegen. Ist der Radius kleiner als die Lotlänge, reicht der Kreis nicht bis zum Weg. Bei Gleichheit berührt er ihn in F. Bei größerem Radius liegt F im Inneren. In jeder Richtung verlässt die Gerade den Kreis einmal. Beim Wegstück zählen nur Punkte zwischen seinen Enden, die Enden eingeschlossen."}
],ending:"Der feste Abstand liefert den Kreis. Der Weg liefert die Gerade. Erst ihre gemeinsamen Punkte erfüllen beide Bedingungen."});
