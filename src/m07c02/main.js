import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,arrow,dot } from "../../shared/math/view/draw.js";
import { baseline,walk,signed } from "../../shared/math/view/walk.js";
import { lake,coordinate,ice,unit } from "../../shared/math/scenes/lake.js";
import { pebble } from "../../shared/math/material/stone.js";

const face={face:"Fraunces",size:35};
function station({ctx,p,m}){
  const d=3*m.range(18,24)+2*m.range(28,34);
  lake({ctx,m,model:{depth:Math.round(d*10)/10,origin:m.t>=4,show:m.t>=8,measure:m.t>=10}});
}
function anchor({ctx,p,m}){
  const d=Math.round((5-5*m.range(7,15)+5*m.range(22,27))*10)/10;
  const z=coordinate(d);
  const left=245,scale=.54;
  group(ctx,{x:left,y:192-(ice+d*unit)*scale,sx:scale},()=>lake({ctx,m,model:{depth:d,show:false,caption:false}}));
  // The inset has its own zero line, tick labels and zero marker.
  line(ctx,[[51,192],[left,192]],p.mark,3,[6,6]);
  line(ctx,[[left+760*scale,192],[717,192]],p.mark,3,[6,6]);
  label(ctx,"0",30,192,{...face,color:p.mark});
  const v=192-z*unit*scale;
  if(z===0)dot(ctx,198,v,5,p.other);
  else arrow(ctx,[198,192],[198,v],p.other,4,14);
  // Stay level with the stone, even for the last few centimetres above zero.
  box(ctx,52,v-23,128,46,p.paper);
  label(ctx,signed(z)+" m",116,v,{...face,color:p.ink,max:123});
  box(ctx,251,7,260,40,"#11344df0",19);
  label(ctx,"Bezugspunkt",381,27,{...face,size:26,color:p.ink});
  if(m.t>15) group(ctx,{opacity:m.range(15,18)},()=>{
    label(ctx,"Stein und Grund verschieben sich im Bild zusammen.",380,373,{size:25,color:p.ink});
  });
}
function distance({ctx,p,m}){
  const at=baseline(ctx,p,{from:-4,to:4,y:221});
  const second=m.range(7,12);
  for(const [a,f,c] of [[-3,1,p.other],[3,second,p.mark]]){
    group(ctx,{opacity:f},()=>{
      const u=m.range(1,5);
      walk(ctx,p,at,{a:0,b:a,lane:113,y:221,color:c,progress:a<0?u:f,text:signed(a)+" m"});
      pebble(ctx,a+8,at(a),220,21);
    });
  }
  group(ctx,{opacity:m.range(15,19)},()=>{
    line(ctx,[[at(-3),282],[at(3),282]],p.grid,2);
    for(const a of [-3,3]){
      label(ctx,"|"+a.toString().replace("-","−")+"| = 3",at(a/2),330,{...face,color:p.ink});
      for(let j=0;j<3;j++){
        const s=Math.sign(a);
        box(ctx,at(s>0?j:-j-1)+2,279,75,10,p.mark,4);
      }
    }
  });
  group(ctx,{opacity:m.range(26,29)},()=>label(ctx,"Abstand zur Null",380,375,{size:24,color:p.ink}));
}
function travel({ctx,p,m}){
  const at=baseline(ctx,p,{from:-5,to:2,y:211});
  const f=m.range(1,6),g=m.range(15,20);
  walk(ctx,p,at,{a:-3,b:-1,lane:99,y:211,color:p.mark,progress:f});
  if(m.t>14)walk(ctx,p,at,{a:-1,b:-3,lane:294,y:211,color:p.other,progress:g});
  const x=at(-3+2*(f-g));
  dot(ctx,x,211,12,p.paper,p.ink,4);
  if(m.t>25){
    group(ctx,{opacity:m.range(25,28)},()=>{
      label(ctx,"2 m in beiden Richtungen",380,374,{...face,size:27,color:p.ink});
    });
  }
}
function compare({ctx,p,m}){
  const y=ice+unit;
  const d=Math.round(50*m.range(8,15))/10;
  lake({ctx,m,model:{depth:d,caption:false}});
  dot(ctx,554,y,8,"#ffe7be","#563119");
  line(ctx,[[167,y],[547,y]],p.ink,2,[7,5]);
  box(ctx,239,y-25,147,50,"#ffe4b2",15);
  label(ctx,signed(coordinate(d,1))+" m",312,y,{face:"Fraunces",size:30,color:"#213940"});
  arrow(ctx,[431,ice+3*unit],[431,y],p.ink,4);
  box(ctx,243,21,276,51,"#153937df",15);
  label(ctx,"Änderung  +2 m",380,47,{...face,size:29,color:p.ink});
}
sequence([
  {paint:station,paper:"night",lines:[
    [0,"Unter dem Eis leuchtet ein Punkt auf einem Stein."],
    [5,"Wir messen in Metern. Die Eisfläche ist die Null. Nach oben ist positiv."],
    [11,"Drei Meter unter dem Eis. Die Drei sagt, wie weit der Punkt von der Null entfernt ist. Das Minus heißt hier „unterhalb“.","−3 m"],
    [19,"Senke nur den Maßstab. Wenn seine Null am hellen Punkt ankommt, ist dessen Koordinate null.","−3 m → 0 m"],
    [27,"Schiebe die Null bis zum Grund. Der See ist fünf Meter tief. Wo liegt der Stein relativ zum neuen Bezugspunkt?"],
    [35,"Jetzt liegt er zwei Meter darüber. Die Zahl hat sich geändert. Der Stein liegt noch auf genau demselben Felsen.","+2 m"]
  ]},
  {paint:anchor,paper:"night",lines:[
    [44,"Jetzt folgt die Kamera der Null. Sie bleibt im Bild auf der gestrichelten Linie."],
    [51,"Hebe die Null um fünf Meter. Die Kamera folgt ihr nach oben. Für den Stein liest du jetzt fünf Meter weniger ab.","2 − 5 = −3"],
    [60,"Der Abstand zwischen Stein und Grund hat sich dabei nicht geändert. Er bleibt zwei Meter."],
    [66,"Und zurück. Senkst du die Null um fünf Meter, werden alle Koordinaten um fünf größer.","−3 + 5 = 2"]
  ]},
  {paint:distance,paper:"tide",lines:[
    [75,"Drehe die Skala. Jetzt ist rechts positiv. Drei Schritte links von null liegt −3."],
    [82,"Auf der anderen Seite findest du plus drei. Beide sind gleich weit von null entfernt. Die Orte sind verschieden."],
    [91,"Den Abstand einer Zahl von der Null nennen wir ihren Betrag. Die senkrechten Striche um die Zahl meinen diesen Abstand.","|−3| = |3| = 3"],
    [100,"Ein Abstand kann null oder positiv sein. Das Vorzeichen verrät die Seite. Am Betrag allein erkennst du sie nicht." ]
  ]},
  {paint:travel,paper:"linen",lines:[
    [109,"Von −3 zu −1. Wie viele Schritte sind es? In welche Richtung gehst du?"],
    [116,"Zwei Schritte nach rechts. Beide Koordinaten sind negativ. Die Änderung ist positiv. Rechne Ziel minus Start.","−1 − (−3) = +2"],
    [124,"Kehre um. Die zwei Schritte führen nach links. Beim Vertauschen von Start und Ziel kehrt sich das Vorzeichen der Änderung um.","−3 − (−1) = −2"],
    [134,"Die Länge beider Wege ist gleich. Der Betrag der Differenz liefert den Abstand der beiden Punkte.","|−2| = |+2| = 2"]
  ]},
  {paint:compare,paper:"night",lines:[
    [143,"Ein zweiter Punkt liegt einen Meter unter dem Eis. Verfolge den Pfeil vom Stein zu diesem Punkt.","−1 − (−3) = +2"],
    [151,"Verschiebe die Null. Beide Punkte erhalten gleichzeitig neue Zahlen. Der Pfeil behält seine Länge und seine Richtung."],
    [160,"Vom Grund aus liegen die Punkte zwei und vier Meter hoch. Endwert minus Anfangswert ergibt wieder plus zwei.","4 − 2 = +2"],
    [169,"Beide Zahlen wachsen um fünf. Beim Subtrahieren fällt die gemeinsame Verschiebung weg.","(−1 + 5) − (−3 + 5) = 2"],
    [177,"Frage beim nächsten Messwert zuerst, wo die Null liegt und welche Richtung positiv ist."]
  ]}
],{cover:37});
