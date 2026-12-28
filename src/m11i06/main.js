import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { atLeastOne } from "../../shared/math/models/at-least-one.js";
import { missBars } from "../../shared/math/view/miss-bars.js";
import { token } from "../../shared/math/material/coin.js";
import { label } from "../../shared/math/view/draw.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";

const goal=atLeastOne(.95),r=goal.count(.5),other=atLeastOne(.936).count(.6);
function row({ctx,p,m,model}){
  if(model.show){
    missBars(ctx,p,goal,[1,2,3,4,5].map(n=>goal.trial(n,.5)),{max:.5,progress:i=>m.stagger(i,.39,0,1.05)});
    return;
  }
  for(const [x,s] of [[225,"K"],[535,"Z"]]){
    token(ctx,x,160,103,{text:s,silver:s==="Z"});
    label(ctx,"1/2",x,315,{color:p.ink,size:48,face:"Fraunces"});
  }
}
const second=atLeastOne(.936),places=seedTray(5);
const seeds=reveal({paper:"tide",duration:3,alt:"Eine Reihe offener Plätze. Jeder Samen keimt mit Chance 0,6.",
  explain:({done})=>done?"Bei drei Samen liegt die leere Reihe genau auf der Grenze. Das genügt.":"Frage zuerst nach der Reihe, in der gar nichts wächst.",
  paint({ctx,p,m,model}){
    if(model.done){
      missBars(ctx,p,second,[1,2,3,4].map(n=>second.trial(n,.6)),{max:.5,digits:2,progress:i=>m.stagger(i,.35,0,1)});
      return;
    }
    places(ctx,380,150,560,[0,0,0,0,0],{known:0});
    label(ctx,"Jeder Samen keimt mit Chance 0,6",380,268,{size:29,color:p.ink});
    label(ctx,"Wie viele Plätze brauchst du?",380,322,{size:29,color:p.mark});
  }});
shortTest({
  lead:"Wirf eine faire Münze unabhängig. Kopf zählt als Treffer.",
  steps:[{title:"Mindestens 95 %",question:"Wie viele Würfe brauchst du mindestens, damit wenigstens einmal Kopf mit einer Wahrscheinlichkeit von 95 % oder mehr fällt? Belege die kleinste Zahl n durch zwei exakte Chancen.",
    widget:reveal({paint:row,paper:"meadow",alt:"Zwei gleich wahrscheinliche Seiten der Münze.",
      explain:"Die Chance auf keinen Treffer halbiert sich bei jedem Wurf. Beim vierten liegt sie über 5 Prozent, beim fünften darunter."}),
    fields:[number("n","Kleinste Wurfzahl n",r.value,{wrong:"Reicht die Chance mit einem Wurf weniger auch schon? Prüfe die Schwelle von beiden Seiten."}),
      number("before","Kein Kopf in n − 1 Würfen",String(r.before.miss),{wrong:"Alle Würfe vor dem letzten müssen Zahl zeigen. Multipliziere für jeden mit 1/2."}),
      number("at","Kein Kopf in n Würfen",String(r.at.miss),{wrong:"Eine weitere Zahl halbiert die verbleibende Wahrscheinlichkeit."})],
    hint:"Berechne zuerst die Wahrscheinlichkeit für gar keinen Treffer. Wie viel darf für diesen Fall noch übrig bleiben?",
    solution:"Der einzige Weg ohne Kopf ist eine Folge, in der immer Zahl fällt. Nach vier Würfen hat sie die Chance (1/2)⁴ = 1/16 = 6,25 %, nach fünf noch 1/32 = 3,125 %. Erst bei n = 5 liegt die Chance für mindestens einen Kopf bei 31/32 und damit über 95 %."}]},
  {title:"Wenn das Ziel genau erreicht wird",widget:seeds,question:"Ein Samen keimt mit Chance 0,6. Wie viele unabhängige Samen brauchst du mindestens für eine Chance von wenigstens 93,6 % auf einen oder mehrere Keimlinge?",
    fields:[number("count","Kleinste Zahl",other.value,{wrong:"Achte auf „wenigstens“. Ein exakter Treffer auf der Grenze zählt mit."}),
      number("miss","Keiner keimt bei dieser Zahl",String(other.at.miss),{wrong:"Die Gegenchance für einen Platz ist 0,4. Potenziere sie mit deiner Anzahl."}),
      number("less","Mindestens einer keimt bei einem Samen weniger",String(other.before.hit),{wrong:"Hier ist der Erfolg gesucht. Ziehe die Wahrscheinlichkeit für lauter leere Plätze von 1 ab."}),
      choice("bound","Darf das Ziel genau getroffen werden?",{no:"Nein, die leere Reihe muss unter 6,4 % liegen.",yes:"Ja, höchstens 6,4 % für die leere Reihe reichen."},"yes",{wrong:"Formuliere die Bedingung zuerst als ≥."})],
    hint:"Nutze für n Samen 1 − 0,4ⁿ. Im letzten Zahlenfeld setzt du n − 1 ein.",
    solution:"Bei zwei Samen beträgt die Chance auf mindestens einen Keimling 1 − 0,4² = 0,84. Bei drei bleibt die Schale mit Chance 0,4³ = 0,064 leer. Die Gegenchance ist genau 0,936. Drei Samen genügen."});
