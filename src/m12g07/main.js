import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { vectorProducts } from "../../shared/math/models/vector-products.js";
import { difference,equal3,mult } from "../../shared/math/models/triple.js";
import { canopy } from "../../shared/math/scenes/canopy.js";
import { group,dot,line,label,polygon } from "../../shared/math/view/draw.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { crossRows } from "../../shared/math/view/cross-rows.js";
import { notation,root,frac } from "../../shared/math/view/notation.js";

const A=[0,0,2],B=[3,0,3],C=[0,4,2],shelter=canopy([A,B,C]);
const u=difference(B,A),v=difference(C,A),q=vectorProducts(u,v);
exercise({decoration:false,lead:"Drei Anker liegen bei A(0 | 0 | 2), B(3 | 0 | 3) und C(0 | 4 | 2). Alle Koordinaten sind in Metern angegeben. Das Modell ist ein straff gespanntes ebenes Dreieck. Nähte, Verschnitt und Durchhang bleiben außer Betracht.",
  steps:[{tag:"Modell",title:"Zwei Kanten ab demselben Punkt",
    question:"Wähle A als gemeinsamen Anfang. Gib die Kantenvektoren u von A nach B und v von A nach C an. Prüfe mit dem Skalarprodukt, ob schon eine Kante die Höhe zur anderen ist.",
    paper:"meadow",alt:"A und C sind gleich hoch. B hängt einen Meter höher. Das Segel bildet ein räumliches Dreieck.",
    paint({ctx,p}){shelter(ctx,p,0);},
    fields:[tripleField("u","u = B − A",u,{wrong:"Ziehe von jeder Koordinate von B die entsprechende Koordinate von A ab. B ist einen Meter höher."}),
      tripleField("v","v = C − A",v,{wrong:"Die Höhen von A und C stimmen überein. Welche Komponente verändert sich?"}),
      number("dot","u · v",String(q.dot),{unit:"m²",wrong:"Multipliziere die Kantenkomponenten der Reihe nach. Die Positionen der Anker selbst sind keine Kanten."}),
      choice("test","Höhe",{yes:"Die Kanten sind senkrecht. Daher ist |v| die Höhe zur Seite |u|.",no:"Bei verschiedenen Ankerhöhen ist ein rechter Winkel ausgeschlossen.",position:"Aus dem Skalarprodukt der Ortsvektoren zu B und C folgt die Antwort."},"yes",
        {wrong:"Der rechte Winkel wird am gemeinsamen Anfang A geprüft. Dort starten beide Kanten."})],
    hint:"Die Ortsangabe von A wird von beiden Endpunkten abgezogen. Für jede der drei Koordinaten ist bei mindestens einem Kantenpfeil die Komponente null.",
    solution:"u = (3 | 0 | 1) m und v = (0 | 4 | 0) m. Das Skalarprodukt beträgt null. Beide Kanten haben positive Länge und stehen senkrecht aufeinander. Damit haben wir einen zweiten Weg zur Fläche."},
  {tag:"Rechnung",title:"Ein Pfeil für das ganze Parallelogramm",
    question:"Berechne n = u × v und sein Längenquadrat. Welche Fläche misst der Betrag von n zunächst?",
    widget:reveal({paper:"linen",duration:3.4,alt:"Kreuzprodukt der Spalten (3 | 0 | 1) und (0 | 4 | 0).",
      explain:"Die Differenzen in den drei zyklischen Zeilen ergeben −4, 0 und 12.",
      paint({ctx,p,m,model}){
        if(!model.show)arrayMath(ctx,p,[col([3,0,1],{ink:p.mark}),"×",col([0,4,0],{ink:p.other}),"= ?"],380,200,{size:56});
        else crossRows(ctx,p,{u:[3,0,1],v:[0,4,0],rows:i=>m.range(i,i+1)});
      }}),
    fields:[tripleField("n","u × v",q.normal,{wrong:(a,i)=>equal3(a,mult(q.normal,-1))?"Du hast v × u erhalten. Kehre die Reihenfolge um.":["Die x-Komponente ist 0 · 0 − 1 · 4.","Für die mittlere Komponente rechne 1 · 0 − 3 · 0.","Für die letzte Komponente rechne 3 · 4 − 0 · 0."][i]}),
      number("square","|n|²",String(q.area2),{unit:"m⁴",wrong:"Addiere die Quadrate der drei Komponenten des Flächenvektors. Der negative Eintrag wird beim Quadrieren positiv."}),
      choice("measure","Bedeutung von |n|",{triangle:"Die Segelfläche",full:"Die Fläche des aufgespannten Parallelogramms",base:"Die Fläche des waagerechten Schattens"},"full",
        {wrong:"Lege ein zweites kongruentes Dreieck an die Kante BC. Welche Figur bilden die beiden zusammen?"})],
    hint:"Die x-Komponente ist negativ. Für den Betrag verschwinden die Vorzeichen. Vergleiche mit Grundseite mal Höhe.",
    solution:"u × v = (−4 | 0 | 12) m². Die Probe ergibt −4 · 3 + 12 · 1 = 0 und 0 · 4 = 0. Das Längenquadrat ist 16 + 144 = 160 m⁴. Der Betrag √160 m² entspricht dem ganzen Parallelogramm."},
  {tag:"Begründung",title:"Das Segel ist nur eine Hälfte",
    question:"Gib die Segelfläche als vollständig vereinfachten Wurzelterm in m² an. Nutze √ oder sqrt(…). Bestätige das Ergebnis über die beiden Kantenlängen.",
    widget:reveal({paper:"tide",duration:4,alt:"Das Dreieck ABC wird zum Parallelogramm ergänzt.",
      explain:"Die zweite Hälfte liegt gegenüber von A an derselben Diagonalen BC. Beide Dreiecke sind kongruent.",
      paint({ctx,p,m,model}){
        const t=model.show?m.range(0,1.8):0;
        group(ctx,{y:t*105},()=>shelter(ctx,p,m.t,{paper:t,copy:model.show?m.range(1.9,3.8):0}));
        if(t===1)notation(ctx,p,["A =",frac(root(160),2)],582,324,{size:32,width:263});
      }}),
    fields:[radical("area","Vereinfachte Segelfläche",2,10,{unit:"m²",wrong:"Halbiere den Betrag des Kreuzprodukts. Ziehe 16 aus der Wurzel von 160 heraus."}),
      choice("check","Zweiter Weg",{flat:"Die erste Kante ist 3 m lang. Die Höhe ist 4 m. Das genügt.",legs:"|u| = √10 m und |v| = 4 m. Da sie senkrecht stehen, ist die Fläche √10 · 4/2 in m².",full:"|u| = √10 m und |v| = 4 m. Für ein rechtwinkliges Dreieck entfällt der Faktor 1/2."},"legs",
        {wrong:"Die erste Kante steigt von A nach B auch in z-Richtung. Die zweite ist senkrecht dazu."})],
    hint:"√160 = √(16 · 10). Die Diagonale teilt ein Parallelogramm in zwei gleich große Hälften.",
    solution:"√160/2 = 4√10/2 = 2√10. Der zweite Weg ergibt |u| = √(3² + 1²) = √10 m und |v| = 4 m. Die Hälfte des Produkts ist ebenfalls 2√10 m²."},
  {tag:"Rückbezug",title:"Das Maß auf dem Lageplan",
    question:"Der Lageplan lässt die Höhen weg. Berechne die waagerechte Schattenfläche und die Differenz zur Segelfläche in m². Runde nur die Differenz auf zwei Nachkommastellen. Genügen 6 m² Stoff im Modell?",
    widget:calculation(reveal({paper:"meadow",alt:"Draufsicht mit drei Metern in x-Richtung und vier in y-Richtung.",
      explain:"Der Grundriss ist ein rechtwinkliges Dreieck mit Katheten 3 und 4. Die schräge Segelkante ist länger als ihre Projektion.",
      paint({ctx,p,m,model}){
        const a=[278,331],b=[482,331],c=[278,59];
        polygon(ctx,[a,b,c],p.other+"3b",p.other,4);
        line(ctx,[[278,309],[300,309],[300,331]],p.ink,2.4);
        for(const z of [a,b,c])dot(ctx,...z,7,p.glow,p.ink,2.6);
        label(ctx,"3 m",380,365,{size:28,color:p.ink});label(ctx,"4 m",233,196,{size:28,color:p.ink});
        if(model.show)group(ctx,{opacity:m.range(0,2)},()=>label(ctx,"6 m²",339,245,{size:28,color:p.mark,halo:p.paper}));
      }}),{example:"sqrt(10)"}),
    fields:[number("shadow","Schattenfläche",6,{unit:"m²",wrong:"Halbiere das Produkt 3 · 4 aus den waagerechten Strecken."}),
      rounded("missing","Differenz","0,32",{unit:"m²",wrong:"Ziehe die Schattenfläche von 2√10 ab. Runde erst nach der Subtraktion."}),
      choice("amount","Reichen 6 m²?",{yes:"Ja, die Draufsicht bewahrt alle Flächen.",no:"Nein. Schon die ebene Segelfläche ist größer als ihr waagerechter Schatten."},"no",
        {wrong:"Vergleiche die schräge Länge √10 mit ihrer Projektion der Länge 3."})],
    hint:"Die Höhenänderung von A nach B fehlt im Lageplan. Berechne 2 · sqrt(10) − 6.",
    solution:"Der Grundriss hat 3 · 4/2 = 6 m². Das Segel benötigt im Modell 2√10 ≈ 6,32 m². Der Fehlbetrag ist 2√10 − 6 ≈ 0,32 m². Sogar ohne Nahtzugaben ist die Schätzung aus dem Grundriss zu klein."}
  ]});
