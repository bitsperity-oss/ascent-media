import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { complexPoint } from "../../shared/math/tasks/complex-point.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { complex } from "../../shared/math/models/complex.js";
import { complexPlane } from "../../shared/math/view/complex-plane.js";
import { turnOrbit } from "../../shared/math/models/turn-orbit.js";
import { group,dot,line } from "../../shared/math/view/draw.js";
import { notation,root,frac } from "../../shared/math/view/notation.js";

const z=complex(2,1),w=complex(1,1),sum=z.add(w),product=z.mul(w);
function original({ctx,p},g){
  g.vector(ctx,p,z,{ink:p.other});
  g.mark(ctx,p,z,{name:"z",ink:p.other,offset:[25,21]});
}
function pair(frame,g){
  const {ctx,p}=frame;
  original(frame,g);
  g.vector(ctx,p,w,{ink:p.ink,dash:[6,5],head:12,width:3});
  g.mark(ctx,p,w,{name:"w",ink:p.ink,offset:[-12,-26],r:6});
}
const orbit=turnOrbit(z.point,45,w.modulus);
const g=complexPlane({center:[231,217],rx:3.4,ry:3.45,unit:50});
function measure({ctx,p,m,model}){
  g.axes(ctx,p,{numbers:false});
  g.vector(ctx,p,z,{ink:p.other});
  g.mark(ctx,p,z,{name:"z",ink:p.other,offset:[23,18]});
  g.vector(ctx,p,product,{ink:p.ink});
  g.mark(ctx,p,product,{name:"P",ink:p.ink,offset:[26,-2]});
  const k=m.range(0,2.4);
  g.turn(ctx,p,1.4,z.angle,product.angle-z.angle,{ink:p.mark,t:model.show?k:1,head:0});
  notation(ctx,p,["z = 2 + i"],573,73,{size:31,ink:p.other});
  notation(ctx,p,["P = 1 + 3i"],573,143,{size:31});
  if(!model.show)return;
  g.vector(ctx,p,orbit.at(k),{ink:p.mark,width:3.8});
  const a=g.at(z),b=g.at(product);
  group(ctx,{opacity:m.range(1.8,2.7)},()=>{
    line(ctx,[a,b],p.mark,3,[6,6]);
    // z and P−z=iz are perpendicular, with the same length.
    const u=g.unit/Math.sqrt(5);
    const v=[-2*u/3,u/3],q=[-u/3,-2*u/3];
    line(ctx,[[a[0]+v[0],a[1]+v[1]],[a[0]+v[0]+q[0],a[1]+v[1]+q[1]],[a[0]+q[0],a[1]+q[1]]],p.mark,2.4);
    for(const [x,y] of [g.at(z.div(2)),g.at(z.add(product).div(2))])dot(ctx,x,y,5,p.paper,p.mark,2.4);
    notation(ctx,p,[frac("|P|","|z|"),"=",frac(root(10),root(5))],574,254,{size:40,ink:p.mark});
    notation(ctx,p,["|P − z| = |z|"],574,349,{size:30});
  });
}
exercise({lead:"Nutze für beide Bewegungen z = 2 + i und w = 1 + i. Setze jede Pfeilspitze durch Ziehen, Tippen oder mit den Tasten.",
  decoration:false,steps:[
    {tag:"z",title:"Wo liegt z?",question:"Setze z in die Zahlenebene. Auf der senkrechten Achse steht der Imaginärteil als reelle Zahl.",
      ...complexPoint(z,{paper:"dusk",name:"z",start:complex(-1,2),alt:"Gleich geteilte Achsen von −3 bis 3. Realteil nach rechts, Imaginärteil nach oben.",
        wrong:q=>q.equals(complex(1,2))?"Die Werte sind vertauscht. Welche Zahl steht vor i?":null}),
      fields:[],hint:"Die Zahl 2 gehört auf die waagrechte Achse. Bei i steht unsichtbar eine Eins.",
      solution:"z liegt bei (2 | 1). Die imaginäre Einheit ist der Schritt von (0 | 0) nach (0 | 1)."},
    {tag:"Summe",title:"Verschiebe z um w",question:"Konstruiere S = z + w. Achte beim Verschieben darauf, dass der zweite Pfeil seine Richtung behält.",
      ...complexPoint(sum,{paper:"tide",name:"S",before:pair,alt:"z bei (2 | 1) und w bei (1 | 1). S ist der gesuchte Summenpunkt.",
        after({ctx,p,model},g,q){
          if(!q.zero)g.vector(ctx,p,q,{from:z,ink:p.ink,width:3,dash:[6,5]});
          if(model.done)g.vector(ctx,p,sum,{from:w,ink:p.other,width:3,dash:[6,5]});
        },wrong:q=>q.equals(product)?"Das ist das Produkt. Gehe von z aus genau so weit nach rechts wie nach oben.":null}),
      fields:[],hint:"Beginne an der Spitze von z und trage dort eine Kopie von w an.",
      solution:"S = (2+1) + (1+1)i = 3 + 2i. Die Strecke von z zu S ist eine verschobene Kopie von w."},
    {tag:"Produkt",title:"Multipliziere z mit w",question:"Setze P = z · w. Wie viele der vier Teilprodukte enthalten nach dem Ersetzen von i² noch ein i?",
      ...complexPoint(product,{paper:"meadow",name:"P",before:pair,alt:"Dieselben Pfeile für z und w. Setze das Produkt P.",
        wrong:q=>q.equals(sum)?"Dort lag die Summe. Multipliziere jetzt die Klammern aus.":q.equals(complex(3,3))?"Beim letzten Produkt treffen zwei i aufeinander. Welches Vorzeichen hat i²?":null}),
      fields:[number("count","Teilprodukte mit i",2,{wrong:"Sortiere 2·1, 2·i, i·1 und i·i nach dem Ersetzen von i²."})],
      hint:"Verteile (2+i)(1+i). Das letzte Teilprodukt ändert den Realteil.",
      solution:"2 + 2i + i + i² = 1 + 3i. Zwei Teilprodukte tragen zum Imaginärteil bei."},
    {tag:"Messung",title:"Vom Pfeil z zum Pfeil P",question:"Beschreibe die kürzeste Drehung um 0 und die Streckung mit positivem Faktor. Gib den Faktor exakt an, etwa mit sqrt(…).",
      widget:reveal({paper:"night",paint:measure,alt:"z zeigt zu (2 | 1), P zu (1 | 3). Gesucht ist der Winkel zwischen diesen Pfeilen.",
        explain:"Die Strecken von 0 nach z und von z nach P haben beide Länge √5 und stehen senkrecht. Die Strecke von 0 nach P hat Länge √10."}),
      fields:[choice("turn","Drehsinn",{cw:"Im Uhrzeigersinn",ccw:"Gegen den Uhrzeigersinn"},"ccw",{wrong:"Gehe von z zu P, also vom flacheren zum steileren Pfeil."}),
        number("angle","Drehwinkel",45,{unit:"°",wrong:"P − z = (−1 | 2). Der Pfeil steht senkrecht auf z und ist genauso lang. Welche beiden Winkel bleiben im Dreieck übrig?"}),
        radical("scale","Faktor",1,2,{simplify:false,wrong:"Vergleiche die Längen mit Pythagoras. Bilde |P| geteilt durch |z|."})],
      hint:"Bilde das Dreieck 0, z, P. Prüfe mit dem Skalarprodukt, dass z und P−z senkrecht sind. Vergleiche ihre Längen.",
      solution:"(2,1) · (−1,2) = 0 und beide haben Länge √5. Das rechtwinklige, gleichschenklige Dreieck liefert 45° gegen den Uhrzeigersinn. Der Faktor ist √10/√5 = √2."}
  ],ending:"Der Pfeil w selbst steht bei 45° und hat Länge √2. Warum tauchen gerade seine Maße wieder auf?"});
