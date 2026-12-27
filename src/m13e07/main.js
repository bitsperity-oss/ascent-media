import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { planeEquation,normalField } from "../../shared/math/tasks/plane-equation.js";
import { sphereEquation } from "../../shared/math/tasks/sphere-equation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { sphereThrough } from "../../shared/math/models/sphere.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { lastLight } from "../../shared/math/scenes/last-light.js";
import { sphereSection } from "../../shared/math/view/sphere-section.js";
import { haloLabel } from "../../shared/math/view/halo.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,root,pow } from "../../shared/math/view/notation.js";

const M=[1,1,1],T=[3,2,3],S=sphereThrough(M,T),E=S.tangent(T),cut=S.section(spacePlane([2,1,2,11]));
const glass=lastLight(785),right={w:287,x:591,h:370,y:13,size:33};
const contact={paper:"night",alt:"Schematischer Blick auf M und die Platte mit Kontakt bei T. Der Radius steht lotrecht auf der Platte.",
  paint({ctx,p}){
    const G=glass(ctx,p,0,{height:-1,pitch:.23,center:[380,177],unit:127,calm:true});
    const [x,y]=G.origin,[u,v]=G.center;
    line(ctx,[[x,y],[u,v]],p.ink,3.8);dot(ctx,x,y,6,p.ink,p.paper,2.4);
    haloLabel(ctx,p,"M",x-25,y);haloLabel(ctx,p,"T",u+22,v+24);
  }};
const moving=reveal({paper:"linen",duration:3.6,
  alt:"Blick entlang der Ebene. Verschiebe die Konstante 14 in 2x + y + 2z = 14 auf 11. Die Normale bleibt gleich.",
  explain:"Die Platte rückt eine Einheit zum Mittelpunkt, schneidet die Kugel in einem Kreis und hat nun Mittelpunktabstand zwei.",
  paint({ctx,p,m,model}){
    const t=model.show?m.range(.1,3.45):0;
    sphereSection(ctx,p,{R:3,h:-3+t,x:230,y:183,unit:43,pitch:.22,triangle:t===1?1:0,heights:false,letters:t===1||t===0});
    mathLines(ctx,p,m,[[0,["2x + y + 2z = b"]],[0,["b    14 → 11"]],
      [0,["d =",frac("|5 − b|",3)]]],right);
  }});
const both=reveal({paper:"tide",duration:3.4,alt:"Parallele Ebenen 2x + y + 2z = b, eine bekannte Berührung bei b = 14.",
  explain:"Die zweite Berührung liegt bei b = −4. Die beiden Berührpunkte liegen an den gegenüberliegenden Enden eines Durchmessers.",
  paint({ctx,p,m,model}){
    const G=sphereSection(ctx,p,{R:3,h:-3,x:229,y:200,unit:43,pitch:0,yaw:0,drop:1,heights:false});
    if(model.show)group(ctx,{opacity:m.range(1.7,2.9)},()=>{
      const [x,y]=G.project([0,0,3]);
      line(ctx,[[x-187,y],[x+187,y]],p.other,3.4);
      line(ctx,[G.origin,[x,y]],p.mark,4.2);
      dot(ctx,x,y,6,p.mark,p.paper,2);
      haloLabel(ctx,p,"U",x+19,y-22);
    });
    mathLines(ctx,p,m,[[0,["d = R"]],[0,[frac("|5 − b|",3),"= 3"]],
      [0,["b = 14    oder    b = ?"]]],right);
  }});

