import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,brace,box } from "../../shared/math/view/draw.js";
import { piece } from "../../shared/math/view/pieces.js";
import { tile,shift,differenceSquare } from "../../shared/math/models/dissection.js";
import { boards } from "../../shared/math/material/jetty.js";
import { proofLines } from "../../shared/math/view/reason.js";
const a=8,b=3,unit=28,x=226,y=122;
const edge=tile("bb",a-b,0,b,b);
const patterns={base:boards(224,140,{seed:817,planks:5}),strip:boards(140,84,{seed:818,planks:3}),bb:boards(84,84,{seed:819,planks:3})};
function plank(ctx,p,t,ink,text,opacity=1){
  piece(ctx,p,t,{unit,x,y,pattern:patterns[t.id],fill:ink,text,opacity,edge:"#613820",ink:"#422814",size:30});
}
function loss({ctx,p,m}){
  const cut=m.range(10,19);
  const [base,strip]=differenceSquare(a,b,0);
  plank(ctx,p,base,"#f7dda478");
  plank(ctx,p,strip,"#f7dda478");
  plank(ctx,p,shift(edge,{x:14,y:1},cut),"#e98b6591","b²",1-m.range(27,35));
  group(ctx,{opacity:m.range(1,6)},()=>{
    brace(ctx,x,x+224,357,12,p.ink);
    label(ctx,"a",x+112,385,{color:p.ink,size:25});
    label(ctx,"a",x-29,y+112,{color:p.ink,size:30});
    line(ctx,[[x-9,y],[x-9,y+224]],p.ink,2.4);
  });
  group(ctx,{opacity:cut},()=>{
    box(ctx,x+140,y,84,84,null,0,p.mark);
    label(ctx,"b",x+182,y-22,{color:p.mark,size:26});
    label(ctx,"b",x+246,y+42,{color:p.mark,size:26});
    label(ctx,"a² − b²",380,45,{color:p.mark,size:39,face:"Fraunces"});
  });
  line(ctx,[[x,y+84],[x+140*m.range(26,35),y+84]],p.ink,4,[9,6]);
}
function turn({ctx,p,m}){
  const t=m.range(6,37,v=>v);
  const [base,strip]=differenceSquare(a,b,t);
  plank(ctx,p,base,"#fde6bf93","a · (a−b)");
  plank(ctx,p,strip,"#ffca73a6");
  group(ctx,{opacity:1-m.range(5,9)},()=>{
    label(ctx,"a − b",x+70,93,{size:31,color:p.ink});
    label(ctx,"b",x-33,y+42,{size:30,color:p.mark});
  });
  group(ctx,{opacity:m.range(37,39)},()=>{
    label(ctx,"a",x+112,179,{size:30,color:p.ink});
    label(ctx,"b",x+266,179,{size:30,color:p.mark});
    line(ctx,[[x+224,193],[x+224,345]],p.ink,2.5);
    label(ctx,"a − b",x-66,y+154,{size:28,color:p.ink});

    brace(ctx,x,x+308,359,9,p.ink);
    label(ctx,"a + b",x+154,383,{size:25,color:p.ink});
  });
  group(ctx,{opacity:m.range(42,46)},()=>label(ctx,"a² − b² = (a − b)(a + b)",380,69,{color:p.ink,size:40,face:"Fraunces"}));
}
function check({ctx,p,m}){
  for(const [i,t] of differenceSquare(8,3,m.range(6,16,v=>v)).entries()){
    piece(ctx,p,t,{unit:23,x:110,y:116,fill:i?p.glow:p.soft,grid:1});
  }
  for(const [i,line] of ["8² − 3²","= 64 − 9","= 55","= 5 · 11"].entries()){
    group(ctx,{opacity:m.stagger(i,4.7,0,1.5)},()=>label(ctx,line,563,91+72*i,{size:37,face:"Fraunces",color:i>1?p.mark:p.ink}));
  }
}
function general({ctx,p,m}){
  proofLines(ctx,p,m,[[0,"(a − b)(a + b)","zwei Faktoren"],
    [6,"= a(a + b) − b(a + b)","Klammern verteilen"],
    [13,"= a² + ab − ba − b²","Vorzeichen beachten"],
    [20,"= a² − b²","ab = ba"]],{top:48,gap:78,size:37});
  group(ctx,{opacity:m.range(28,32)},()=>label(ctx,"(3 − 5)(3 + 5) = −16 = 3² − 5²",380,358,{size:30,color:p.mark}));
}
sequence([
 {paper:"linen",paint:loss,lines:[
  [0,"Aus einem Quadrat der Seite a wollen wir diesmal nur eine Ecke entfernen. Das kleine Quadrat hat die Seite b."],
  [9,"Für das Bild nehmen wir a größer als b und beide positiv. Ziehen wir die kleine Platte heraus."],
  [18,"Die Restfläche ist die Differenz der Quadrate. Die beiden Seitenstreifen des alten Quadrats sind noch da.","a² − b²"],
  [27,"Suche einen Schnitt, der den winkelförmigen Rest in zwei Rechtecke teilt."],
  [36,"Verlängere die untere Kante der Lücke nach links. Dadurch entsteht oben ein Streifen der Länge a minus b."]
 ]},
 {paper:"linen",paint:turn,lines:[
  [44,"Das große Stück unten hat die Breite a und die Höhe a minus b. Welche Seite des Streifens passt rechts an das große Stück?"],
  [53,"Hebe den Streifen ein Stück vom Rest ab. Seine beiden Längen bleiben gleich."],
  [60,"Wir schieben ihn nach rechts. Die ursprüngliche quadratische Ecke bleibt draußen."],
  [67,"Eine Vierteldrehung macht aus der Länge a minus b die Höhe des Streifens."],
  [74,"Unten liegen die beiden Stücke bündig aneinander. Kein Teil fehlt oder liegt doppelt."],
  [82,"Die gemeinsame Höhe ist a minus b. Die Breiten a und b ergänzen sich zu a plus b."],
  [90,"Einmal als Differenz, einmal als Produkt. Es ist dieselbe Fläche.","a² − b² = (a − b)(a + b)"]
 ]},
 {paper:"meadow",paint:check,lines:[
  [98,"Prüfen wir mit acht und drei. Aus vierundsechzig Kästchen entfernen wir neun."],
  [106,"Die verbleibenden fünfundfünfzig Kästchen lassen sich vollständig umlegen."],
  [114,"Das neue Rechteck hat fünf Reihen mit je elf Kästchen. Das Quadrat der Differenz hätte nur fünf mal fünf.","8² − 3² = 55     und     (8 − 3)² = 25"]
 ]},
 {paper:"tide",paint:general,lines:[
  [124,"Eine Fläche erklärt nur einen Teil aller Fälle. Für die Gleichung rechnen wir vom Produkt aus."],
  [131,"Multipliziere zuerst mit a und dann mit minus b. Beide Male bleibt die ganze zweite Klammer stehen."],
  [138,"Die vier Produkte haben diesmal unterschiedliche Vorzeichen. Auch der letzte Term ist negativ."],
  [145,"Plus ab und minus ba heben sich auf. Die dritte binomische Formel gilt damit für alle reellen a und b."],
  [154,"Sogar wenn b größer ist als a, stimmt die Rechnung. Das negative Ergebnis beschreibt dann keine gewöhnliche Restfläche."]
 ]}
],{cover:20});
