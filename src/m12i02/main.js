import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { spaceFrame,move3 } from "../../shared/math/models/space-frame.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { planeFoot } from "../../shared/math/view/plane-foot.js";
import { rightSpace } from "../../shared/math/view/right-space.js";
import { spot3,vector3 } from "../../shared/math/view/space.js";
import { group,line,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,frac,pow,root } from "../../shared/math/view/notation.js";

const E=spacePlane([3,0,4,10]),T=planeFoot(E,[5,2,5],{along:[4,0,-3]});
const {P,F,R,pointAt:at,onNormal:axis}=T;
const camera=(yaw=.36,pitch=.46,center=[348,206],unit=34)=>spaceFrame({target:F,center,yaw,pitch,unit});
const rows=(items,size=38)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
const shift=track([0,3.75],[8,3.75],[14,-3],[17,-3],[23,0]);
function string({ctx,p,m}){
  const c=camera(.44,.55,[278,201],35);
  const a=m.at(shift),Q=at(a),l=Math.hypot(5,a);
  T.paint(ctx,p,c,{s:[-4.3,4.4],t:[-2.8,2.8],drop:m.range(20,23)});
  group(ctx,{opacity:1-m.range(18,23)},()=>{
    line(ctx,[P,Q].map(c.project),p.ink,4.8);
    line(ctx,[P,Q].map(c.project),p.glow,2.2);
    spot3(ctx,p,c,Q,{name:"Q",offset:[-26,1],ink:p.ink});
  });
  label(ctx,"Fadenlänge",594,132,{size:26,color:p.ink});
  notation(ctx,p,decimal(l,2)+" m",594,199,{size:50,ink:p.mark});
  label(ctx,"auf 0,01 m gerundet",594,259,{size:20,color:p.other});
}
function triangle({ctx,p,m}){
  const k=m.range(0,8),c=camera(.44*(1-k),.55*(1-k),[275,205],36);
  const b=3.75-2.5*m.range(15,21);
  T.paint(ctx,p,c,{s:[-3,5],t:[-2,2],drop:1,names:["","",""]});
  rightSpace(ctx,p,c,P,F,at(b),{mark:.48,legs:p.ink,ink:p.mark,fill:p.glow+"5d",names:["a","b","c"]});
  for(const [j,Y] of [P,F,at(b)].entries())spot3(ctx,p,c,Y,{name:"PFQ"[j],offset:[[2,-23],[-22,16],[27,-5]][j],ink:p.ink});
  notation(ctx,p,[pow("c",2),"=",pow("a",2),"+",pow("b",2)],578,119,{size:36,width:300});
  group(ctx,{opacity:m.range(10,12)},()=>notation(ctx,p,["b > 0","⇒","c > a"],570,212,{size:31,width:299,ink:p.mark}));
  group(ctx,{opacity:m.range(17,21)},()=>notation(ctx,p,"c ≈ "+decimal(Math.hypot(5,b),2)+" m",584,299,{size:30}));
}
function isolate({ctx,p,m}){
  const c=camera(.43,.58,[238,201],33);
  T.paint(ctx,p,c,{s:[-3,3],t:[-2.2,2.2]});
  const q=at(-2.2);
  const L=5-4*m.range(4,11);
  vector3(ctx,p,c,q,move3(q,T.n,L),{ink:p.ink,width:6});
  label(ctx,L===1?"ê":"n",...move3(c.project(move3(q,T.n,L)),[-20,-9]),{size:26,color:p.ink});
  arrayMath(ctx,p,["n =",col([3,0,4])],538,99,{size:34,height:136});
  group(ctx,{opacity:m.range(2,5)},()=>notation(ctx,p,["|n| =",root("9 + 16"),"= 5"],548,222,{size:30,width:320}));
  group(ctx,{opacity:m.range(10,12)},()=>arrayMath(ctx,p,["ê =",frac(1,5),col([3,0,4])],544,320,{size:32,height:121}));
}
function projection({ctx,p,m}){
  const c=camera(.25,.46,[262,211],33);
  T.paint(ctx,p,c,{s:[-4,3],t:[-2,2],drop:m.range(5,11)});
  const A=at(-3);
  vector3(ctx,p,c,A,P,{ink:p.other,width:5});
  vector3(ctx,p,c,A,F,{ink:p.ink,width:4,t:m.range(10,15)});
  spot3(ctx,p,c,A,{name:"A",offset:[-24,8],ink:p.ink});
  notation(ctx,p,"P − A",560,94,{size:34});
  group(ctx,{opacity:m.range(9,14)},()=>notation(ctx,p,"= (F − A) + (P − F)",550,165,{size:31,width:365}));
  group(ctx,{opacity:m.range(16,19)},()=>notation(ctx,p,"ê · (F − A) = 0",550,246,{size:30,ink:p.mark}));
  group(ctx,{opacity:m.range(22,25)},()=>notation(ctx,p,"ê · (P − A) = h",550,320,{size:30}));
}
const height=track([0,5],[6,5],[14,0],[17,0],[24,-5]);
function sides({ctx,p,m}){
  const h=m.at(height),Q=axis(h),c=camera(.49,.53,[240,201],32);
  T.paint(ctx,p,c,{s:[-3,3],t:[-2.5,2.5],drop:0,tip:false});
  line(ctx,[P,R].map(c.project),p.ink,2,[7,6]);
  const ink=h>=0?p.mark:p.other;
  line(ctx,[F,Q].map(c.project),ink,5.8);
  spot3(ctx,p,c,F,{name:"F",ink:p.ink,offset:[-23,-14]});
  spot3(ctx,p,c,Q,{name:"X",offset:[23,12],ink});
  vector3(ctx,p,c,at(2.4),move3(at(2.4),T.n),{ink:p.ink});
  notation(ctx,p,"h = "+decimal(h,2),565,137,{size:44,ink});
  notation(ctx,p,"|h| = "+decimal(Math.abs(h),2),565,260,{size:44});
}
function mirror({ctx,p,m}){
  const c=camera(.29+.45*m.range(1,22),.48,[247,204],34);
  T.paint(ctx,p,c,{mirror:m.range(2,10)});
  for(const [i,t] of ["F = P − h ê","P′ = P − 2h ê","P′ = 2F − P"].entries())
    group(ctx,{opacity:i?m.range(i*8,i*8+2):1},()=>notation(ctx,p,t,552,92+102*i,{size:33,ink:i===1?p.other:p.ink}));
}
const nLen=root([pow("a",2),"+",pow("b",2),"+",pow("c",2)]);
sequence([
  {paint:string,paper:"meadow",lines:[
    [0,"Über einem gleichmäßig geneigten Hang hängt ein Punkt P. Ein Faden führt von dort senkrecht zum waagerechten Boden nach unten, bis er den Hang trifft."],
    [8,"Schiebe das untere Ende Q am Hang entlang. Der gespannte Faden wird kürzer und dann wieder länger. Welcher Weg braucht am wenigsten Faden?"],
    [16,"Wir vermuten den kürzesten Weg dort, wo der Faden im rechten Winkel auf den Hang trifft. Diesen Fußpunkt nennen wir F."]
  ]},
  {paint:triangle,paper:"linen",lines:[
    [25,"Drehe die Ansicht, bis du genau auf das Dreieck schaust. Ist PF ein Lot auf die Ebene, dann steht es auch senkrecht auf FQ."],
    [33,"Q ist ein beliebiger anderer Punkt der Ebene. Nach Pythagoras ist das Quadrat der schrägen Strecke c gleich der Summe der beiden Kathetenquadrate."],
    [41,"Für Q ungleich F ist b positiv. Also ist c größer als a. Das gilt auch für Punkte neben der eingezeichneten Hanglinie."],
    [49,"Damit ist jeder andere Weg länger. Liegt P selbst in der Ebene, ist der Abstand null und P sein eigener Lotfuß. Wie finden wir F rechnerisch?"]
  ]},
  {paint:isolate,paper:"tide",lines:[
    [58,"Unser Hang hat die Gleichung drei x plus vier z gleich zehn. Die Normale n hat die Komponenten drei, null und vier."],
    [66,"Sie gibt die richtige Richtung vor. Ihre Länge ist fünf. Um eine Strecke direkt in Längeneinheiten abzulesen, teilen wir den Pfeil durch fünf."],
    [74,"Der neue Pfeil ê hat die Länge eins. Wir nennen ihn Einheitsnormale. Seine positive Richtung wählen wir zunächst so wie n."]
  ]},
  {paint:projection,paper:"meadow",lines:[
    [83,"Nimm irgendeinen bekannten Punkt A auf dem Hang. Zerlege den Weg von A nach P in einen Teil in der Ebene und einen Teil senkrecht zu ihr."],
    [92,"Der Weg von A nach F liegt in der Ebene. Der Rest von F nach P liegt auf der Normalen. Wir messen ihn mit Vorzeichen und nennen das Ergebnis h."],
    [101,"Multipliziere skalar mit ê. Der Teil in der Ebene verschwindet. Er hat keine Komponente in Richtung der Normalen."],
    [110,"Der zweite Teil ist h mal ê. Weil das Skalarprodukt des Einheitsvektors mit sich selbst eins ist, bleibt genau h übrig."]
  ]},
  {paint:rows([[0,"n · X = d","Ebenengleichung"],[7,["ê =",frac("n","|n|")],"Länge eins"],
    [15,["ê · X −",frac("d","|n|"),"= 0"],"Hesse-Normalform"]]),paper:"linen",lines:[
    [119,"Allgemein steht n mal X gleich d für unsere Ebene. Die Normale darf nicht der Nullvektor sein."],
    [127,"Teile die ganze Gleichung durch die Länge von n. Der linke Vektor hat dann Länge eins. Teile die rechte Seite unbedingt mit."],
    [135,"Bringe den festen Wert nach links. Das ist die Hesse-Normalform. Häufig wählt man die Richtung so, dass der feste Wert vor dem Subtrahieren nichtnegativ ist."]
  ]},
  {paint:rows([[0,"h = ê · (P − A)"],[7,["h =",frac("n · P − n · A","|n|")]],
    [14,["h =",frac("n · P − d","|n|")],"n · A = d"],[21,"Abstand = |h|"]],36),paper:"tide",lines:[
    [144,"Um die Höhe h zu messen, verwenden wir unsere Projektion. Das Vorzeichen hält fest, auf welcher Seite von A der Punkt in Normalenrichtung liegt."],
    [152,"Verteile das Skalarprodukt und schreibe ê als n durch seine Länge."],
    [160,"Weil A auf der Ebene liegt, ist n mal A gleich d. Der gewählte Hilfspunkt fällt aus der Formel heraus."],
    [168,"Setze also P links in die normierte Gleichung ein. Du erhältst die gerichtete Höhe. Der gewöhnliche Abstand ist ihr Betrag."]
  ]},
  {paint:sides,paper:"night",lines:[
    [177,"Wandert X von F aus fünf Einheiten in die gewählte Richtung, erscheint die Höhe plus fünf."],
    [185,"Auf dem Weg zurück schrumpft die Höhe. Direkt in der Ebene sind die Höhe und der Abstand null."],
    [193,"Jenseits der Ebene wird die Höhe negativ. Der Abstand wächst wieder. Drehen wir die Normale um und wechseln auch das Vorzeichen von d, tauschen die Seiten ihre Vorzeichen."]
  ]},
  {paint:rows([[0,"E   3x + 4z = 10"],[6,"P(5 | 2 | 5)"],[13,["h =",frac("3 · 5 + 4 · 5 − 10",5),"= 5"]],[21,"F = (5 | 2 | 5) − (3 | 0 | 4) = (2 | 2 | 1)"]],35),paper:"meadow",lines:[
    [202,"Rechnen wir den Faden vom Anfang nach. Unsere Ebene ist unabhängig von y. Sie steigt oder fällt ausschließlich mit x."],
    [210,"P hat die Koordinaten fünf, zwei, fünf. Der Wert drei mal fünf plus vier mal fünf ist fünfunddreißig."],
    [218,"Ziehe zehn ab und teile durch die Normalenlänge fünf. Der kürzeste Faden misst fünf Meter. Der anfangs vertikale Faden war sechs Komma zwei fünf Meter lang."],
    [226,"Gehe von P fünf Einheiten entgegen ê. Hier entspricht das genau dem Abziehen von n. F hat die Koordinaten zwei, zwei, eins. Die Probe ergibt sechs plus vier gleich zehn."]
  ]},
  {paint:mirror,paper:"linen",lines:[
    [235,"Allgemein bringt uns P minus h mal ê genau auf die Ebene. Bei negativer Höhe kehrt der Schritt automatisch seine Richtung um."],
    [243,"Gehe noch einmal denselben Schritt. Du erreichst den Spiegelpunkt P Strich. F ist der Mittelpunkt der Verbindungsstrecke."],
    [251,"Deshalb ist P Strich gleich zweimal F minus P. In unserem Beispiel liegt das Bild bei minus eins, zwei, minus drei. Seine gerichtete Höhe ist minus fünf."]
  ]},
  {paint:rows([[0,"E   ax + by + cz = d"],[7,["h =",frac("ax + by + cz − d",nLen)]],
    [15,"F = P − h ê"],[23,"P′ = 2F − P"]],33),paper:"tide",lines:[
    [260,"Lege alles zusammen. Lies aus der Ebene zuerst die drei Zahlen a, b und c ab. Sie dürfen nicht alle null sein."],
    [268,"Setze die Koordinaten von P für x, y und z ein. Der Nenner macht aus dem bloßen Gleichungsrest eine gerichtete Länge."],
    [276,"Für F brauchst du das Vorzeichen von h und dieselbe Orientierung der Einheitsnormalen. Ihr Produkt bleibt gleich, wenn du beide Vorzeichen umdrehst."],
    [285,"Für das Bild gehst du die gleiche Strecke noch einmal. Auch die Spiegelung am See war dieser eine Schritt über den Mittelpunkt hinaus."]
  ]}
],{cover:36});