exercise({decoration:false,lead:"Eine Glaskugel mit Mittelpunkt M = (1 | 1 | 1) berührt eine Platte in T = (3 | 2 | 3). Wir behandeln die Platte als Ebene. Die Ansicht ist so gedreht, dass sie waagerecht liegt.",
  steps:[{tag:"Kugel",title:"Wie groß ist die Kugel?",
    question:"Berechne den Vektor von M nach T und den Radius R. Gib eine Gleichung der Kugelfläche in x, y und z an. Nutze ^2 oder ² zum Quadrieren.",
    ...contact,fields:[tripleField("v","Pfeil von M nach T",E.n,{wrong:"Rechne in allen drei Komponenten Ziel minus Start."}),
      number("r","Radius R",S.radius,{wrong:"Die Summe der drei Komponentenquadrate ist das Quadrat der Länge."}),
      sphereEquation("s","Gleichung der Kugelfläche",S)],
    hint:"Der Abstand eines jeden Kugelpunkts von M ist derselbe. Ersetze den Berührpunkt in der Abstandsrechnung durch (x | y | z).",
    solution:"Der Pfeil ist (2 | 1 | 2). Seine Länge √(4 + 1 + 4) ist 3. Die Kugelfläche hat die Gleichung (x − 1)² + (y − 1)² + (z − 1)² = 9. Einsetzen von T bestätigt die Summe 9."},
  {tag:"Platte",title:"Welche Ebene trägt die Kugel?",
    question:"Gib eine Normale und die Gleichung der Tangentialebene durch T an. Prüfe die Berührung unabhängig mit dem Mittelpunktabstand. Warum reicht es allein nicht, dass die Ebene T enthält?",
    paper:"meadow",alt:"T liegt auf der Ebene, M ist der Mittelpunkt. Abstandsformel für eine Ebene ax + by + cz = k.",
    paint({ctx,p,m}){
      sphereSection(ctx,p,{R:3,h:-3,x:228,y:180,unit:42,pitch:.27,heights:false});
      mathLines(ctx,p,m,[[0,["ax + by + cz = k"]],
        [0,["d =",frac("|a + b + c − k|",root([pow("a",2),"+",pow("b",2),"+",pow("c",2)]))]]],right);
    },
    fields:[normalField("n","Eine Normale",E,{direction:"Welche Richtung steht im Berührpunkt auf der ganzen Ebene senkrecht?"}),
      planeEquation("e","Ebene durch T",E,{level:"Die Richtung stimmt. Setze T ein, um die rechte Seite zu bestimmen."}),
      number("d","Abstand von M zur Ebene",3,{wrong:"Der Betrag nach Einsetzen von M muss noch durch die Länge der Normalen geteilt werden."}),
      choice("test","Eindeutiger Kontakt",{
        through:"Jede Ebene durch T hat Mittelpunktabstand R.",
        foot:"Der kleinste Abstand ist R. Nur der Lotfuß T erreicht diesen Wert. Andere Ebenen durch T können auch weitere Kugelpunkte enthalten.",
        half:"Eine Tangentialebene geht durch den Mittelpunkt und teilt die Kugel in zwei Hälften."},"foot",
        {wrong:"Vergleiche eine Ebene durch M und T mit der Ebene senkrecht zu MT durch T."})],
    hint:"Nimm die Richtung von M nach T als Normale. Für den Abstand sind sowohl der Betrag im Zähler als auch die Normalenlänge im Nenner wichtig.",
    solution:"(2 | 1 | 2) ist eine Normale. Einsetzen von T liefert 2x + y + 2z = 14. Bei M ergibt sich |2 + 1 + 2 − 14|/3 = 9/3 = 3. T liegt auf der Ebene und hat diesen minimalen Abstand von M. Für jeden weiteren Ebenenpunkt ergibt Pythagoras einen größeren Abstand."},
  {tag:"Verschiebung",title:"Drei weniger auf der rechten Seite",
    question:"Wir verschieben die Platte parallel zu sich selbst. Ihre neue Gleichung lautet 2x + y + 2z = 11. Wie weit wurde sie verschoben? Berechne den neuen Abstand zu M, die Mitte F und den Radius r des Schnittkreises. Gib den Radius exakt mit √ oder sqrt an.",
    widget:moving,fields:[number("shift","Weg der Platte",1,{wrong:"Die Konstante ändert sich um drei. Teile durch die Länge der Normalen."}),
      number("gap","Neuer Abstand zu M",2,{wrong:"Der Wert der linken Seite bei M ist fünf."}),
      tripleField("f","Kreismitte F",cut.center,{wrong:"Gehe von M um ein Vielfaches von (2 | 1 | 2) und bestimme es durch Einsetzen in die neue Ebene."}),
      radical("r","Schnittkreisradius r",1,5,{simplify:false,wrong:"Ziehe die Abstandsquadrate ab und nimm erst dann die positive Wurzel."})],
    hint:"Setze F = M + t(2 | 1 | 2). In der Ebenengleichung wird daraus 5 + 9t = 11. Der Radius der Kugel bleibt unverändert.",
    solution:"Die Platte rückt um |14 − 11|/3 = 1 zum Mittelpunkt. Der neue Abstand ist |5 − 11|/3 = 2. Mit t = 2/3 ergibt sich F = (7/3 | 5/3 | 7/3). Der Kreisradius beträgt √(3² − 2²) = √5."},
  {tag:"Gegenseite",title:"Zwei Ebenen mit derselben Normalen",
    question:"Bestimme für 2x + y + 2z = b die zweite Konstante b, bei der eine Berührung stattfindet. Gib den zweiten Berührpunkt U und den Bereich für einen echten Schnittkreis an.",
    widget:both,fields:[number("k","Zweite Konstante b",-4,{wrong:"Löse die Betragsgleichung in beiden Richtungen. Der Wert 14 ist bereits bekannt."}),
      tripleField("u","Berührpunkt U",[-1,0,-1],{wrong:"M liegt genau in der Mitte von TU."}),
      choice("set","Schnittkreis mit positivem Radius",{all:"Für alle b ungleich 14.",inner:"Für −4 < b < 14.",
        edge:"Für −4 ≤ b ≤ 14.",outer:"Für b < −4 oder b > 14."},"inner",
        {wrong:"Für einen echten Kreis muss der Abstand streng kleiner als der Radius sein."})],
    hint:"Die beiden Berührpunkte sind Endpunkte eines Durchmessers. Für die Konstanten gilt |b − 5| = 9.",
    solution:"b = 5 ± 9 liefert 14 und −4. Mit U = 2M − T erhält man (−1 | 0 | −1). Die linke Seite der Ebene hat dort den Wert −4. Für |b − 5| < 9, also genau für −4 < b < 14, gibt es einen Kreis. Außerhalb des abgeschlossenen Intervalls verfehlt die Platte die Kugel."}
  ]});
