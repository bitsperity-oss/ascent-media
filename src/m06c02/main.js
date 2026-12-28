import { sequence } from "../../shared/math/stage/sequence.js";
import { leafBeetle } from "../../shared/math/material/leaf-beetle.js";
import { measuringPier } from "../../shared/math/material/measuring-pier.js";
import { notation,frac,tint } from "../../shared/math/view/notation.js";
import { box,line,group,arrow,dot,label } from "../../shared/math/view/draw.js";

const {draw,x,kerf}=measuringPier();
const at=i=>x(i/8),cream="#fff2c9",dark="#113334",orange="#ffc373",green="#abede1";
const ticks=[11,13,21,23,25,56,58,80.2,82,96,98,100];
function walk({ctx,m,p}){
  const t=m.t;
  const u=ticks.map(stop=>m.range(stop-1.42,stop));
  const path=u.reduce((s,n)=>s+n,0);
  const position=path-2*(u[5]+u[6]);
  const turn=m.range(51.5,53.1)-m.range(76.4,78);
  const phase=t<19?0:t<50?1:t<65?2:t<89?3:4;
  const start=[0,2,5,3,5][phase],stop=[2,5,3,5,8][phase];
  const mark=at(start),goal=at(stop);
  draw(ctx,m.reduced?0:t,{},()=>{
    for(let i=1;i<8;i++){
      group(ctx,{opacity:m.stagger(i-1,.24,4.7,.45)},()=>{
        kerf(ctx,i/8,{width:5,depth:12});
        kerf(ctx,i/8,{upper:false,width:5,depth:12});
        line(ctx,[[at(i),146],[at(i),252]],"#552a178c",1.9,[3,6]);
      });
    }
    const bar=(a,b,color)=>{
      if(b<=a)return;
      box(ctx,at(a),228,at(b)-at(a),18,color,1,"#613613");
      for(let j=a+1;j<b;j++)line(ctx,[[at(j),229],[at(j),245]],"#5b3016",2.3);
    };
    bar(0,Math.min(position,start),"#216158");
    if(phase===2)bar(position,start,"#ffe7b5");
    else bar(start,position,"#9f351c");
    if(t>=8&&t<106){
      arrow(ctx,[mark,155],[goal,155],"#63290d",4,12);
      dot(ctx,mark,155,5,"#602306");
    }
    leafBeetle(ctx,at(position),195,21,{path:path*(at(1)-at(0)),angle:turn*Math.PI,feel:m.reduced?0:t});
  });
  const a=n=>frac(n,8),q=n=>tint(a(n),green),r=n=>tint(a(n),orange);
  const formula=phase===0?(t<8?[a(1)]:[q(0),"+",r(2),"=",a(t<13?"?":2)]):
    phase===1?[q(2),"+",r(3),"=",a(t<25?"?":5)]:
    phase===2?[q(5),"−",r(2),"=",a(t<58?"?":3)]:
    phase===3?[q(3),"+",r(t<82?"?":2),"=",a(5)]:
    [q(5),"+",r(t<100?"?":3),"=",a(8)];
  box(ctx,160,12,440,108,dark,14);
  notation(ctx,p,formula,380,66,{size:43,width:406,height:93,ink:cream});
  for(const i of [0,8]){
    box(ctx,at(i)-30,296,60,55,dark,11);
    label(ctx,i/8,at(i),324,{color:cream,size:35});
  }
  if(t>=8){
    const text=phase===2?"zwei zurück":phase===3?"zurück zum alten Ort":phase===4?"bis zum Ende":phase===0?"zwei Schritte":"drei weitere Schritte";
    box(ctx,153,294,454,60,dark,13);
    label(ctx,text,380,324,{color:cream,size:32,max:433});
  }
}
sequence([{paint:walk,paper:"linen",lines:[
  [0,"Für den Käfer bekommt das Brett einen neuen Maßstab. Teile es in acht gleich lange Abschnitte. Jeder Abschnitt ist ein Achtel."],
  [9,"Ein Schritt führt von einer Kerbe zur nächsten. Der Start zählt noch nicht. Nach zwei Schritten stehen wir bei zwei Achteln."],
  [19,"Drei Abschnitte kommen dazu. Zähle die Schritte weiter. Vom zweiten zum dritten, zum vierten, zum fünften Strich."],
  [28,"Die ersten zwei Abschnitte sind grün. Die drei neuen sind rot. Insgesamt reichen sie fünf Achtel des Brettes weit.","2/8 + 3/8 = 5/8"],
  [39,"Dürften wir unten 8 und 8 zu 16 addieren? Dann wären die Schritte nur noch halb so lang. Unsere Kerben haben sich aber nicht bewegt."],
  [50,"Der Käfer dreht sich um. Von fünf Achteln geht es zwei Achtel zurück. An welcher Kerbe hält er an?"],
  [60,"Nach dem Rückweg bleiben drei Achtel vom Anfang bis zum Käfer. Die hellen Felder sind die beiden Schritte zurück.","5/8 − 2/8 = 3/8"],
  [69,"Jetzt fragen wir umgekehrt. Wie viel fehlt von drei Achteln bis zur alten Stelle bei fünf Achteln? Schau auf die Lücke."],
  [79,"Zwei Schritte nach rechts. Dieselbe Strecke, die wir abgezogen haben, bringt uns wieder an die alte Stelle.","3/8 + 2/8 = 5/8"],
  [89,"Was fehlt noch bis zum Ende? Acht Achtel bilden ein Ganzes. Fünf davon sind schon geschafft."],
  [100,"Drei weitere Achtel schließen die Lücke. Fünf Achtel und drei Achtel ergeben das ganze Brett.","5/8 + 3/8 = 8/8 = 1"],
  [109,"Solange alle Schritte Achtel sind, ändern wir nur ihre Anzahl. Der Nenner benennt weiterhin die Schrittgröße."]
]}],{cover:34});
