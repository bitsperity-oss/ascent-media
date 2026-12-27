import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { line } from "../../shared/math/view/draw.js";
const grid=plane([0,8],[0,21],[70,55,630,273]);
const labels={dx:1,dy:3,xTitle:"Zeit in min",yTitle:"Volumen in l"};
exercise({decoration:false,lead:"Im Becken sind anfangs 18 l. Eine Pumpe entnimmt gleichmäßig 3 l pro Minute bis zum Leerlaufen. Es fließt nichts nach.",
 steps:[
  {tag:"Zeichnen",title:"Wo beginnt und endet die Strecke?",
   question:"Zeichne den Bestand als Funktion der Zeit. Verschiebe den Startpunkt A und den Endpunkt B auf den Achsen. Die Regler bewegen dieselben Punkte.",
   ...graph({grid,paper:"tide",names:["A","B"],points:[[0,"height"],["end",0]],
     alt:"Koordinatengitter. A liegt auf der senkrechten Achse, B auf der waagerechten. Die Strecke von A nach B ist der Entwurf.",
     axes:v=>v.axes==="time"?labels:{dx:1,dy:3,xTitle:v.axes==="volume"?"Volumen in l":"?",yTitle:v.axes==="volume"?"Zeit in min":"?"},
     controls:[{key:"height",min:1,max:21,start:9,label:"A · oben"},{key:"end",min:1,max:8,start:7,label:"B · rechts"}],
     check:([[,y],[x]])=>y!==18?"Bei Minute null ist das gesamte Anfangsvolumen im Becken. Setze A auf diese Höhe.":
       x!==6?"Bei B ist der Vorrat null. Wie oft kannst du 3 l aus dem ganzen Vorrat entnehmen?":null}),
   fields:[choice("axes","Achsenbeschriftung",{
      volume:"Waagerecht Liter, senkrecht Minuten.",
      time:"Waagerecht Minuten, senkrecht Liter."},"time",{wrong:"Bei einer Funktion der Zeit ist die Zeit die Eingabe."}),
     number("probe","Volumen bei 4 Minuten",6,{unit:"l",wrong:"Lies von der Vier nach oben bis zur Linie und dann nach links."})],
   hint:"Der Punkt A zeigt den Anfangsvorrat. Berechne die Zeit bis zur Entleerung durch Division. Nimm einen dritten Punkt als Probe.",
   solution:"Waagerecht steht die Zeit in Minuten, senkrecht das Volumen in Litern. A = (0 | 18) und B = (6 | 0). Dazwischen liegt (4 | 6), denn 18 − 4 · 3 = 6."},
  {tag:"Grenzen",title:"Welche Werte kommen vor?",
   question:"Gib die größte erlaubte Eingabe und den größten auftretenden Funktionswert für diesen Vorgang an. Beide Bereiche beginnen bei null.",
   alt:"Die Strecke verbindet (0 | 18) und (6 | 0). Die waagerechte Achse reicht bis acht Minuten.",paper:"meadow",
   paint({ctx,p,model}){
     chart(ctx,p,grid,labels);
     if(model.done||model.assisted){
       line(ctx,[grid.point(0,0),grid.point(0,18)],p.other,7);
       line(ctx,[grid.point(0,0),grid.point(6,0)],p.mark,7);
     }
     series(ctx,p,grid,[[0,18],[6,0]],{r:8,active:[0,1]});
   },
   fields:[number("input","Größte Zeit",6,{unit:"min"}),number("output","Größtes Volumen",18,{unit:"l"}),
     choice("domain","Welche Aussage ist richtig?",{
       all:"Alle Zeiten von 0 bis 6 Minuten einschließlich beider Grenzen sind erlaubt.",
       six:"Nur die sieben ganzen Minuten von 0 bis 6 sind erlaubt.",
       open:"Der leere Zustand bei Minute 6 muss ausgeschlossen werden."},"all",
       {wrong:"Die Pumpe arbeitet auch zwischen vollen Minuten. Beim Abschalten kann der Bestand genau null sein."})],
   solution:"Die Definitionsmenge enthält alle Zeiten von 0 bis 6 Minuten. Die Wertemenge enthält alle Volumina von 0 bis 18 Litern. Anfang und Ende sind Teil des Vorgangs. Wie weit das Papier reicht, entscheidet darüber nicht."}],
 ending:"Die Gleichung V(t) = 18 − 3t beschreibt die Strecke erst zusammen mit 0 ≤ t ≤ 6."});
