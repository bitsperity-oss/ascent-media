import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { lineFamily } from "../../shared/math/tasks/line-family.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { exactRoot } from "../../shared/math/tasks/surd.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { endView } from "../../shared/math/models/plane-window.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { axes3,planeGrid,spot3 } from "../../shared/math/view/space.js";
import { quartz } from "../../shared/math/material/quartz.js";
import { decimal } from "../../shared/math/view/plot.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";

const wall=quartz(645),g=spaceLine([2,0,3],[-1,1,-1]);
const full=[[-1,4],[-1,4],[-1,4]],region=[[0,4],[0,4],[0,4]];
const along=spaceFrame({box:full,...endView([1,-1,1]),view:[140,18,480,264]});
const section=lineWindow(g,region);
function strata(ctx,c,a,opaque=false){
  const colors=opaque?["#6de5dd","#ffc47c","#cfb6ff"]:["#1b7180","#bd4e23","#785aa2"];
  glassPlanes(ctx,c,[[1,1,0,2],[0,1,1,3],[1,0,-1,a]].map((row,i)=>({row,ink:colors[i],stroke:opaque?5:2,alpha:.31})));
}
function field({ctx,p,model}){
  wall(ctx,0);
  strata(ctx,along,model.pos/2,true);
  dot(ctx,...along.project([2,0,3]),7.5,"#fff7bf","#132433",2);
  box(ctx,30,298,700,89,"#0c1d2bea",15);
  line(ctx,[[60,329],[700,329]],"#fff2d6",2.5);
  for(let i=-6;i<=6;i++){
    const x=model.at(i);
    line(ctx,[[x,323],[x,337]],"#fff8dc",2);
    if(!(i%2))label(ctx,decimal(i/2),x,362,{color:"#fff4d2",size:24});
  }
  dot(ctx,model.at(model.pos),329,13,"#dfcaff","#36204c",2.1);
}
function whole({ctx,p,model}){
  const c=spaceFrame({box:full,yaw:2.55,pitch:.42,view:[57,32,635,334]});
  strata(ctx,c,-1);
  if(model.done)path3(ctx,c,lineWindow(g,full),p.ink,{width:5});
}
function real({ctx,p,model}){
  const c=spaceFrame({box:region,view:[82,44,602,288],yaw:2.32,pitch:.36});
  planeGrid(ctx,p,c,2);
  axes3(ctx,p,c,{labels:true});
  path3(ctx,c,section,p.mark);
  for(const [t,name,offset] of [[0,"A",[18,-20]],[2,"B",[-16,-24]]]){
    if(model.done)spot3(ctx,p,c,section.at(t),{name,offset});
  }
}
function trace({ctx,p,model}){
  real({ctx,p,model:{done:true}});
  label(ctx,model.done?"|AB| = 2√3 m":"|AB| = ?",380,368,{size:32,face:"Fraunces",color:p.mark});
}
exercise({decoration:false,lead:"Im Tal modellieren wir drei Gesteinsgrenzen als Ebenen. Die Koordinaten messen wir in Metern. Es gelten I  x + y = 2, II  y + z = 3 und III  x − z = a.",steps:[
  {tag:"Lage",title:"Welche Lage ist möglich?",question:"Blicke entlang der Schnittgeraden von I und II. Ihr Bild ist der helle Punkt. Stelle die violette Ebene so ein, dass sie ihn enthält. Welche Rechnung beweist, dass keine andere Lage geht?",
    widget:pointer({key:"shift",label:"Lage von III",min:-6,max:6,start:3,alt:"Linien für drei Ebenen in Kantenansicht. Bestimme a rechnerisch aus der Differenz von I und II.",
      describe:i=>"x − z = a = "+decimal(i/2),paint:field}),
    validate:({shift})=>shift!==-2?"Die dritte Ebene verfehlt die gemeinsame Spur. Berechne x − z als Differenz der beiden Summen.":null,
    fields:[choice("reason","Notwendige Bedingung",{reverse:"II − I liefert x − z = 1.",fixed:"I − II liefert x − z = 2 − 3.",select:"Für jeden Wert a kann ich z passend wählen."},"fixed",{wrong:"In II − I steht links z − x. Achte auf die Reihenfolge."})],
    hint:"Ziehe y + z von x + y ab. Der gemeinsame Summand y fällt weg.",
    solution:"Für jeden gemeinsamen Punkt gilt x − z = (x + y) − (y + z) = −1. Damit scheidet jedes a außer −1 aus. Das begründet die Aussage auch zwischen den sichtbaren Stufen."},
  {tag:"Gerade",title:"Reicht diese Lage aus?",question:"Setze a = −1. Gib die vollständige Lösung mit drei linearen Termen in t ∈ ℝ an. Trenne sie durch |. Begründe, weshalb keine Lösungen fehlen.",
    paper:"linen",paint:whole,alt:"Schrägansicht der drei Ebenen für a gleich minus eins. Gesucht sind sämtliche gemeinsamen Punkte.",
    fields:[lineFamily("line","(x | y | z) für t ∈ ℝ",g),
      choice("proof","Vollständigkeit",{one:"Ein passendes Tripel beweist die Vollständigkeit.",all:"Jedes reelle y legt x und z eindeutig fest. Die dritte Gleichung folgt aus den ersten beiden.",drawing:"Die gemeinsame Spur verlässt das Bild auf zwei Seiten."},"all",{wrong:"Ein Beispiel zeigt, dass eine Lösung existiert. Wie erreichst du jede beliebige Lösung?"})],
    hint:"Setze y = t. Löse I und II getrennt nach x und z auf. Setze beides in III ein.",
    solution:"Mit y = t folgt (2 − t | t | 3 − t). Für jedes t ist (2 − t) − (3 − t) = −1. Jede Lösung hat einen solchen y-Wert. Die feste Zahl a wählt eine Ebene, der freie Parameter t einen Punkt."},
  {tag:"Messfeld",title:"Von der Geraden zur Strecke",question:"Das Messfeld ist der Würfel 0 ≤ x, y, z ≤ 4. Verwende jetzt t = y. Gib den kleinsten und den größten zulässigen Wert von t sowie in dieser Reihenfolge die beiden Endpunkte an.",
    paint:real,paper:"meadow",alt:"Im Messwürfel sind nur nichtnegative Koordinaten bis einschließlich 4 erlaubt. Auf der Geraden gilt (2 − t | t | 3 − t).",
    fields:[number("low","Kleinstes t",String(section.low),{wrong:"Die y-Koordinate kann nicht negativ werden."}),
      number("high","Größtes t",String(section.high),{wrong:"Prüfe, wann zuerst x oder z unter null geraten würde."}),
      tripleField("a","A bei kleinstem t",g.point(section.low)),tripleField("b","B bei größtem t",g.point(section.high))],
    hint:"Schneide die drei Intervalle aus 0 ≤ 2−t ≤ 4, 0 ≤ t ≤ 4 und 0 ≤ 3−t ≤ 4.",
    solution:"Für x gilt −2 ≤ t ≤ 2, für y gilt 0 ≤ t ≤ 4, für z gilt −1 ≤ t ≤ 3. Gemeinsam bleibt [0,2]. Die Endpunkte sind A (2 | 0 | 3) und B (0 | 2 | 1)."},
  {tag:"Befund",title:"Ein Satz für die Feldkarte",paper:"tide",paint:trace,alt:"Die Strecke von A nach B im Messwürfel. Ihre Länge ist gesucht.",question:"Berechne die Länge von A (2 | 0 | 3) bis B (0 | 2 | 1) exakt. Formuliere den Befund für alle a und erläutere, woher die Begrenzung der Spur kommt.",
    fields:[exactRoot("length","Länge der Spur","2√3",{unit:"m",wrong:"Berechne √(Δx² + Δy² + Δz²). Zwei Meter sind nur die Änderung in y-Richtung."}),writing("report","Befund für die Karte")],
    hint:"Unterscheide die unendlichen Modellflächen vom Ausschnitt der Vermessung.",
    criteria:["Für a ≠ −1 begründe ich den leeren Schnitt.","Für a = −1 unterscheide ich die ganze Gerade von der Strecke im Messfeld.","Ich nenne die räumliche Länge und die Einheit."],
    solution:"Da I − II immer x − z = −1 liefert, gibt es für a ≠ −1 keine gemeinsame Spur. Für a = −1 ist die Spur im Ebenenmodell eine Gerade. Nur der Würfel schneidet die Strecke heraus. B − A = (−2 | 2 | −2), also beträgt die Länge √12 m = 2√3 m."}
]});
