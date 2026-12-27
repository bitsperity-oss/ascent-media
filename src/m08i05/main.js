import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { branching } from "../../shared/math/tasks/branching.js";
import { chanceTree } from "../../shared/math/view/chance-tree.js";
import { urn } from "../../shared/math/models/urn.js";
const tree=urn({R:4,G:3});
const names={R:"Rot",G:"Gelb"};
const mixed=([x,y])=>x!==y;
const options={RR:"Rot · Rot",RG:"Rot · Gelb",GR:"Gelb · Rot",GG:"Gelb · Gelb"};
exercise({decoration:false,lead:"Vier rote und drei gelbe Kugeln. Wir ziehen zweimal blind ohne Zurücklegen. Gesucht ist die Chance auf zwei verschiedene Farben.",
 steps:[{tag:"Baum",title:"Zeichne alle Äste",
    question:"Wähle Ausgangspunkt, Zielfarbe und Astwahrscheinlichkeit. Zeichne beide ersten Äste und die vier Fortsetzungen. Ein erneuter Eintrag ersetzt den alten. Die Brüche werden gekürzt.",
    ...branching(tree,{names,explain:n=>n.path.length===1?"Beim Start zählst du sieben Kugeln.":"Nach "+names[n.path[0]]+" liegen sechs Kugeln im Beutel. Nur von der zuerst gezogenen Farbe fehlt eine."}),
    fields:[multi("event","Welche vollständigen Pfade zählen?",options,["RG","GR"],{wrong:"Die erste Farbe ist nicht festgelegt. Prüfe für beide Reihenfolgen, ob genau eine Kugel jeder Farbe dabei ist."})],
    hint:"Vom Start führen 4/7 nach Rot und 3/7 nach Gelb. Nach Rot bleiben 3 rote und 3 gelbe, nach Gelb 4 rote und 2 gelbe. An jedem Knoten muss die Summe der beiden Brüche eins sein.",
    solution:"Der erste Zug hat die Äste R mit 4/7 und G mit 3/7. Nach R gelten 3/6 und 3/6, nach G gelten 4/6 und 2/6, jeweils für Rot und Gelb. Die gemischten Wege sind RG und GR."},
   {tag:"Wege",title:"Erst entlang, dann zusammen",question:"Gib die Wahrscheinlichkeit jedes gemischten Pfades an. Berechne daraus die Wahrscheinlichkeit für verschiedene Farben.",
    alt:"Start mit 4/7 für Rot und 3/7 für Gelb. Nach Rot je 3/6. Nach Gelb 4/6 für Rot und 2/6 für Gelb. Markiert sind RG und GR.",
    paper:"linen",paint({ctx,p,model}){
      chanceTree(ctx,p,tree,{focus:n=>n.path.length===1||mixed(n.path),totals:n=>Number(model.done&&mixed(n.path))});
    },
    fields:[number("rg","P(RG)",tree.leaves[1].mass.toString(),{wrong:"Nach dem ersten Rot bleiben drei gelbe Kugeln unter sechs. Multipliziere diese Chance mit 4/7."}),
      number("gr","P(GR)",tree.leaves[2].mass.toString(),{wrong:"Der erste gelbe Griff hat die Chance 3/7. Danach sind noch vier rote unter sechs Kugeln da."}),
      choice("rule","Warum dürfen die Pfade addiert werden?",{alone:"Sie schließen einander aus und erfassen alle passenden Fälle.",equal:"Sie sind gleich wahrscheinlich. Das genügt immer zum Addieren."},"alone",
        {wrong:"Entscheidend ist, ob ein einziger Versuch auf beiden Wegen enden kann."}),
      number("p","P(zwei Farben)",tree.event(mixed).toString(),{wrong:"Beide Reihenfolgen liefern je einen Beitrag. Zähle jeden genau einmal."})],
     solution:"P(RG) = 4/7 · 3/6 = 2/7. P(GR) = 3/7 · 4/6 = 2/7. Beide Wege schließen einander aus. Ihre Summe ist 4/7."}],
   ending:"Die Faktoren unterscheiden sich, die Produkte sind gleich. In beiden Richtungen kannst du vier rote mit drei gelben Kugeln paaren."});
