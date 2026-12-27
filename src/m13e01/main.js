import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { point,coordinates } from "../../shared/math/tasks/coordinates.js";
import { plane } from "../../shared/math/models/plane.js";
import { triangleFrame } from "../../shared/math/models/barycentric.js";
import { birchTriangle,tack,thread } from "../../shared/math/scenes/birch-triangle.js";
import { line,arrow } from "../../shared/math/view/draw.js";
import { coordinateWindow } from "../../shared/math/view/system.js";

const g=plane([-1,7],[-.8,3.8],[84,24,592,340],true),wood=birchTriangle();
const frame=triangleFrame([0,0],[6,0],[0,3]);
const project=q=>g.point(...q.map(a=>a.number()));
const corners=frame.vertices.map(project),mid=frame.midpoints.map(project),S=project(frame.centroid);
const coords=[[-22,22],[22,22],[-22,-13]],offset=[[20,-19],[-21,-9],[13,27]];
const names=["A","B","C"],pins=["D","E","F"];
const targets=(names,offset)=>names.map((name,i)=>({name,id:name,offset:offset[i]}));
const alt="A bei (0 | 0), B bei (6 | 0), C bei (0 | 3). Waagerecht x, senkrecht y.";
function sheet(ctx,p){
  wood(ctx,p,corners,{fade:.39});
  for(let i=1;i<6;i++)line(ctx,[g.point(i,0),g.point(i,3-i/2)],"#78431964",1.4);
  for(let i=1;i<3;i++)line(ctx,[g.point(0,i),g.point(6-2*i,i)],"#78431964",1.4);
}
function tie(ctx,p,ends){
  for(const [i,q] of ends.entries())if(q)thread(ctx,corners[i],q,i===2?p.mark:p.other,{dash:i===1?[8,6]:[]});
  for(const [i,q] of corners.entries())tack(ctx,...q,{name:names[i],offset:coords[i],color:p.ink});
}
function all(ctx,p){
  sheet(ctx,p);tie(ctx,p,mid);
  for(const [i,q] of mid.entries())tack(ctx,...q,{name:pins[i],offset:offset[i],color:p.ink,r:7});
}
const inside=q=>q&&q[0]>=g.x0&&q[0]<=g.x1&&q[1]>=g.y0&&q[1]<=g.y1;
exercise({decoration:false,lead:"Das Stück Birkenrinde ist als Dreieck zugeschnitten. Wir nehmen für das Modell gleiche Masse je Flächeneinheit an.",
  steps:[{tag:"Ecken",title:"Das Schnittmuster",
    question:"Trage A = (0 | 0), B = (6 | 0) und C = (0 | 3) ein. Tippe ins Netz oder schreibe die Koordinaten in die Felder. Nach jedem Punkt wird der nächste freie ausgewählt.",
    widget:coordinates({grid:g,targets:targets(names,coords),paper:"linen",alt,underlay({ctx,p}){sheet(ctx,p);}}),
    fields:names.map((name,i)=>point(name,name,frame.vertices[i])),
    hint:"Gehe vom Ursprung zuerst in x-Richtung, dann in y-Richtung. Die rote Markierung zeigt den gewählten Punkt.",
    solution:"A ist der Ursprung. B liegt sechs Einheiten rechts von A, C drei Einheiten über A. Die beiden Achsen sind im selben Maßstab gezeichnet."},
  {tag:"Fäden",title:"Von jeder Ecke genau zur Mitte",
    question:"Setze D in die Mitte von BC, E in die Mitte von CA und F in die Mitte von AB. Das Netz rastet in halben Einheiten ein. Jeder Punkt spannt einen Faden von der gegenüberliegenden Ecke.",
    widget:coordinates({grid:g,targets:targets(pins,offset),paper:"linen",alt:alt+" Fäden AD, BE und CF.",step:.5,
      underlay({ctx,p},q){
        sheet(ctx,p);tie(ctx,p,q.map(x=>inside(x)?g.point(...x):null));
      }}),
    fields:pins.map((id,i)=>point(id,id+" · Mitte von "+["BC","CA","AB"][i],frame.midpoints[i],{
      wrong:(_,j)=>"Bilde den Mittelwert der beiden "+(j?"y":"x")+"-Koordinaten der Endpunkte dieser Seite."})),
    hint:"Für die Mitte einer Strecke mittelt man die x-Werte und die y-Werte getrennt. Auch eine Null zählt als einer der beiden Werte.",
    solution:"D = (3 | 1,5), E = (0 | 1,5), F = (3 | 0). AD, BE und CF heißen Seitenhalbierende. Jeder Faden halbiert die gegenüberliegende Seite. Ein rechter Winkel zu dieser Seite ist dafür nicht verlangt."},
  {tag:"Treffpunkt",title:"Wo treffen sich die Fäden?",
    question:"Markiere den gemeinsamen Punkt S. Prüfe an einer zusätzlichen Koordinate, ob S auch auf dem Faden von C nach F liegt. An welcher Stelle dieser Strecke erreicht man S von C aus? Gib den Anteil an der gesamten Strecke CF an.",
    widget:coordinates({grid:g,targets:[{name:"S",id:"s",offset:[2,-26]}],paper:"linen",step:.5,
      alt:alt+" D ist (3 | 1,5), E ist (0 | 1,5), F ist (3 | 0).",underlay({ctx,p}){all(ctx,p);}}),
    fields:[point("s","Gemeinsamer Punkt S",frame.centroid,{wrong:"Lies den Schnitt von zwei Fäden ab und vergleiche ihn mit dem dritten."}),
      number("t","Anteil CS an CF","2/3",{wrong:"Von C bis F wächst x von 0 auf 3. Welcher Anteil dieses Zuwachses ist bei S geschafft?"})],
    hint:"Von C nach F ändert sich x um 3 und y um −3. Verwende für beide Änderungen denselben Anteil.",
    solution:"Die Fäden schneiden sich in S = (2 | 1). Auf CF steigt x von 0 auf 2. Das sind 2/3 des Wegs. Dabei sinkt y um 2 von 3 auf 1. Damit stimmen beide Koordinaten."},
  {tag:"Nachweis",title:"Zwei Pfeile auf einem Faden",
    question:"Berechne die Verschiebung von C nach S und die von S nach F. Wie oft passt der zweite Pfeil in den ersten? Begründe das Verhältnis der Längen.",
    paper:"linen",alt:"C = (0 | 3), S = (2 | 1), F = (3 | 0). Die beiden Pfeile folgen demselben Faden.",
    paint({ctx,p}){
      coordinateWindow(ctx,p,g);sheet(ctx,p);
      arrow(ctx,corners[2],S,p.mark,6.6,21);arrow(ctx,S,mid[2],p.other,6.6,21);
      for(const [name,q,offset] of [["C",corners[2],coords[2]],["S",S,[4,-25]],["F",mid[2],[16,23]]])
        tack(ctx,...q,{name,offset,r:6,color:p.ink});
    },
    fields:[point("cs","Pfeil von C nach S",[2,-2],{wrong:"Ziehe von den Koordinaten des Ziels S die des Starts C ab."}),
      point("sf","Pfeil von S nach F",[1,-1],{wrong:"Das Ziel ist die Seitenmitte F. Diesmal beginnt der Pfeil in S."}),
      number("k","Faktor |CS| / |SF|",2,{wrong:"Vergleiche gleichartige Komponenten beider Pfeile."}),
      choice("why","Begründung",{draw:"Die Fäden sehen in der Zeichnung passend aus.",
        same:"Beide Komponenten werden mit demselben positiven Faktor multipliziert. Er multipliziert damit auch die Länge.",
        x:"Der Vergleich der x-Werte allein beweist immer das Verhältnis zweier Längen."},"same",{wrong:"Bei einer anderen y-Komponente könnte der Pfeil eine ganz andere Länge haben."})],
    hint:"Berechne jeweils Ziel minus Start. Welche positive Zahl multipliziert beide Komponenten des zweiten Pfeils zu denen des ersten?",
    solution:"(2 | −2) ist das Doppelte von (1 | −1). Damit ist CS doppelt so lang wie SF. Die Längen sind √8 und √2. S heißt Schwerpunkt. Hier haben wir das Verhältnis für eine Strecke in einem konkreten Dreieck gezeigt. Der allgemeine Beweis folgt später."}
  ]});
