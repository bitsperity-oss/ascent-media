import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,multi } from "../../shared/math/tasks/answer.js";
import { urnDraw } from "../../shared/math/tasks/urn-draw.js";
import { urn } from "../../shared/math/models/urn.js";

function trial(replace){
  const tree=urn({R:2,W:1},2,{replace});
  const names={R:"Rot",W:"Weiß"};
  const options={RR:"Rot · Rot",RW:"Rot · Weiß",WR:"Weiß · Rot",WW:"Weiß · Weiß"};
  return {tag:replace?"Versuch A":"Versuch B",title:replace?"Die erste Kugel kommt zurück":"Die erste Kugel bleibt draußen",
    question:"Ziehe zweimal. Rechts entsteht das Protokoll deiner beiden Züge. Markiere danach alle möglichen Farbfolgen, auch solche, die du diesmal nicht gezogen hast.",
    widget:urnDraw(tree,{names,alt:"Ein Beutel mit anfangs zwei roten und einer weißen Kugel. Das Protokoll vermerkt zuerst die erste, dann die zweite Farbe.",paper:replace?"meadow":"tide"}),
    fields:[multi("space","Mögliche Folgen",options,tree.leaves.map(n=>n.path.join("")),{wrong:replace?"Überlege nach jeder ersten Farbe neu. Der Beutel enthält vor dem zweiten Griff wieder alle drei Kugeln.":"Streiche in Gedanken nach dem ersten Griff genau eine Kugel. Welche Farben bleiben jeweils übrig?"}),
      replace?choice("claim","Was belegt dein einzelner Versuch?",{
        some:"Die gezogene Folge kann vorkommen.",
        all:"Nur diese Folge ist möglich.",
        equal:"Alle möglichen Folgen sind gleich wahrscheinlich."},"some",{wrong:"Eine Beobachtung zeigt eine Möglichkeit. Du kennst dadurch noch nicht alle Wahrscheinlichkeiten."}):
      choice("claim","Nach Weiß im ersten Zug …",{
        both:"sind beim zweiten Griff beide Farben möglich.",
        forced:"ist die einzige weiße Kugel draußen. Der zweite Griff ist sicher rot.",
        empty:"ist der Beutel leer."},"forced",{wrong:"Im Beutel waren zwei rote Kugeln und nur eine weiße."})],
    validate:({path})=>path?.length===2?null:"Führe zuerst beide Züge aus und lies die Reihenfolge im Protokoll.",
    hint:replace?"Beginne einmal mit Rot und einmal mit Weiß. Nach dem Zurücklegen gibt es jeweils wieder zwei Farben.":"Schreibe zuerst alle Paare mit Rot am Anfang auf. Was bleibt im Beutel, wenn Weiß zuerst kommt?",
    solution:replace?"RR, RW, WR und WW sind möglich. Obwohl es nur eine weiße Kugel gibt, kannst du sie nach dem Zurücklegen ein zweites Mal ziehen.":"RR, RW und WR sind möglich. Die zweite rote Kugel ermöglicht RR. WW scheidet aus, weil die einzige weiße Kugel nach dem ersten weißen Zug fehlt."};
}
exercise({decoration:false,lead:"Zwei rote Kugeln und eine weiße. Jede einzelne Kugel im Beutel hat beim nächsten blinden Griff dieselbe Chance.",
  steps:[trial(true),trial(false)],
  ending:"Rot vor Weiß und Weiß vor Rot sind zwei verschiedene Wege. Bei der Frage nach beiden Farben zählen später beide."});
