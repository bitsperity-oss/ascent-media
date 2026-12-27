import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { planMeans } from "../../shared/math/models/mean-interval.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { haloLabel } from "../../shared/math/view/halo.js";
import { frac,root,pow } from "../../shared/math/view/notation.js";
import { label,dot,box,line } from "../../shared/math/view/draw.js";
import { decimal,curve } from "../../shared/math/view/plot.js";

const plan=planMeans(2,.5),higher=planMeans(2,.5,"2.576"),start=16,budget=90;
const notation=reveal({duration:3.5,paper:"meadow",
  alt:"Halbe Breite höchstens 0,5 Grad. 16 Messungen sind bereits eingeplant.",explain:"Nach Multiplikation mit Wurzel n und Division durch 0,5 folgt Wurzel n mindestens 7,84.",
  paint({ctx,p,m,model}){
    if(model.show)mathLines(ctx,p,m,[
      [0,[frac("1,96 · 2",root("n"))," ≤ 0,5"]],
      [.6,["3,92 ≤ 0,5 ·",root("n")]],
      [1.4,["7,84 ≤",root("n")]],
      [2,["n ≥",pow("7,84",2)]]],{size:40});
    else{
      label(ctx,"Planung   ·   σ = 2 °C",380,46,{size:35,color:p.ink,face:"Fraunces"});
      for(let i=0;i<start;i++)dot(ctx,95+38*i,111,12,p.other,p.ink,1.5);
      label(ctx,"16 Messungen fest eingeplant",380,159,{size:25,color:p.ink});
      line(ctx,[[98,278],[662,278]],p.mark,6);
      for(const x of [98,380,662])dot(ctx,x,278,10,p.mark,p.paper,2.4);
      for(const x of [239,521])label(ctx,"≤ 0,5 °C",x,238,{size:28,color:p.mark});
      label(ctx,"Gesamtbreite ≤ 1 °C",380,346,{size:30,color:p.ink,weight:600});
    }
  }});
const n=plan.count,g=plane([58.5,64.5],[.484,.516],[124,66,566,229]);
const lens=reveal({duration:2.5,paper:"linen",alt:"Ausschnitt der Halbbreite in Grad von 59 bis 64 Messungen. Waagerechte Grenze bei 0,5.",
  explain:"Bei 61 liegt die Halbbreite knapp über 0,5, bei 62 darunter.",
  paint({ctx,p,m,model}){
    chart(ctx,p,g,{dx:1,dy:.008,yTitle:"Halbbreite in °C",xTitle:"n",size:21});
    line(ctx,[g.point(g.x0,.5),g.point(g.x1,.5)],p.mark,3.8,[7,6]);
    curve(ctx,g,x=>3.92/Math.sqrt(x),p.other,{width:3.3,dash:[4,6]});
    for(let i=59;i<=64;i++){
      const point=plan.widthAt(i),[x,y]=g.point(i,point.half),key=i===n||i===n-1;
      dot(ctx,x,y,key?9:6,p.other,p.paper,2);
      if(key&&model.show&&m.t>=i-n+1){
        const s=i===n?1:-1;
        haloLabel(ctx,p,decimal(point.half,4),x-41*s,y+42*s,{size:24});
      }
    }
    label(ctx,"Nur ganze Anzahlen sind möglich.",367,370,{color:p.ink,size:25});
  }});
const schedule=reveal({duration:3.4,paper:"night",alt:"Plan für 16 Grundmessungen und maximal 90 weitere Zeitfenster. Neues Niveau 99 Prozent.",
  explain:"106 Fenster sind verfügbar. Die letzte benötigte Messung liegt außerhalb des Budgets.",
  paint({ctx,p,m,model}){
    label(ctx,"99 %   ·   Verfügbare Messzeiten",380,40,{color:p.ink,size:31,face:"Fraunces"});
    for(let i=0;i<(model.show?higher.count:start+budget);i++){
      const x=75+38*(i%17),y=93+35*Math.floor(i/17),missing=i>=start+budget;
      const ink=missing?p.mark:i<start?p.other:p.glow;
      box(ctx,x-13,y-12,26,24,missing?p.paper:ink,6,ink);
      if(missing&&m.t>.4){
        line(ctx,[[x-7,y-6],[x+7,y+6]],ink,2.8);
        line(ctx,[[x-7,y+6],[x+7,y-6]],ink,2.8);
      }
    }
    label(ctx,model.show?"Ein Zeitfenster fehlt":"16 geplant   +   höchstens 90 weitere",380,367,{size:26,color:p.ink,weight:600});
  }});
