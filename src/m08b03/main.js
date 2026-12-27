import { exercise } from "../../shared/math/tasks/exercise.js";
import { patchwork } from "../../shared/math/tasks/patchwork.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { splitSquare } from "../../shared/math/models/dissection.js";
import { arraySquare,lengths } from "../../shared/math/scenes/square.js";
import { label } from "../../shared/math/view/draw.js";
const names=["Links unten","Links oben","Rechts unten","Rechts oben"];
const parts=splitSquare(10,2).map(({x,y,id,w,h},i)=>({
  id,x:x-w/2,y:y-h/2,w,h,name:names[i],layer:i===0?"inside":"rim"
}));
exercise({decoration:false,lead:"Ein quadratischer Steg hat 12 m Seitenlänge. Oben und rechts nehmen wir je einen 2 m breiten Streifen weg. Beide Streifen werden zunächst über die volle Länge berechnet.",
 steps:[
  {tag:"Markieren",title:"Wo wurde doppelt gezählt?",
    question:"Färbe nur die gemeinsame Fläche beider Streifen durch Antippen. Vervollständige dann die Rechnung für den verbleibenden Steg.",
    widget:patchwork({width:12,height:12,parts,measure:1,title:"Jedes Kästchen entspricht 1 m².",materials:{inside:"#6184432b",rim:"#e693445a"},
      legend:"Wähle die gemeinsame Teilfläche."}),
    validate:({patches=[]})=>patches.length===1&&patches[0]==="bb"?null:
      patches.includes("aa")?"Die Mitte links unten bleibt erhalten. Wo überlagern sich der obere und der rechte Streifen?":"Suche nur die Kästchen, die zugleich höchstens zwei Meter vom oberen und vom rechten Rand entfernt sind.",
    fields:[number("cut","Summe beider vollen Streifen",48,{unit:"m²",wrong:"Ein einzelner voller Streifen misst 12 m mal 2 m."}),
      number("back","Korrektur",4,{unit:"m²",prefix:"144 − Summe +",wrong:"Die Überschneidung hat auf beiden Seiten die Breite eines Streifens."}),
      number("rest","Verbleibende Fläche",100,{unit:"m²",wrong:"Ziehe beide vollen Streifen ab und gib die doppelt abgezogene Fläche einmal zurück."})],
    hint:"Zähle die letzten zwei Spalten und die ersten zwei Zeilen. Wie viele Kästchen kommen in beiden Zählungen vor?",
    solution:"Oben rechts liegen 2 · 2 = 4 m² in beiden Streifen. 144 − 2 · 12 · 2 + 4 = 100. Zur Probe ist das Restquadrat 10 m breit und 10 m lang."},
  {tag:"Verallgemeinern",title:"Ein Rand der Breite b",
    question:"Die ganze Seite heißt jetzt a, die Streifenbreite b mit 0 < b < a. Gib den Korrekturterm an und entscheide, warum er positiv ist.",
    paper:"meadow",alt:"Im großen Quadrat sind oben und rechts die beiden Streifen zu sehen. Ihre gemeinsame Ecke bildet ein Quadrat mit Seitenlänge b.",
    paint({ctx,p,model}){
      arraySquare(ctx,p,180,90,{x:245,y:66,values:["(a−b)²","","",model.done?"b²":"?"]});
      lengths(ctx,p,245,66,180,90,{left:"a−b",right:"b"});
      label(ctx,model.done?"(a−b)² = a² − 2ab + b²":"(a−b)² = a² − 2ab + ?",380,373,{size:31,color:p.ink,face:"Fraunces"});
    },
    fields:[expression("corner","Korrekturterm","b^2",{symbols:["a","b"],prefix:"a² − 2ab +",wrong:"Betrachte Länge und Breite des gemeinsamen Quadrats."}),
      choice("why","Warum addieren wir ihn?",{extra:"Weil das Eckstück zum Restquadrat gehört.",
        twice:"Die Ecke war einmal enthalten. Nach zweimaligem Abziehen fehlt sie einmal zu viel."},"twice",
        {wrong:"Der verbleibende Steg liegt links unten. Zähle für die Ecke oben rechts plus eins, minus eins, minus eins."})],
    hint:"Die Bilanz der Ecke soll am Ende null sein. Am Anfang war sie genau einmal enthalten.",
    solution:"Die Korrektur ist b · b = b². Für die Ecke erhalten wir 1 − 1 − 1 + 1 = 0. So ergibt sich (a−b)² = a² − 2ab + b². Durch Ausmultiplizieren gilt diese zweite binomische Formel auch ohne die Längenbedingung."}],
 ending:"Die zweite binomische Formel entsteht auch aus der ersten, wenn du b durch −b ersetzt. Das Quadrat von −b ist b²."});
