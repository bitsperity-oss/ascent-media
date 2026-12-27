import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { halfWay,float3,difference,inner } from "../../shared/math/models/triple.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { planeGrid,spot3,vector3 } from "../../shared/math/view/space.js";
import { line,polygon,label } from "../../shared/math/view/draw.js";

const V=[[0,0,0],[4,0,2],[8,4,0],[2,6,0]];
const mid=V.map((a,i)=>halfWay(a,V[(i+1)%4]));
const [p,q,r,s]=mid,U=difference(q,p),W=difference(r,q);
const c=spaceFrame({target:[4,3,0],center:[380,194],yaw:.25,pitch:1.21,unit:52,box:[[0,8],[0,6],[0,2]]});
function panel({ctx,p}){
  planeGrid(ctx,p,c,2,{fill:p.grid,steps:[2,2,1]});
  const m=mid.map(float3);
  line(ctx,[c.project([4,0,0]),c.project(V[1])],p.ink,2.4,[4,5]);
  polygon(ctx,V.map(c.project),null,p.ink,3.8);
  polygon(ctx,m.map(c.project),p.other+"32",p.other,3);
  for(const [i,z] of [[0,1],[3,2],[1,2],[0,3]])vector3(ctx,p,c,m[i],m[z],{ink:i+z===1||i+z===5?p.mark:p.other,head:16});
  for(const [i,v] of V.entries())spot3(ctx,p,c,v,{name:"ABCD"[i],ink:p.ink,offset:[[-22,15],[3,25],[24,4],[-25,3]][i]});
  for(const [i,v] of m.entries())spot3(ctx,p,c,v,{name:"PQRS"[i],ink:p.mark,offset:[[-6,25],[20,18],[22,-14],[-22,-10]][i]});
  label(ctx,"B liegt zwei Einheiten über der Grundebene",380,366,{size:24,color:p.ink});
}

exercise({decoration:false,lead:"M und N sind die Mittelpunkte von AB und AC im nicht entarteten Dreieck ABC. Die kleinen Buchstaben stehen für die Ortsvektoren der jeweiligen Punkte.",
  steps:[proof({tag:"Beweis",title:"Ein Pfeil zwischen zwei Mitten",
    question:"Zeige, dass MN parallel zu BC und halb so lang ist. Verwende den Pfeil von M nach N. Ordne die gültigen Aussagen oder formuliere den Beweis selbst.",
    cards:{
      remove:{text:"Im Zähler fällt a weg. Es bleibt n − m = (c − b)/2.",needs:["subtract"]},
      add:{text:"Der Pfeil von M nach N ist die Summe m + n, weil beide Vektoren denselben Ursprung haben.",error:"Bei einer Verschiebung der ganzen Figur würde die Summe zweimal mitwandern. Ein Verbindungspfeil muss unverändert bleiben."},
      m:{text:"Aus der Mitte von AB folgt m = (a + b)/2."},
      direction:{text:"Der Vektor c − b führt von B nach C und ist ungleich null. Der Faktor 1/2 ist positiv, also sind beide Pfeile gleich gerichtet und die Strecken parallel.",needs:["remove"]},
      reverse:{text:"Der Pfeil von M nach N ist m − n. Er hat die gleiche Richtung wie c − b.",error:"Verwende Ziel minus Start. Bei umgekehrter Reihenfolge ändert sich das Vorzeichen. Die Länge allein würde den Fehler nicht zeigen."},
      n:{text:"Die Mitte von AC liefert n = (a + c)/2."},
      length:{text:"Bei Multiplikation mit 1/2 wird die Länge ebenfalls mit 1/2 multipliziert. Daher gilt |MN| = |BC|/2.",needs:["remove"]},
      subtract:{text:"Für den Pfeil von M nach N berechne ich n − m = ((a + c) − (a + b))/2.",needs:["n","m"]}},
    criteria:["Ich bilde beide Mittelpunkte mit ihren Ortsvektoren, ohne eine spezielle Lage vorauszusetzen.",
      "Ich verwende Ziel minus Start, löse die Klammern auf und erhalte die Hälfte des Pfeils von B nach C.",
      "Ich folgere Richtung und Länge aus dem positiven Faktor und nutze, dass B und C verschieden sind."],
    hint:"Der gemeinsame Summand a/2 sollte im Verbindungspfeil verschwinden. Achte beim Subtrahieren auf beide Vorzeichen in der zweiten Klammer.",
    solution:"m = (a + b)/2 und n = (a + c)/2. Also ist n − m = (a + c − a − b)/2 = (c − b)/2. Weil B und C verschieden sind, bestimmt c − b eine Richtung. Der Faktor 1/2 erhält sie und halbiert die Länge. Damit gilt beides für jedes solche Dreieck, auch im Raum."}),
  {tag:"Räumlicher Rahmen",title:"Vier Mitten, eine Ebene",
    question:"A = (0 | 0 | 0), B = (4 | 0 | 2), C = (8 | 4 | 0), D = (2 | 6 | 0). P, Q, R, S sind die Mitten von AB, BC, CD, DA. Bestimme die Pfeile PQ, SR und QR mithilfe der Diagonalen. Berechne das Skalarprodukt von PQ und QR. Was folgt für das innere Viereck?",
    paint:panel,paper:"meadow",alt:"Ein räumlicher Rahmen ABCD und seine vier Seitenmitten P, Q, R, S in dieser Reihenfolge. Die Pfeile führen von P nach Q, S nach R, Q nach R und P nach S.",
    fields:[tripleField("pq","Von P nach Q",U,{wrong:"Im Dreieck ABC ist B die gemeinsame Ecke. Die gegenüberliegende Seite führt von A nach C."}),
      tripleField("sr","Von S nach R",difference(r,s),{wrong:"Betrachte das Dreieck ADC. Die Verbindung von S nach R hat dieselbe Richtung wie AC."}),
      tripleField("qr","Von Q nach R",W,{wrong:"In BCD gehört diese Mittellinie zur Diagonalen von B nach D. B liegt höher."}),
      number("dot","Skalarprodukt PQ · QR",String(inner(U,W)),{wrong:"Multipliziere gleichnamige Komponenten und addiere die drei Produkte."}),
      choice("claim","Form und Lage",{
        outside:"Die Mitten können nicht in einer Ebene liegen, weil B erhöht ist.",
        right:"Vier Mittellinien liefern stets ein Rechteck.",
        plane:"PQ und SR sind gleich als Pfeile. Zusammen mit QR spannen sie hier ein ebenes Parallelogramm auf. Der Winkel ist kein rechter."},"plane",
        {wrong:"Ergänze zu zwei nicht parallelen Pfeilen ihre verschobenen Kopien. Was würde ein rechter Winkel für das Skalarprodukt bedeuten?"})],
    hint:"Zweimal liefert die Mittellinie die halbe Diagonale AC und zweimal die halbe Diagonale BD. Überlege, was bei einer Umkehrung der Laufrichtung mit dem Vorzeichen geschieht.",
    solution:"PQ und SR sind beide (C − A)/2 = (4 | 2 | 0). QR und PS sind (D − B)/2 = (−1 | 3 | −1). Beide Richtungen sind unabhängig. Von P gelangt man durch ihre Summe nach R. Also liegen alle vier Mitten in der von ihnen aufgespannten Ebene und bilden dort ein Parallelogramm. Das Skalarprodukt beträgt −4 + 6 = 2. Die Seiten stehen nicht senkrecht."}
  ]});
