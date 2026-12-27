import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { solvePair } from "../../shared/math/models/system.js";
import { pairPlot,coordinateWindow,lineKey } from "../../shared/math/view/system.js";
import { label } from "../../shared/math/view/draw.js";

const g=plane([-2,4],[-2,8],[60,47,359,310]),a=[-2,1,1];
const counts={line:"Unendlich viele",point:"Genau einer",empty:"Keiner"};
const reasons={
  different:"Die Steigungen sind verschieden.",
  translated:"Die Steigungen sind gleich, die y-Achsenabschnitte verschieden.",
  identical:"Nach dem Auflösen nach y stimmen beide Terme überein."};
function predict(tag,b,text,reason,hint,solution,paper){
  const pair=solvePair(a,b);
  return {tag,title:text,question:"Wie viele Punkte haben die Geraden von y = 2x + 1 und "+text+" gemeinsam? Begründe die Entscheidung.",
    widget:reveal({paper,alt:"Erste Gerade y = 2x + 1. Die zweite Regel lautet "+text+". Ihr Graph erscheint nach der Vorhersage.",
      explain:solution,
      paint({ctx,p,m,model}){
        coordinateWindow(ctx,p,g,{dy:2});
        pairPlot(ctx,p,g,a,b,{solution:pair,progress:m.range(.1,2.1),show:m.range(2,2.7)});
        lineKey(ctx,p,482,84,"y = 2x + 1",text,{span:253,size:28});
        const done=model.show&&m.t>=2.2;
        label(ctx,done?counts[pair.kind]:"?",608,257,{size:done?29:61,color:p.ink});
        if(done){
          const check=pair.kind==="point"?"S (4/3 | 11/3)":pair.kind==="line"?"0 = 0":"1 ≠ 3";
          label(ctx,check,608,324,{color:p.mark,size:29});
        }
      }}),
    fields:[choice("count","Gemeinsame Punkte",counts,pair.kind,{wrong:"Vergleiche erst die Steigungen und dann die y-Achsenabschnitte. Schau auf die gestrichelte Linie."}),
      choice("why","Begründung",reasons,reason,{wrong:"Der Faktor vor x ist die Steigung, sobald y auf der anderen Seite allein steht."})],
    hint,solution};
}
exercise({decoration:false,lead:"Eine Gerade bleibt. Die zweite wechselt. Beide Gleichungen sollen für dasselbe Paar (x | y) gelten. x und y dürfen alle reellen Zahlen sein.",
  steps:[
    predict("Erstes Paar",[1,1,5],"y = 5 − x","different","Was passiert beim Schritt um eins nach rechts mit jeder der beiden Höhen?",
      "Die erste Gerade steigt um zwei, die zweite fällt um eins. Aus 2x + 1 = 5 − x folgt 3x = 4. Es gibt genau ein Paar, nämlich (4/3 | 11/3).","tide"),
    predict("Zweites Paar",[-2,1,3],"y = 2x + 3","translated","Ziehe von beiden rechten Seiten denselben Term 2x ab. Welche Bedingung bleibt?",
      "Beide Geraden steigen mit 2 pro Schritt. Die zweite liegt immer zwei Einheiten höher. Ein gemeinsamer Punkt würde 1 = 3 erfordern, also gibt es keinen.","linen"),
    predict("Drittes Paar",[-4,2,2],"2y = 4x + 2","identical","Teile die ganze zweite Gleichung durch zwei. Auch der letzte Summand wird halbiert.",
      "Durch zwei geteilt ergibt die zweite Bedingung y = 2x + 1. Beide beschreiben dieselbe Gerade. Für jedes x passt genau das y aus der ersten Gleichung, also gibt es unendlich viele Paare.","meadow")],
  ending:"Zwei geschriebene Bedingungen können dieselbe Information tragen. Dann liegt die gestrichelte Spur über der durchgezogenen."});
