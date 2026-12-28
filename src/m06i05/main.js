import { sequence } from "../../shared/math/stage/sequence.js";
import { paperGarden,altitude,dimension,footnote } from "../../shared/math/scenes/paper-garden.js";
import { twinPatch } from "../../shared/math/scenes/twin-patch.js";
import { group,line,label } from "../../shared/math/view/draw.js";
import { distance } from "../../shared/math/models/plane.js";
import { foot } from "../../shared/math/models/geometry.js";
import { decimal } from "../../shared/math/view/plot.js";

const gold="#ffcb64",mint="#aaf3e4",cream="#fff7d4";
const first=twinPatch(4,0,3,1),outside=twinPatch(4,0,3,-2,{unit:46});
const {stage,patch}=paperGarden(332);
function pair({ctx,p,m,index}){
  const [a,b,c]=first.shape;
  first.paint(ctx,m.range(17.2,23.5),{mark:m.range(8,10)-m.range(27,29),
    opacity:m.range(12,14)-.74*m.range(41,44)});
  group(ctx,{opacity:m.range(27,29)},()=>{
    dimension(ctx,a,b,"4 m",{color:gold,offset:[0,34]});
    altitude(ctx,p,c,a,b,"3 m",{offset:[-56,0],t:m.range(29,32)});
    line(ctx,[[195,c[1]],[569,c[1]]],cream,2.4,[8,7]);
  });
  footnote(ctx,["Gesucht ist die Fläche des Dreiecks","Zwei deckungsgleiche Dreiecke",
    "Halbe Drehung um die Seitenmitte","Gleiche Grundseite und Höhe",
    "4 m · 3 m = 12 m²","12 m² : 2 = 6 m²","Erst verdoppeln, dann halbieren"][index]);
}
const A=[232,272],B=[520,272],C=[232,56],metres=(a,b)=>decimal(distance(a,b)/72,1)+" m";
function bases({ctx,p,index,beat}){
  stage(ctx);
  patch(ctx,[A,B,C]);
  const j=Math.min(index,2);
  const [a,b,c,g,h]=[[A,B,C,[0,31],[-76,0]],[A,C,B,[-76,0],[0,31]],
    [C,B,A,[71,-16],[62,29]]][j];
  const f=foot(c,a,b);
  dimension(ctx,a,b,"g = "+metres(a,b),{offset:g,color:gold});
  altitude(ctx,p,c,a,b,"h = "+metres(c,f),{t:index===3?1:beat.range(1.7,4.6),offset:h,color:mint});
  label(ctx,"A = 6 m²",613,68,{size:31,color:cream});
  footnote(ctx,["4 · 3 : 2 = 6","3 · 4 : 2 = 6","5 · 2,4 : 2 = 6","Zur gewählten Seite gehört genau eine Höhe."][index]);
}
function obtuse({ctx,p,index,m}){
  const [a,b,c]=outside.shape;
  outside.paint(ctx,m.range(19.8,25.3),{mark:m.range(17,19)-m.range(25.5,26.5),opacity:m.range(17.8,19.5)});
  dimension(ctx,a,b,"4 m",{color:gold,offset:[0,31]});
  group(ctx,{opacity:m.range(9,11)},()=>altitude(ctx,p,c,a,b,"3 m",{offset:[-48,0],t:m.range(10.2,14.4)}));
  footnote(ctx,["Die Ecke liegt links von der Grundseite.","Das Lot trifft die Verlängerung.",
    "Die Höhe ist wieder 3 m.","4 m · 3 m : 2 = 6 m²"][index]);
}
sequence([
  {paint:pair,paper:"night",lines:[
    [0,"Unser Beet ist dreieckig. Wie viel Fläche hat es? Wir kennen schon eine Regel für Parallelogramme."],
    [8,"Zeichne das Dreieck zweimal auf Papier. Lege die Kopie auf das erste Dreieck und stecke eine Nadel in die Mitte der rechten Seite."],
    [17,"Drehe die Kopie um eine halbe Runde. Die Endpunkte dieser Seite tauschen die Plätze. Die Stücke schließen genau aneinander an."],
    [26,"Gegenüberliegende Kanten sind parallel. Damit haben wir ein Parallelogramm. Seine Grundseite und seine Höhe gehören auch zum Dreieck."],
    [35,"Vier Meter mal drei Meter ergeben zwölf Quadratmeter. Das ist die Fläche beider Dreiecke zusammen."],
    [42,"Das Original und die Kopie sind deckungsgleich und deshalb gleich groß. Unser Dreieck hat genau die halbe Fläche."],
    [49,"Für jedes Dreieck gilt dieselbe Regel. Multipliziere Grundseite und Höhe und halbiere das Ergebnis.","A = (g · h) : 2"]
  ]},
  {paint:bases,paper:"night",lines:[
    [56,"Ein anderes Beet ist rechtwinklig. Wir messen vier Meter unten und drei Meter senkrecht dazu. Seine Fläche ist sechs Quadratmeter."],
    [67,"Wähle jetzt die linke Seite als Grundseite. Dann ist die untere Seite die passende Höhe. Die Faktoren tauschen die Plätze."],
    [77,"Die schräge Seite misst fünf Meter. Die Höhe dazu geht von der Ecke gegenüber im rechten Winkel auf diese schräge Seite."],
    [87,"Die gemessene Höhe beträgt 2,4 Meter. Fünf mal 2,4 ergibt auch zwölf. Die Hälfte ist wieder sechs."]
  ]},
  {paint:obtuse,paper:"night",lines:[
    [97,"Hier ist ein Winkel stumpf. Die Spitze ragt links hinaus. Auf der gewählten Grundseite selbst finden wir keinen Lotfuß."],
    [106,"Verlängere die Seite nach links. Das Lot von der Spitze trifft diese Gerade. Der Abstand beträgt drei Meter."],
    [116,"Auch dieses Dreieck lässt sich durch eine gedrehte Kopie verdoppeln. Die Höhe bleibt der Abstand zwischen den Parallelen."],
    [126,"Die Lage der Höhe ändert die Regel nicht. Wichtig ist, dass Grundseite und Höhe zusammengehören.","A = (g · h) : 2"]
  ]}
],{cover:24});
