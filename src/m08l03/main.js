import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { storage } from "../../shared/math/models/storage.js";
import { storagePlot } from "../../shared/math/view/storage.js";
import { riseRun } from "../../shared/math/view/chart.js";
import { book } from "../../shared/math/view/book.js";
import { label,box,line,group,dot } from "../../shared/math/view/draw.js";
import { brick,orbit,dimension } from "../../shared/math/view/solid.js";

const barrel=storage({initial:4,rate:2,area:5,capacity:20});
const volume=storagePlot(barrel,{end:10,dx:2,dy:4}),height=storagePlot(barrel,{end:10,dx:2,dy:8,level:true});
const marks=[0,2,4,6,8];
const text=(ctx,p,s,x,y,size=31)=>label(ctx,s,x,y,{color:p.ink,size,face:"Fraunces"});
function start({ctx,p,m}){
  const t=m.at(track([0,0],[7,0],[31,6,linear]));
  const {grid}=volume(ctx,p,t,{clock:m.reduced?0:m.t,marks,stream:m.t>=7});
  group(ctx,{opacity:m.range(30,34)},()=>{
    riseRun(ctx,p,grid,[2,8],[4,12],{run:"2",rise:"4",size:21});
  });
}
function table({ctx,p,m}){
  const times=[0,1,2,3,6];
  const rows=[["t in min","Zuwachs in l","Vorrat in l"],
    ...times.map(t=>[t,barrel.at(t).change.number(),barrel.at(t).stock.number()])];
  book(ctx,p,rows,{x:92,y:24,width:576,h:48,size:27,
    show:(i,j)=>!i||!j?1:m.stagger(i-1,2.4,j===1?1:9,1.4)});
  const a=m.range(19,23);
  group(ctx,{opacity:a},()=>text(ctx,p,"V(t) = 4 + 2t",380,356,38));
}
function layer({ctx,p,m}){
  const r=m.range(4,11),up=m.range(14,22);
  const c=orbit({target:[1.25,1,.6],center:[246,193],yaw:-.65,pitch:.6,scale:92});
  const get=brick(ctx,c,[0,0,0],[2.5,2,.07+.73*r+.4*up],{colors:["#40808d","#55aaad","#afe2d9"]});
  if(r===1)dimension(ctx,p,get([0,1,0]),get([0,1,1]),up===0?"8 cm":up===1?"12 cm":"h",
    {dx:-13,dy:0,tx:-30,ty:0,size:22});
  text(ctx,p,"G = 5 dm²",570,72);
  group(ctx,{opacity:r},()=>{
    text(ctx,p,"4 dm³ : 5 dm²",570,141);
    text(ctx,p,"= 0,8 dm",570,198);
  });
  group(ctx,{opacity:up},()=>{
    text(ctx,p,"6 dm³ : 5 dm²",570,280);
    text(ctx,p,"= 1,2 dm",570,339);
  });
}
function scale({ctx,p,m}){
  const t=m.at(track([0,0],[4,0],[28,6,linear]));
  height(ctx,p,t,{clock:m.reduced?0:m.t,marks,stream:m.t>=4});
  group(ctx,{opacity:m.range(22,27)},()=>{
    box(ctx,400,103,276,60,p.paper,10,p.ink);
    text(ctx,p,"h(t) = 8 + 4t",538,133,30);
  });
}
function brim({ctx,p,m}){
  const t=m.at(track([0,6],[3,6],[9,8,linear],[14,8],[23,10,linear]));
  const {grid}=volume(ctx,p,t,{clock:m.reduced?0:m.t,marks});
  group(ctx,{opacity:m.range(1,5)},()=>{
    line(ctx,[grid.point(0,20),grid.point(10,20)],p.ink,2,[7,6]);
    text(ctx,p,"20 l",352,108,23);
  });
  group(ctx,{opacity:m.range(12,15)},()=>{
    dot(ctx,...grid.point(8,20),9,p.glow,p.ink,3);
  });
  group(ctx,{opacity:m.range(19,24)},()=>{
    box(ctx,423,229,269,64,p.paper,12,p.ink);
    text(ctx,p,"4 l zu viel",558,260,29);
  });
}
function inverse({ctx,p,m}){
  const gaps=[0,7,15,23];
  const lines=["28 cm = 2,8 dm","5 dm² · 2,8 dm = 14 l","14 l − 4 l = 10 l","10 l : (2 l/min) = 5 min"];
  for(const [i,s] of lines.entries())group(ctx,{opacity:i?m.range(gaps[i],gaps[i]+3):1},()=>{
    const y=70+i*84;
    dot(ctx,84,y,22,i===3?p.mark:p.ink);
    label(ctx,i+1,84,y,{size:24,color:p.paper});
    text(ctx,p,s,419,y,34);
    if(i>0)line(ctx,[[84,y-62],[84,y-23]],p.ink,2.5);
  });
}
sequence([
 {paper:"tide",paint:start,lines:[
   [0,"Ein stehendes zylindrisches Fass fasst zwanzig Liter. Bevor die Leitung aufgeht, sind schon vier Liter darin."],
   [8,"Wir starten die Uhr. Der Zulauf liefert gleichmäßig zwei Liter pro Minute. Rechts trägt jeder Punkt die Zeit und den Vorrat zusammen."],
   [17,"Zwei Minuten nach Beginn sind vier Liter dazugekommen. Mit dem Anfangsvorrat ergeben sich acht Liter.","4 l + 2 min · 2 l/min = 8 l"],
   [25,"Nach vier Minuten sind es zwölf Liter, nach sechs Minuten sechzehn. Die Anzeige steigt zwischen den ganzen Minuten stetig."],
   [33,"Ein Schritt um zwei Minuten erhöht den Vorrat immer um vier Liter, solange Platz ist. Die Steigung beträgt zwei Liter je Minute.","4 l : 2 min = 2 l/min"]
 ]},
 {paper:"linen",paint:table,lines:[
   [42,"Trenne in der Tabelle den Zuwachs vom Vorrat. Bei null Minuten ist die hinzugekommene Menge null."],
   [50,"Den Vorrat bekommst du, wenn du den Anfangsbestand zu jeder neu angekommenen Menge addierst."],
   [59,"Bei t Minuten sind 2t Liter neu. Der Vorrat V in Litern ist deshalb eine lineare Funktion mit Anfangswert vier.","V(t) = 4 + 2t"],
   [67,"Nur der Zuwachs ist proportional zur Zeit. Wenn wir die Zeit verdoppeln, wird das bereits vorhandene Wasser nicht noch einmal eingefüllt."]
 ]},
 {paper:"meadow",paint:layer,lines:[
   [76,"Wie hoch stehen vier Liter? Die Grundfläche des Zylinders beträgt fünf Quadratdezimeter. Wir stellen uns dieselbe Wasserschicht in einem Kasten mit gleich großer Grundfläche vor."],
   [85,"Bei senkrechten Wänden bleibt die Querschnittsfläche gleich. Teile das Volumen durch die Grundfläche. Vier Liter sind vier Kubikdezimeter.","h = V : G"],
   [94,"Der Anfangspegel beträgt acht Zentimeter. Eine Minute später verteilen sich sechs Liter auf dieselbe Grundfläche.","6 dm³ : 5 dm² = 1,2 dm = 12 cm"],
   [103,"In dieser Minute steigt der Pegel um vier Zentimeter. Jede weitere Portion von zwei Litern bildet eine ebenso dicke Schicht."]
 ]},
 {paper:"tide",paint:scale,lines:[
   [112,"Zurück am Zylinder. Die senkrechte Achse zeigt jetzt Zentimeter. Der Anfangspunkt liegt bei acht."],
   [120,"Pro Minute klettert die Marke um vier Zentimeter. Halbe Minute, halber Anstieg.","(2 dm³/min) : 5 dm² = 0,4 dm/min"],
   [129,"Die gleiche Höhe der beiden Zeichnungen darf dich nicht täuschen. An der Achse stehen jetzt andere Zahlen und eine andere Einheit."],
   [138,"Die Höhe h in Zentimetern ist acht plus vier mal die Minutenzahl. Was geschieht nach acht Minuten?","h(t) = 8 + 4t"]
 ]},
 {paper:"linen",paint:brim,lines:[
   [147,"Wir lesen wieder Liter ab. Bei Minute sechs fehlen bis zum Rand noch vier Liter. Bei zwei Litern je Minute reicht der Platz zwei weitere Minuten."],
   [156,"Bei Minute acht werden zwanzig Liter erreicht. Bis einschließlich dieses Zeitpunkts passt die steigende Gerade.","4 + 2 · 8 = 20"],
   [165,"Das Wasser läuft weiter zu. Was oben über den Rand fließt, erhöht den Vorrat nicht mehr. Die Linie knickt ab."],
   [174,"Nach zehn Minuten würde die alte Regel vierundzwanzig Liter ergeben. Vier Liter liegen jetzt außerhalb des Fasses.","24 l = 20 l + 4 l"]
 ]},
 {paper:"dusk",paint:inverse,lines:[
   [182,"Drehen wir die Frage um. Wann erreicht die Oberfläche erstmals eine Kerbe in achtundzwanzig Zentimetern Höhe?"],
   [189,"Aus Höhe mal Grundfläche folgt der Vorrat. Vierzehn Liter passen tatsächlich ins Fass."],
   [196,"Davon waren vier Liter schon da. Es mussten also zehn Liter neu ankommen."],
   [203,"Bei zwei Litern je Minute dauert das fünf Minuten. Die Probe auf der Höhenskala bestätigt es.","8 + 4 · 5 = 28"]
 ]}
],{cover:36});
