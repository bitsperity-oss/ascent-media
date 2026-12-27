import { exercise } from "../../shared/math/tasks/exercise.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { seam } from "../../shared/math/models/seam.js";
import { seamGraph } from "../../shared/math/view/seam.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { line,dot,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

import { chart } from "../../shared/math/view/chart.js";

const join=a=>seam(2,{left:x=>x*x,right:x=>a*x+1,at:2*a+1});
const g=plane([-2,5],[-1,8],[66,44,623,268]);
const read=({k=5})=>k/10;
function plot(ctx,p,a){
  coordinateWindow(ctx,p,g);
  line(ctx,[g.point(2,-1),g.point(2,8)],p.ink,1.8,[6,7]);
  const f=join(a);
  seamGraph(ctx,p,g,f,{r:9});
  label(ctx,"x²  für x < 2",188,371,{color:p.other,size:26});
  label(ctx,decimal(a)+"x + 1  für x ≥ 2",548,371,{color:p.mark,size:26});
}
const knob=handles({paper:"linen",axes:"y",alt:"Links ist die Parabel x² offen bei x = 2. Der ausgefüllte Anfang der Geraden lässt sich senkrecht bewegen.",
  controls:[{key:"k",label:"Steigung a",min:0,max:30,start:5,format:k=>decimal(k/10)}],
  describe:v=>"Bei 2 beginnt die Gerade auf Höhe "+decimal(join(read(v)).at)+".",
  points:v=>[{at:g.point(2,join(read(v)).at),pick:(x,y)=>({k:5*(g.model(x,y)[1]-1)})}],
  paint({ctx,p,model}){
    const a=read(model.positions);
    plot(ctx,p,a);
    dot(ctx,...g.point(2,join(a).at),16,null,p.mark,2.4);
  }});
exercise({decoration:false,
  lead:"Links von 2 gilt f(x) = x². Bei 2 und rechts davon gilt f(x) = ax + 1. Der Kreis am Ende der Parabel ist offen. Der ausgefüllte Punkt gehört zur Geraden.",
  steps:[{tag:"Anschluss",title:"Setze die Naht",question:"Ziehe den gefüllten Punkt in der Höhe oder nutze den Regler. Stelle Stetigkeit her und begründe deine Einstellung mit beiden Grenzwerten.",
    widget:knob,fields:[
      number("left","Grenzwert von links",4,{wrong:"Lass x von links gegen 2 laufen. Welcher Höhe nähert sich das Quadrat?"}),
      term("right","Grenzwert von rechts als Term in a","a","2a+1",{wrong:"Setze in der Geradengleichung x = 2 ein. Lass a als Buchstaben stehen."}),
      number("a","Gesuchte Steigung a",1.5,{wrong:"Löse 2a + 1 = 4. Ziehe zuerst 1 auf beiden Seiten ab."}),
      choice("at","Welche Regel liefert f(2)?",{left:"Nur x², denn die Parabel ist links.",neither:"Keine von beiden, da die Parabel offen ist.",right:"Nur ax + 1, denn 2 gehört zum rechten Bereich."},"right",{wrong:"Achte auf den Unterschied zwischen x < 2 und x ≥ 2."})],
    validate(v,record){
      if(record.last.pending>=0)return;
      if(!join(read(v)).continuous)return "Deine Rechnung passt. Stelle die Gerade noch auf die berechnete Steigung. Prüfe, ob ihr Anfang die Höhe der Parabel erreicht.";
    },
    hint:"Die rechte Gerade hat bei x = 2 den Wert 2a + 1. Setze ihn der Höhe gleich, auf die die Parabel zuläuft.",
    solution:"Links folgt aus x² die Grenzhöhe 4. Rechts haben Grenzwert und Funktionswert den Wert 2a + 1. Die Gleichung 4 = 2a + 1 hat nur die Lösung a = 1,5. Damit ist die Naht stetig."},
   {tag:"Knick",title:"Gleiche Höhe, gleiche Richtung?",question:"Für a = 1,5 schließt die Gerade an. Bestimme die mittleren Steigungen von 1,9 bis 2 und von 2 bis 2,1. Was folgt aus unterschiedlichen Steigungen für die Stetigkeit?",
    paper:"meadow",alt:"Zwei kurze Abschnitte enden und beginnen am gemeinsamen Punkt (2 | 4).",
    paint({ctx,p}){
      const h=plane([1.88,2.12],[3.5,4.25],[79,52,606,245]);
      chart(ctx,p,h,{dx:.05,dy:.1,xTitle:"x",yTitle:"f(x)"});
      seamGraph(ctx,p,h,join(1.5),{ink:p.ink,other:p.ink,width:2});
      for(const [a,b,c] of [[1.9,2,p.other],[2,2.1,p.mark]]){
        const A=h.point(a,join(1.5).value(a)),B=h.point(b,join(1.5).value(b));
        line(ctx,[A,[B[0],A[1]],B],p.ink,1.8,[4,5]);
        line(ctx,[A,B],c,4);dot(ctx,...A,6,c);dot(ctx,...B,6,c);
      }
      label(ctx,"Sekanten · vergrößert",380,366,{color:p.ink,size:27});
    },
    fields:[number("l","Mittlere Steigung links",3.9,{wrong:"Teile 4 − 1,9² durch 0,1."}),
      number("r","Mittlere Steigung rechts",1.5,{wrong:"Auf einer Geraden ist die Steigung konstant."}),
      choice("sense","Schluss",{break:"Unterschiedliche Sekantensteigungen erzwingen einen Sprung.",same:"Stetigkeit verlangt, dass die beiden Höhen passen. Sie verlangt keine gleichen Steigungen.",flat:"Am Anschlusspunkt muss die Steigung null sein."},"same",{wrong:"Die Stetigkeitsbedingung vergleicht die Grenzwerte der Funktion. Wo kommt darin eine Steigung vor?"})],
    hint:"Eine mittlere Steigung ist die Änderung der Höhe geteilt durch die Änderung von x. Beide Intervalle haben Breite 0,1.",
    solution:"Links ist (4 − 3,61)/0,1 = 3,9, rechts (4,15 − 4)/0,1 = 1,5. Der Höhenanschluss bleibt stetig. Zwei Messungen allein beweisen noch keinen Knick. Allgemein ist links bei Breite h > 0 die Sekantensteigung [4 − (2 − h)²]/h = 4 − h. Sie nähert sich 4. Rechts bleibt die Steigung 1,5."}
  ]
});
