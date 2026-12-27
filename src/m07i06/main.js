import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { board } from "../../shared/math/tasks/board.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { checkCenter } from "../../shared/math/models/triangle-center.js";
import { spokes } from "../../shared/math/view/loci.js";
import { cottage } from "../../shared/math/material/cottage.js";
import { line } from "../../shared/math/view/draw.js";

const base={A:[218,292],B:[532,278],C:[352,62]};
const map=board({base,operations:["angle","median","mid","cross","circle"],paper:"night",
  alt:"Dorfplan mit Häusern A links unten, B rechts unten und C am Hang. Sie liegen nicht auf einer Geraden.",
  offsets:{A:[-32,25],B:[32,25],C:[-29,-20]},
  underlay({ctx}){
    for(let i=0;i<19;i++)line(ctx,Array.from({length:80},(_,k)=>[k*10,i*27-28+29*Math.sin(.141*k+i*.36)+12*Math.cos(k*.29+i*.27)]),"#9ed0c325",1.3);
    for(const point of Object.values(base))cottage(ctx,point,{size:1.04});
  },
  overlay({ctx,p,record}){
    if(!record.done)return;
    const {center}=checkCenter(base,record.values.steps);
    spokes(ctx,p,center,Object.values(base),{disk:1});
  }});
shortTest({decoration:false,lead:"Ein Brunnen für die drei Häuser aus dem Abendfilm. Wir messen gerade Strecken im ebenen Plan. Die Häuser liegen nicht auf einer Geraden.",
 steps:[{tag:"Lageplan",title:"Gleiche Luftlinie",widget:map,
    question:"Wähle passende Hilfslinien und bestimme ihren Schnitt. Gesucht ist ein Punkt, von dem alle drei Häuser gleich weit entfernt sind.",
    fields:[choice("model","Warum reicht dieser Plan für echte Gehzeiten noch nicht?",{
      map:"Eine Karte kann keine Längen zeigen.",
      detour:"Steile Wege oder ein Umweg um einen Bach können die Gehzeit verändern.",
      short:"Die kürzeste Strecke dauert immer am längsten."},"detour",{wrong:"Stell dir eine Brücke abseits der Luftlinie vor."})],
    validate:({steps=[]})=>checkCenter(base,steps).issue,
    hint:"Welche Punkte haben zu zwei vorgegebenen Häusern denselben Abstand? Verbinde diese Bedingung für zwei Häuserpaare.",
    solution:"Der Schnitt von zwei Mittelsenkrechten liefert den Brunnen. Die dritte wird gleich im Beweis erklärt. Für Gehzeiten bräuchte man zusätzlich das Wegenetz und die Reisegeschwindigkeiten."},
  proof({tag:"Begründung",title:"Warum reicht ein Schnitt?",question:"Nenne den Brunnen P. Begründe, warum zwei Mittelsenkrechten genügen, warum die dritte ebenfalls durch P geht und warum es nur eine Lösung gibt.",
    cards:{
      trans:{text:"Damit gilt PA = PB = PC. Also liegt P auch auf der Mittelsenkrechten von AC.",needs:["ab","bc"]},
      mix:{text:"Die Winkelhalbierenden schneiden sich immer im gesuchten Brunnen.",error:"Die Winkelhalbierenden vergleichen Abstände zu Seiten. Hier geht es um die Ecken."},
      ab:{text:"Auf der Mittelsenkrechten von AB gilt PA = PB.",needs:["start"]},
      unique:{text:"Jeder passende Punkt muss auf den ersten beiden Geraden liegen. Ihr einziger Schnitt ist P.",needs:["trans"]},
      start:{text:"AB und BC sind nicht parallel. Auch ihre Mittelsenkrechten sind nicht parallel und schneiden sich genau einmal in P."},
      bc:{text:"Auf der Mittelsenkrechten von BC gilt PB = PC.",needs:["start"]}
    },
    hint:"Schreibe die beiden Gleichheiten mit dem gemeinsamen Abstand PB auf. Benutze die Ortslinie anschließend auch in der umgekehrten Richtung.",
    solution:"Weil die Häuser nicht auf einer Geraden liegen, schneiden sich die Mittelsenkrechten von AB und BC genau einmal. Dort gilt PA = PB und PB = PC. Aus PA = PC folgt, dass auch die Mittelsenkrechte von AC durch P geht. Jede Lösung muss am ersten Schnitt liegen.",
    criteria:["Ich begründe, warum sich die Hilfsgeraden genau einmal schneiden.","Beide Abstandsgleichheiten liefern auch PA = PC.","Aus der Umkehrung folgere ich die dritte Mittelsenkrechte und schließe einen zweiten Ort aus."]})],
 ending:"Der Kreis um P mit dem Radius PA geht durch alle drei Häuser. P ist der Umkreismittelpunkt."}, {title:"Eine Straße, drei Eingänge",
  question:"Die Eingänge A, B und C liegen auf einer Geraden. B liegt genau in der Mitte zwischen A und C. Kann ein Punkt irgendwo in der Ebene zu allen dreien denselben Abstand haben?",
  fields:[choice("place","Gibt es einen Treffpunkt?",{mid:"Ja, B selbst.",many:"Ja, jeder Punkt auf der Mittelsenkrechten von AC.",none:"Nein, es gibt keinen solchen Punkt."},"none",{wrong:"Prüfe auch den Abstand zu B. In B ist er null, die beiden anderen Abstände sind positiv."}),
    choice("reason","Welche Beobachtung entscheidet?",{parallel:"Die Mittelsenkrechten von AB und BC sind verschieden und parallel.",split:"Die Mittelsenkrechten fallen zusammen, weil die Straßenstücke gleich lang sind.",off:"Ein Treffpunkt darf nie außerhalb eines Dreiecks liegen."},"parallel",{wrong:"Die Mittelpunkte von AB und BC sind verschieden. Zeichne durch beide eine Senkrechte zur Straße."})],
  hint:"Ein gleicher Abstand zu A und B zwingt den Punkt auf die Mittelsenkrechte von AB. Wiederhole die Überlegung für B und C.",
  solution:"Es gibt keinen solchen Punkt. Die beiden Mittelsenkrechten stehen an verschiedenen Stellen senkrecht zur selben Geraden und schneiden sich nie."});
