import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { chord } from "../../shared/math/models/chord.js";
import { splitSight } from "../../shared/math/models/inscribed.js";
import { splitDiagram } from "../../shared/math/view/inscribed.js";
import { label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const route=chord([216,201],149,108);
function diagram(n,alt,paper){
  const v=splitSight(route,n);
  return {alt,paper,paint({ctx,p,model}){
    splitDiagram(ctx,p,v,{opposite:model.done?1:0});
    for(const [i,t] of [v.a,v.b].entries()){
      const x=570,y=84+87*i;
      label(ctx,"∠"+t.name+"CD = "+decimal(t.alpha,1)+"°",x,y,{color:i?p.other:p.mark,size:32,max:316});
    }
    label(ctx,"∠ACB = "+(model.done?decimal(v.sight,1)+"°":"?"),570,281,{color:p.ink,size:36});
  }};
}
const method=key=>choice("op","Was liefert den Blickwinkel?",{add:"Zwei positive Teilwinkel nebeneinander addieren",sub:"Den kleineren positiven Winkel vom größeren abziehen",one:"Ein Teilwinkel ist null. Nur ein Dreieck wird gebraucht"} ,key,
  {wrong:"Vergleiche die Richtung CD mit den Richtungen CA und CB. Trennt CD die Schenkel, fällt es mit einem zusammen oder liegt es außerhalb?"});
const angles=(sight,opp)=>[number("sight","Winkel bei C",sight,{unit:"°",wrong:"Wende deine Rechenart auf die beiden Winkel bei C an."}),
  number("arc","Winkelmaß des Bogens AB ohne C",opp,{unit:"°",wrong:"Zu jedem Teil bei C gehört am Mittelpunkt das doppelte Winkelmaß. Verwende dieselbe Rechenart."})];
exercise({decoration:false,lead:"A, B, C sind verschiedene Punkte auf demselben Kreis. Der Durchmesser CD geht durch O. α ist der Winkel ACD, β der Winkel BCD. Der Gegenbogen von A nach B enthält C nicht.",
 steps:[{tag:"Lage I",title:"Wohin zeigt CD?",question:"Wähle die passende Rechenart für den Winkel ACB. Bestimme den Winkel bei C und das Maß des Gegenbogens.",
   ...diagram(228,"Der Strahl CD liegt zwischen CA und CB. Die beiden Winkel bei C sind 24° und 30°.","meadow"),
   fields:[method("add"),...angles(54,108)],hint:"Die beiden Winkel liegen nebeneinander und haben nur den Hilfsstrahl als gemeinsame Begrenzung.",
   solution:"O liegt im Inneren. α + β = 24° + 30° = 54°. Die Bögen AD und DB ergeben 48° + 60° = 108°."},
 {tag:"Lage II",title:"Was steckt im größeren Winkel?",question:"Dasselbe Lichtpaar, ein anderer Standort. Welche Teile teilen sich die beiden Winkel? Bestimme wieder den Blickwinkel und den Gegenbogen.",
   ...diagram(144,"CA und CB liegen auf derselben Seite von CD. Die Winkel 18° und 72° liegen ineinander.","tide"),
   fields:[method("sub"),...angles(54,108)],hint:"Beide Winkel starten beim Hilfsstrahl und laufen in dieselbe Richtung. Nur ihr Unterschied bleibt zwischen den Blickstrahlen.",
   solution:"O liegt außerhalb. Der Blickwinkel ergibt sich aus 72° − 18° = 54°. Bei O ziehen wir entsprechend 144° − 36° ab und erhalten 108°."},
 {tag:"Lage III",title:"Ein Punkt mit zwei Namen",question:"Hier ist der Durchmesser CD zugleich eine Seite des Winkels. Welche Überlegung bleibt verwendbar?",
   ...diagram(180,"D fällt auf A. Daher ist der Winkel ACD null, der Winkel BCD hat 54°.","linen"),
   fields:[method("one"),...angles(54,108)],hint:"Für D = A bilden O, C, A kein Dreieck. Im Dreieck OCB sind OC und OB gleich lang.",
   solution:"O liegt auf CA. α = 0. Das einzige benötigte Dreieck OCB liefert den Außenwinkel bei O als 2β = 108°. Bei C sind es 54°."},
 proof({tag:"Beweis",title:"Von drei Bildern zu allen Kreisen",question:"Beweise, dass der Gegenbogen bei O das doppelte Winkelmaß von ACB besitzt. Begründe die Verdopplung am Dreieck und die Vollständigkeit der Fälle. Ordne die Bausteine oder schreibe selbst.",
   cards:{
     example:{text:"In allen drei Bildern kommen 54° und 108° vor. Daher gilt der Satz allgemein.",error:"Drei Standorte sind Beispiele. Für den Beweis brauchen wir beliebige Kreispunkte."},
     base:{text:"Zu jedem Endpunkt P aus A, B mit P ≠ D gilt OP = OC. Die Basiswinkel bei P und C im Dreieck OPC sind gleich.",needs:["draw"]},
     draw:{text:"Für beliebige verschiedene A, B, C auf einem Kreis zeichne den Durchmesser CD durch O."},
     out:{text:"Liegt O außerhalb, ziehen wir bei C den kleineren Winkel vom größeren ab. Beim Gegenbogen ziehen wir entsprechend die kleineren Bogenanteile ab.",needs:["double"]},
     edge:{text:"Liegt O auf einem Schenkel, fällt D auf dessen Endpunkt. Der andere Schenkel liefert allein den ganzen Winkel und Gegenbogen.",needs:["double"]},
     inside:{text:"Liegt O im Inneren, addieren wir die Winkel bei C und die beiden zugehörigen Bogenanteile. D liegt zwischen A und B auf dem Gegenbogen.",needs:["double"]},
     double:{text:"Der Außenwinkel POD ist die Summe der beiden Basiswinkel. Der Bogen PD ohne C hat also das doppelte Maß von PCD.",needs:["base"]},
     done:{text:"Damit sind alle Lagen erfasst. Summe, Differenz und Einzelwinkel verdoppeln sich gleichermaßen. Der Gegenbogen misst zweimal ∠ACB.",needs:["out","edge","inside"]}
   },
   hint:"Der Radius hilft bei jedem Dreieck. Trenne dann nach der Lage von O relativ zum Winkel ACB. Die drei Fälle dürfen untereinander die Reihenfolge wechseln.",
   solution:"CD ist ein Durchmesser. In OCP gilt OP = OC, also ist der Außenwinkel POD gleich 2∠PCD. Je nach Lage von O ist der Blickwinkel α + β, |α − β| oder der einzige von null verschiedene Teilwinkel. Die Bogenanteile werden entsprechend addiert, subtrahiert oder einzeln genommen. In jedem Fall ergibt sich der Faktor 2.",
   criteria:["Ich beginne bei beliebigen drei verschiedenen Punkten auf einem Kreis.","Ich leite die Verdopplung mit gleichen Radien und dem Außenwinkel her.","Ich unterscheide Innenlage, Außenlage und Schenkellage und ordne in jedem Fall den Bogen ohne C zu."]}),
 {tag:"Gegenbogen",title:"Der größere Bogen zählt",question:"C liegt jetzt auf dem kleinen Bogen. Berechne Blickwinkel und Gegenbogen. Weshalb darfst du hier den kleineren Mittelpunktswinkel nicht einfach halbieren?",
   ...diagram(48,"CD liegt im Blickwinkel. Die beiden Teilwinkel sind 66° und 60°. C liegt zwischen A und B auf dem kurzen Bogen.","clay"),
   fields:[...angles(126,252),choice("reason","Welcher Bogen?",{small:"Immer der kürzeste",far:"Derjenige ohne C, hier länger als ein Halbkreis"},"far",{wrong:"Der kleine Bogen enthält den Beobachter."})],
   hint:"Addiere 66° und 60°. Der zugehörige Mittelpunktswinkel darf größer als 180° sein.",
   solution:"66° + 60° = 126°. Der Bogen ohne C misst 132° + 120° = 252°. Der kleine Bogen enthält C und hat 108°. Dessen Hälfte wäre der Winkel auf der anderen Seite der Sehne."}]});
