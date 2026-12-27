import { sequence } from "../../shared/math/stage/sequence.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { group,label,line,dot,box } from "../../shared/math/view/draw.js";
import { book } from "../../shared/math/view/book.js";
import { plane } from "../../shared/math/models/plane.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track } from "../../shared/math/core/motion.js";

const f=vertexForm(1,-1,0),inputs=[0,1,2,3];
const write=(ctx,p,t,x,y,size=35,ink=p.ink)=>label(ctx,t,x,y,{color:ink,size,face:"Fraunces"});
function tile(ctx,p,x,{unit=65,color="jade",left=59,y=314}={}){
  const n=x+1;
  if(n>0)mosaic(ctx,p,{x:left,y,w:n,unit,grid:true,mode:color});
  if(n===0)dot(ctx,left,y,6,p.mark);
  write(ctx,p,decimal(n,2)+" cm",Math.max(104,left+n*unit/2),y+40,28);
}
function surface({ctx,p,m}){
  const t=Number(m.at(track([0,0],[6,0],[13,1],[17,1],[22,2],[24,2],[29,3])).toFixed(2));
  tile(ctx,p,t);
  write(ctx,p,"x = "+decimal(t,2),525,70);
  write(ctx,p,"x + 1",525,145,38,p.mark);
  write(ctx,p,"A = (x + 1)²",525,227,39);
  write(ctx,p,decimal(f.value(t),4)+" cm²",525,315,41,p.other);
}
function listing({ctx,p,m,index}){
  const x=inputs[index];
  tile(ctx,p,x,{color:"blue"});
  const rows=[["x","Seite","Fläche"],...inputs.map(n=>[n,(n+1)+" cm",f.value(n)+" cm²"])];
  book(ctx,p,rows,{x:363,y:58,width:364,h:55,size:25,weights:[.6,1.08,1.58],show:i=>i<=index+1?1:0,
    active:(i,j)=>i===index+1&&j===2});
}
const g=plane([-5.5,3.5],[0,17],[66,51,464,290]);
function graph(ctx,p){
  coordinateWindow(ctx,p,g,{dx:1,dy:4,size:20});
}
function dots({ctx,p,m,index}){
  graph(ctx,p);
  for(let i=0;i<4;i++){
    const a=inputs[i],b=f.value(a),q=g.point(a,b);
    group(ctx,{opacity:m.stagger(i,7,0,1.4)},()=>{
      if(i===index)line(ctx,[g.point(a,0),q,g.point(0,b)],p.mark,2.1,[7,5]);
      dot(ctx,...q,7.5,p.glow,p.ink,2.5);
    });
  }
  write(ctx,p,"(x | y)",645,108,32);
  for(let i=0;i<4;i++)group(ctx,{opacity:m.stagger(i,7,0,1)},()=>{
    write(ctx,p,"("+i+" | "+f.value(i)+")",645,166+50*i,30,index===i?p.mark:p.ink);
  });
}
function moving({ctx,p,m}){
  graph(ctx,p);
  const x=Number(m.at(track([0,0],[6,1.5],[14,1.5],[22,3],[30,-.5],[34,-.5],[39,-1])).toFixed(2));
  parabola(ctx,p,g,f,{left:Math.min(0,x),right:Math.max(x,3.2*m.range(0,20))});
  for(const a of inputs)dot(ctx,...g.point(a,f.value(a)),5,p.other);
  const point=g.point(x,f.value(x));
  line(ctx,[g.point(x,0),point],p.other,2.4,[4,5]);
  dot(ctx,...point,8,p.glow,p.ink,2.5);
  if(x===-1)dot(ctx,...point,8,p.paper,p.mark,3);
  box(ctx,551,55,195,244,p.soft,12);
  for(const [i,s] of ["x = "+decimal(x,2),"x + 1","= "+decimal(x+1,2),"y = "+decimal(f.value(x),4)].entries()){
    write(ctx,p,s,649,93+i*56,27,i===3?p.mark:p.ink);
  }
}
function beyond({ctx,p,m}){
  graph(ctx,p);
  parabola(ctx,p,g,f,{left:-1,ink:p.mark});
  const t=m.range(4,17);
  parabola(ctx,p,g,f,{left:-1-4.15*t,right:-1,ink:p.other,dash:[8,6]});
  line(ctx,[g.point(-1,0),g.point(-1,17)],p.ink,1.7,[5,6]);
  dot(ctx,...g.point(-1,0),8,m.t<8?p.paper:p.glow,p.ink,2.7);
  group(ctx,{opacity:m.range(15,18)},()=>{
    const k=1+2*m.range(18,30);
    line(ctx,[g.point(-1-k,k*k),g.point(-1+k,k*k)],p.ink,2,[7,5]);
    for(const dir of [-1,1])dot(ctx,...g.point(-1+dir*k,k*k),8,dir<0?p.other:p.mark,p.paper,2.3);
  });
  for(const [i,t] of ["S (−1 | 0)","x = −1","Modell","x > −1"].entries())
    write(ctx,p,t,644,[92,157,254,307][i],30,i<2?p.ink:p.mark);
}
sequence([
 {paper:"meadow",paint:surface,lines:[
   [0,"Die Seitenlänge einer quadratischen Fliese in Zentimetern ist x plus eins. Bei x gleich null ist die Fliese einen Zentimeter breit."],
   [9,"Das Quadrat hat vier gleich lange Seiten. Für seine Fläche multiplizieren wir die Seitenlänge mit sich selbst. Wir messen in Quadratzentimetern.","A = (x + 1)² cm²"],
   [18,"Wächst x um eins, folgt eine neue Reihe und eine neue Spalte. Die zusätzliche Ecke wird dabei nur einmal gezählt."],
   [26,"Achte darauf, wie viele kleine Einheitsquadrate hinzukommen. Der Zuwachs ist von Schritt zu Schritt verschieden."]
 ]},
 {paper:"linen",paint:listing,lines:[
   [34,"Wir schreiben nebeneinander den Wert von x, die Seitenlänge und die Fläche. Bei null beginnen wir mit einem Einheitsquadrat."],
   [42,"Bei eins messen wir zwei Zentimeter in beide Richtungen. Aus einem Quadrat sind vier geworden. Drei sind dazugekommen."],
   [50,"Bei zwei sehen wir drei Reihen mit je drei Feldern. Der Flächeninhalt nimmt um fünf zu."],
   [58,"Beim nächsten Schritt kommen sieben weitere Felder dazu. Die Flächenwerte eins, vier, neun, sechzehn passen zu keiner Geraden."]
 ]},
 {paper:"tide",paint:dots,lines:[
   [66,"Nun nehmen wir nur die erste und die letzte Spalte. Der Flächenwert y gehört in die Höhe, x auf die waagerechte Achse.","y = (x + 1)²"],
   [73,"Achte auf die Skalen. Ein Schritt nach rechts führt zu x gleich eins. Der Punkt dazu liegt bei y gleich vier."],
   [80,"Für x gleich zwei steht die Neun etwas oberhalb der waagerechten Gitterlinie bei acht."],
   [87,"Der vierte Punkt erreicht die Höhe sechzehn. Aber wie verläuft der Graph zwischen unseren vier Messpunkten?"]
 ]},
 {paper:"linen",paint:moving,lines:[
   [94,"Die Formel entscheidet darüber. Auch für Zwischenwerte können wir die Seite bestimmen und quadrieren."],
   [102,"Bei x gleich 1,5 misst die Seite 2,5 Zentimeter. Das ergibt 6,25 Quadratzentimeter. Eine gerade Verbindung hätte hier 6,5 ergeben.","2,5² = 6,25"],
   [111,"Alle diese Punkte liegen auf einem gekrümmten Graphen. Er heißt Parabel."],
   [119,"Sogar ein negatives x kann zu einer Fliese gehören. Bei minus einem Halb bleibt die Seitenlänge ein halber Zentimeter.","(−0,5 + 1)² = 0,25"],
   [128,"Bei minus eins schrumpft die Seite auf null. Für eine echte Fliese brauchen wir eine positive Länge. Der Rand gehört nicht mehr zum Modell.","x + 1 > 0"]
 ]},
 {paper:"meadow",paint:beyond,lines:[
   [136,"Der durchgezogene Ast zeigt unser Fliesenmodell. Der Term selbst lässt sich auch für kleinere Zahlen ausrechnen."],
   [145,"Für x gleich minus zwei steht in der Klammer minus eins. Das Quadrat ist eins, doch eine negative Seitenlänge gibt es nicht.","(−2 + 1)² = 1"],
   [154,"Gehe von minus eins gleich weit nach links und rechts. Die Klammerwerte sind Gegenzahlen. Ihre Quadrate stimmen überein."],
   [163,"Die senkrechte Gerade x gleich minus eins ist die Symmetrieachse. Am tiefsten Punkt liegt der Scheitel des vollständigen Graphen.","S (−1 | 0)"],
   [172,"Eine Formel, zwei Fragen. Wo können wir rechnen? Überall auf der Zahlengeraden. Wo haben wir eine Fliese? Nur rechts vom Scheitel.","Modellbereich x > −1"]
 ]}
],{cover:60});
