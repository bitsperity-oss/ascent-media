import { sequence } from "../../shared/math/stage/sequence.js";
import { normalized,superscript,decadeSteps } from "../../shared/math/models/decades.js";
import { pollen,veinField } from "../../shared/math/material/pollen.js";
import { places,normalizedText } from "../../shared/math/view/places.js";
import { arrow,group,line,box,label } from "../../shared/math/view/draw.js";
import { book } from "../../shared/math/view/book.js";

const dust=pollen(),leaf=veinField(2),q=normalized("0,000073");
const write=(ctx,p,t,x,y,size=37,color=p.ink)=>label(ctx,t,x,y,{size,color,face:"Fraunces"});
function measure({ctx,p,m,index}){
  leaf(ctx);dust(ctx,197,196,138.7);
  box(ctx,365,76,365,247,"#12372e",21);
  write(ctx,p,"73 µm",546,142,54,p.mark);
  line(ctx,[[412,199],[681,199]],p.other,2.1);
  group(ctx,{opacity:m.range(4,8)},()=>write(ctx,p,index<2?"73 / 1 000 000 m":q.plain()+" m",546,254,36));
  const d=138.7*m.range(0,3);
  line(ctx,[[197-d,196],[197+d,196]],"#233422",3);
  for(const s of [-1,1])line(ctx,[[197+s*d,183],[197+s*d,209]],"#233422",3);
}
function discover({ctx,p,m,index}){
  const n=index===0?0:index===1?-1:index===2?-5:-6;
  const x=places(ctx,p,q,0,{hot:n});
  const s=["Einer","Zehntel","Hunderttausendstel","Millionstel"][index];
  const y=m.range(0,1.4);
  arrow(ctx,[x(n),291],[x(n),291-46*y],p.mark,3.8,12);
  write(ctx,p,s,380,339,37,p.mark);
}
const walk=decadeSteps(q,{start:4,period:5,travel:3});
function slide({ctx,p,m}){
  const {count:k,shift,readAt,place}=walk.at(m);
  places(ctx,p,q,shift,{hot:readAt===null?null:place});
  const x=128+101*k;
  line(ctx,[[128,274],[633,274]],p.other,2.5);
  for(let i=0;i<6;i++)line(ctx,[[128+i*101,267],[128+i*101,281]],p.other,3);
  arrow(ctx,[x,302],[x,281],p.mark,3.2,12);
  const text=readAt===null?q.plain(Math.floor(k))+"  ·  10":
    q.plain()+" · 10"+superscript(readAt)+" = "+q.plain(readAt);
  write(ctx,p,text,380,346,35);
}
function balance({ctx,p,m,index}){
  const left=177,right=579;
  for(const [x,s] of [[left,"0,000073"],[right,"7,3"]]){
    box(ctx,x-124,146,248,99,p.soft,17);
    write(ctx,p,s,x,196,43);
  }
  for(const [j,txt] of ["· 100 000",index<2?"· 1/100 000":"· 10⁻⁵"].entries()){
    const k=m.stagger(j,8,0,3.5);
    const start=j?right:left,y=j?286:108;
    arrow(ctx,[start,y],[start+(j?-1:1)*k*(right-left),y],j?p.mark:p.other,4,17);
    group(ctx,{opacity:k},()=>write(ctx,p,txt,378,j?338:58,39,j?p.mark:p.other));
  }
}
function compare({ctx,p,m,index}){
  const rows=[["Einheit","Maßzahl","Normdarstellung"],["m",q.plain(),normalizedText(q)],
    ["mm",q.plain(3),normalizedText(q,3)],["µm",q.plain(6),normalizedText(q,6)]];
  book(ctx,p,rows,{x:43,y:48,width:674,h:66,size:31,weights:[1,1.7,2.15],
    show:(i,j)=>i<2?1:m.stagger(i-2,16,6+2*j,2),active:(i,j)=>i===Math.min(3,1+Math.ceil(index/2))&&j===2});
  write(ctx,p,index<3?"1 m = 1 000 mm":"1 mm = 1 000 µm",380,350,34,p.other);
}
sequence([
 {paper:"night",paint:measure,lines:[
   [0,"Unser Pollenkorn hat im Modell einen Durchmesser von 73 Mikrometern. Wie viele Meter sind das?"],
   [8,"Ein Meter enthält eine Million Mikrometer. Wenn wir in Metern messen, teilen wir die Maßzahl durch eine Million."],
   [16,"Wir landen weit rechts vom Komma. Wo beginnt der Teil der Zahl, der uns auf den ersten Blick etwas über die Größe sagt?","73 µm = 0,000073 m"]
 ]},
 {paper:"linen",paint:discover,lines:[
   [24,"Die Stellenwerttafel ordnet jeder Ziffer einen Wert zu. Links neben dem Komma stehen die Einer. Hier ist es eine Null."],
   [32,"Eine Stelle weiter rechts kommen die Zehntel. Wir teilen den Stellenwert bei jedem Schritt durch zehn.","1/10 = 10⁻¹"],
   [40,"Die erste Ziffer ungleich null ist die Sieben auf der fünften Nachkommastelle. Sie zählt Hunderttausendstel.","7 · 10⁻⁵"],
   [48,"Die Drei zählt Millionstel. Zusammen sind das dreiundsiebzig Millionstel. Die vier Nullen vor der Sieben halten ihre Plätze frei.","7 · 10⁻⁵ + 3 · 10⁻⁶"]
 ]},
 {paper:"tide",paint:slide,lines:[
   [56,"Wir möchten eine Zahl mit genau einer Ziffer vor dem Komma, die keine Null ist. Das Komma bleibt in der Tafel fest."],
   [64,"Multiplizieren wir mit zehn, rückt jede Ziffer um eine Stelle nach links. Dadurch wird ihr Beitrag zehnmal so groß."],
   [72,"Zähle die Schritte der Sieben zur Einerstelle. Die Drei wandert mit. Der Abstand der beiden Ziffern bleibt gleich."],
   [83,"Nach fünf Schritten steht dort 7,3. Diese neue Zahl ist hunderttausendmal so groß wie die ursprüngliche Maßzahl.","0,000073 · 10⁵ = 7,3"]
 ]},
 {paper:"meadow",paint:balance,lines:[
   [90,"Jetzt müssen wir die Vergrößerung ausgleichen. Denn der Durchmesser des Korns soll derselbe bleiben."],
   [98,"Zurück geht es durch Division durch hunderttausend. Wir können genauso gut mit dem Kehrwert multiplizieren.","7,3 · 1/100 000"],
   [106,"Für diesen Kehrwert schreiben wir zehn hoch minus fünf. Das Minus gehört zum Exponenten. Die Länge bleibt positiv.","10⁻⁵ = 1/10⁵"],
   [114,"Die Normdarstellung einer positiven Zahl hat die Form a mal zehn hoch n. Der Faktor a ist mindestens eins und kleiner als zehn. Der Exponent n ist ganz.","1 ≤ a < 10"]
 ]},
 {paper:"linen",paint:compare,lines:[
   [124,"In Metern bekommen wir also 7,3 mal zehn hoch minus fünf. Der Exponent verrät, wo die erste bedeutende Ziffer steht."],
   [133,"Wechseln wir zu Millimetern, brauchen wir tausendmal so viele kleinere Einheiten. Die Maßzahl wächst um den Faktor zehn hoch drei."],
   [142,"Der Exponent steigt um drei, von minus fünf auf minus zwei. Der Faktor 7,3 bleibt. Die beiden Zeilen beschreiben dieselbe Länge.","−5 + 3 = −2"],
   [151,"Noch einmal tausendmal kleinere Einheiten. Bei den Mikrometern landen wir wieder bei 73. In Normdarstellung ist das 7,3 mal zehn hoch eins."],
   [161,"Zum Prüfen kannst du jeden Weg rückwärts gehen. Wechsle von Millimetern zurück zu Metern. In welche Richtung rückt die Sieben?","0,073 mm = 0,000073 m"]
 ]}
],{cover:44});
