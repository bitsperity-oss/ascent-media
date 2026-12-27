import { sequence } from "../../shared/math/stage/sequence.js";
import { boards } from "../../shared/math/material/jetty.js";
import { group,box,label,line,brace } from "../../shared/math/view/draw.js";
import { inLine,lengths,arraySquare } from "../../shared/math/scenes/square.js";
import { piece } from "../../shared/math/view/pieces.js";
import { arrange,morph } from "../../shared/math/view/algebra.js";
const wood=boards(208,208,{planks:12});
const names=["a²","ab","ba","b²"];
const draw=(ctx,p,t,i,text,alpha=1)=>piece(ctx,p,t,{fill:[p.soft,p.glow,p.glow,p.paper][i],
  text,opacity:alpha,shadow:3});
function cuts({ctx,p,m}){
  const [x,y,a,b]=[276,73,156,52];
  const tiles=inLine({range:()=>0});
  wood(ctx,x,y);
  const values=m.range(4,9),u=m.range(18,26),v=m.range(27,34);
  group(ctx,{opacity:values},()=>lengths(ctx,p,x,y,a,b));
  group(ctx,{opacity:m.range(10,14)},()=>{
    brace(ctx,x,x+a+b,294,19,p.ink);
    label(ctx,"a + b",380,342,{size:31,color:p.ink});
  });
  line(ctx,[[x+a,y],[x+a,y+(a+b)*u]],"#fff2c6",5);
  line(ctx,[[x,y+b],[x+(a+b)*v,y+b]],"#fff2c6",5);
  if(m.t>34)tiles.forEach((s,i)=>draw(ctx,p,s,i,names[i],m.stagger(i,4.2,34,2.4)));
}
function move({ctx,p,m}){
  const blocks=inLine(m);
  blocks.forEach((s,i)=>draw(ctx,p,s,i,i===2&&m.t>=32?"ab":names[i]));
  const show=m.range(20,23);
  group(ctx,{opacity:show},()=>{
    for(const x of [207,409,607])label(ctx,"+",x,171,{size:36,color:p.ink});
  });
  group(ctx,{opacity:m.range(31,35)},()=>{
    brace(ctx,231,587,233,24,p.mark,2.7);
    label(ctx,"2 · ab",409,298,{size:35,color:p.mark});
    label(ctx,"a² + 2ab + b²",380,360,{size:36,color:p.ink,face:"Fraunces"});
  });
}
function measure({ctx,p,m}){
  arraySquare(ctx,p,6,2,{x:91,y:72,unit:34,grid:1});
  lengths(ctx,p,91,72,204,68,{left:"6",right:"2"});
  const lines=["8² = 64","6² + 2² = 40","64 − 40 = 24","2 · 6 · 2 = 24"];
  lines.forEach((s,i)=>group(ctx,{opacity:m.stagger(i,6.9,1,2.5)},()=>{
    label(ctx,s,554,75+i*77,{color:i===3?p.mark:p.ink,size:34,face:"Fraunces"});
  }));
  group(ctx,{opacity:m.range(12,16)},()=>{
    for(const [x,y,w,h] of [[91,72,204,68],[295,140,68,204]])box(ctx,x,y,w,h,p.mark+"3e",0,p.mark);
  });
}
function algebra({ctx,p,m}){
  const parts=[["a","a²"],["+","+"],["first","ab",p.mark],["plus","+"],["second","ba",p.mark],["end","+"],["b","b²"]];
  const layout=terms=>arrange(ctx,terms.map(([id,text,color])=>({id,text,color})),380,267,{size:40});
  const together=[...parts.slice(0,2),["first","2ab",p.mark],...parts.slice(5)];
  label(ctx,"(a + b)² = (a + b) · (a + b)",380,61,{size:36,color:p.ink,face:"Fraunces"});
  group(ctx,{opacity:m.range(1,7)},()=>{
    label(ctx,"a · (a + b) + b · (a + b)",380,161,{size:36,color:p.ink,face:"Fraunces"});
    line(ctx,[[125,202],[635,202]],p.ink,1.9);
  });
  group(ctx,{opacity:m.range(8,12)},()=>morph(ctx,layout(parts),layout(together),m.range(14,20),p));
  group(ctx,{opacity:m.range(24,28)},()=>{
    label(ctx,"a = 3,  b = −1       9 − 6 + 1 = 4",380,354,{size:33,color:p.other});
  });
}
sequence([
 {paper:"linen",paint:cuts,lines:[
  [0,"Blicke von oben auf die vollständige Plattform. Wir lassen die Maserung gleich unter einer Zeichnung verschwinden."],
  [6,"Die alte Seitenlänge nennen wir a. Die Breite des neuen Randes heißt b. Beide Längen sind positiv."],
  [13,"Jede Seite des großen Quadrats ist a plus b lang. Der Flächeninhalt ist das Quadrat dieser Summe.","(a + b)² = (a + b) · (a + b)"],
  [21,"Der erste Schnitt verläuft parallel zum rechten Rand. Er trennt die Breite a von der Breite b."],
  [28,"Der zweite Schnitt verläuft parallel zum oberen Rand. Er geht durch beide Stücke hindurch."],
  [36,"Das alte Quadrat hat die Fläche a mal a. Die Seiten des oberen Rechtecks sind a und b."],
  [44,"Das Rechteck rechts hat Breite b und Höhe a. In der kleinen Ecke misst jede Seite b."],
  [53,"Wir haben das ganze Quadrat erfasst. Die vier Flächen liegen lückenlos nebeneinander und überlappen sich nicht."]
 ]},
 {paper:"linen",paint:move,lines:[
  [62,"Lass uns die vier Stücke einzeln betrachten. Sie behalten ihre Seitenlängen."],
  [70,"Das alte Quadrat und die neue Ecke wandern nach außen. Dazwischen stehen die beiden Randstücke."],
  [79,"Das obere Stück liegt quer. Das rechte ist hochkant. Wie unterscheiden sich ihre Flächen?"],
  [87,"Eine Vierteldrehung genügt. Die Breite des einen ist die Höhe des anderen."],
  [95,"Die beiden Streifen passen genau aufeinander. Wir haben zwei Kopien derselben Fläche.","ab + ba = ab + ab = 2ab"],
  [104,"Zu den zwei Quadraten kommt das doppelte Produkt hinzu. Das ist die erste binomische Formel.","(a + b)² = a² + 2ab + b²"]
 ]},
 {paper:"meadow",paint:measure,lines:[
  [114,"Ein Meter pro Kästchenseite. Die Plattform wächst von sechs auf acht Meter Seitenlänge.","8 m · 8 m = 64 m²"],
  [122,"Wer nur die Quadrate addiert, bekommt sechs zum Quadrat plus zwei zum Quadrat, zusammen vierzig."],
  [130,"Vierundzwanzig Quadratmeter fehlen. Wo liegen sie im Bild?"],
  [138,"Die beiden langen Streifen enthalten je zwölf Kästchen. Zusammen liefern sie genau die fehlenden vierundzwanzig.","36 + 2 · 12 + 4 = 64"],
  [146,"Flächen haben keine negativen Längen. Gilt die Formel auch, wenn einer der Buchstaben für eine negative Zahl steht?"]
 ]},
 {paper:"tide",paint:algebra,lines:[
  [155,"Schreibe die Summe zweimal als Faktor. Multipliziere erst mit a und dann mit b aus der ersten Klammer."],
  [164,"Verteile beide Faktoren über die zweite Klammer. Wir erhalten dieselben vier Produkte wie beim Schneiden."],
  [172,"Wir dürfen die Faktoren vertauschen. Aus ab und ba wird wieder das doppelte Produkt."],
  [181,"Setzen wir für b die Zahl minus eins ein, ist der mittlere Term negativ. Das letzte Quadrat bleibt positiv.","(3 − 1)² = 3² + 2 · 3 · (−1) + (−1)² = 4"],
  [192,"Die Rechenregeln gelten für alle reellen Zahlen a und b. Die Zeichnung erklärt uns, weshalb genau diese vier Produkte auftauchen."]
 ]}
],{cover:56});