const scratch=(widget,example)=>calculation(widget,{example});
exercise({decoration:false,lead:"Ein Labor plant unabhängige Normalmessungen bei bekannter Einzelstreuung σ = 2 °C. 16 Messungen sind eingeplant. Die Gesamtzahl soll vor dem Versuch feststehen.",
  steps:[{tag:"Auftrag",title:"Höchstens ein halbes Grad je Seite",
    question:"Verwende für 95 % den Faktor 1,96. Löse die Bedingung 1,96 · 2/√n ≤ 0,5. Gib zuerst die noch ungerundete untere Schranke für n an. Wie viele Messungen braucht das Labor insgesamt, wie viele zusätzlich?",
    widget:scratch(notation,"(1,96*2/0,5)^2"),fields:[
      number("lower","Untere Schranke für n",String(plan.lower),{wrong:"Isoliere √n. Quadriere beide positiven Seiten ohne vorzeitiges Runden."}),
      number("all","Kleinste Gesamtzahl",n,{wrong:"Eine Anzahl knapp unter der Schranke genügt nicht. Wähle die kleinste ganze Zahl darüber."}),
      number("extra","Zusätzliche Messungen",n-start,{wrong:"16 der benötigten Messungen stehen bereits im Plan."})],
    hint:"Multipliziere mit √n und dividiere durch 0,5. Beide Faktoren sind positiv. Prüfe, welche Seite der Ungleichung größer bleiben muss.",
    solution:"3,92 ≤ 0,5√n liefert √n ≥ 7,84. Also n ≥ 7,84² = 61,4656. Die kleinste ganze Anzahl ist 62. Zu den geplanten 16 kommen 46 hinzu."},
  {tag:"Grenzfall",title:"Warum reicht eine weniger nicht?",
    question:"Berechne die halbe Intervallbreite bei 61 und 62 Messungen jeweils auf vier Nachkommastellen. Begründe, warum der Vergleich ausreicht. Nutze zum Entscheiden die ungerundeten Werte.",
    widget:scratch(lens,"3,92/sqrt(61)"),fields:[
      rounded("before","Halbbreite bei 61",decimal(plan.before.half,4),{unit:"°C",wrong:"Teile 3,92 durch √61. Vergleiche erst danach mit 0,5."}),
      rounded("at","Halbbreite bei 62",decimal(plan.at.half,4),{unit:"°C",wrong:"Runde erst das Ergebnis von 3,92/√62."}),
      choice("why","Begründung",{same:"Beide Ergebnisse ergeben auf zwei Stellen 0,50. Beide genügen.",
        few:"Die Breite nimmt mit n streng ab. Wenn 61 scheitert, scheitert jede kleinere positive Anzahl. 62 genügt.",
        chance:"Erst nach 62 Messungen sehen wir, ob sich eine Breite unter der Grenze ergibt."},"few",
        {wrong:"Beachte den Einfluss von √n im Nenner. Wäre die Breite hier von den beobachteten Einzelwerten abhängig?"})],
    hint:"Beide Breiten liegen nahe an der Schranke. Wodurch entscheidet sich ein knappes Überschreiten? Wie verändert sich der Nenner, wenn n steigt?",
    solution:"Bei 61 beträgt die Halbbreite etwa 0,5019 °C, bei 62 etwa 0,4978 °C. Nur die zweite liegt unter der Schranke. Wegen der streng fallenden Funktion 3,92/√n für n > 0 genügt auch kein kleineres n."},
  {tag:"Budget",title:"Noch sicherer bei gleicher Breite?",
    question:"Plane neu ab den ersten 16 Messungen. Höchstens 90 zusätzliche Zeitfenster sind frei. Für 99 % verwende 2,576, bei unverändert höchstens 0,5 °C Halbbreite. Wie viele Messungen braucht ihr insgesamt? Wie viele Zeitfenster fehlen? Beurteile den Vorschlag, die letzte Ablesung bei Bedarf zweimal einzutragen.",
    widget:scratch(schedule,"2,576*2/sqrt(106)"),fields:[
      number("all","Neue Mindestzahl",higher.count,{wrong:"Ersetze 1,96 schon vor dem Quadrieren durch 2,576. Runde nach oben."}),
      number("lack","Fehlende Zeitfenster",higher.count-start-budget,{wrong:"Verfügbar sind zusammen 16 + 90 Plätze. Vergleiche mit der neuen Mindestzahl."}),
      writing("copy","Empfehlung und Begründung")],
    criteria:["Ich vergleiche die ungerundete Schranke mit der verfügbaren Zahl unabhängiger Messungen.",
      "Ich erkläre, dass eine Kopie dieselbe zufällige Abweichung noch einmal einbringt und die Unabhängigkeit verletzt.",
      "Ich schlage eine durchführbare Änderung vor und nenne die Voraussetzung für die Rechnung."],
    hint:"Rechne mit dem höheren Faktor und vergleiche die Schranke mit 106. Wie viele unabhängige Informationen enthält die Kopie eines bekannten Werts?",
    solution:"n ≥ (2,576 · 2/0,5)² = 106,172416. Erst 107 Messungen reichen. Bei 106 beträgt die Halbbreite noch rund 0,500406 °C. Ein Zeitfenster fehlt. Eine Kopie wiederholt denselben Fehler und verletzt die Unabhängigkeit. Plane eine weitere unabhängige Messung unter gleichbleibenden Bedingungen oder vereinbare eine größere zulässige Halbbreite."}
  ]});
