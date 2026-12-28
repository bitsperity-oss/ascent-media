import { strike } from "../../shared/math/view/strike.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { urn } from "../../shared/math/models/urn.js";
import { marble,pouch,inventory } from "../../shared/math/material/pouch.js";
import { chanceTree } from "../../shared/math/view/chance-tree.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { fractionBar } from "../../shared/math/view/algebra.js";
import { toss } from "../../shared/math/core/motion.js";
import { bench } from "../../shared/math/material/bench.js";
const table=bench("lake",312),tree=urn({R:2,W:1});
function stones({ctx,m}){
  table(ctx,()=>{
    const balls=["R","R","W"],u=i=>m.stagger(i,2.4,1,1.9);
    const inside=balls.filter((x,i)=>!u(i));
    pouch(ctx,217,234,228,inside);
    balls.forEach((key,i)=>{
      const t=u(i);
      if(t)marble(ctx,...toss([215,132],[388+i*93,286],141,t),37,key,{lift:Math.sin(Math.PI*t)});
    });
  });
}
function arms({ctx,p,m}){
  const one=m.range(0,6),two=m.range(6,10),left=m.range(13,17),right=m.range(21,25);
  chanceTree(ctx,p,tree,{first:one,second:0,numbers:two,totals:0,unit:54});
  for(const [i,n] of tree.root.branches.entries()){
    const y=i?302:111;
    group(ctx,{opacity:i?right:left},()=>{
      label(ctx,i?"nach Weiß":"nach Rot",402,y-41,{color:p.ink,size:27,align:"left"});
      const balls=inventory(n.bag);
      balls.forEach((key,k)=>marble(ctx,447+83*k,y+17,32,key));
      label(ctx,"2 übrig",650,y+17,{color:p.ink,size:28});
    });
  }
}
function grow({ctx,p,m}){
  const red=m.range(2,7),white=m.range(16,21);
  const scope=m.t<15?"R":m.t<30?"W":null;
  chanceTree(ctx,p,tree,{second:n=>n.path[0]==="R"?red:white,unit:46,totals:0,focus:n=>!scope||n.path[0]===scope});
  const positions=[63,160,257];
  for(const [i,n] of tree.leaves.entries()){
    group(ctx,{opacity:i<2?m.range(7,8):m.range(21,22)},()=>{
      label(ctx,n.path.join(""),645,positions[i],{size:32,color:p.ink});
    });
  }
  group(ctx,{opacity:m.range(23,26)},()=>{
    strike(ctx,"WW",645,354,{size:31,color:p.ink},{w:88,h:46,ink:p.mark,paper:p.paper});
  });
}
function multiply({ctx,p,m}){
  const row=tree.leaves[m.t<24?0:m.t<33?1:2];
  const [a,b]=row.path;
  const first=tree.root.branches.find(n=>n.path[0]===a);
  const [i,n]=first.ratio,[j,k]=row.ratio;
  marble(ctx,86,97,35,a);
  fractionBar(ctx,150,69,450,54,n,i,p,p.mark);
  label(ctx,i+"/"+n,675,97,{size:32,color:p.ink});
  group(ctx,{opacity:m.range(6,9)},()=>{
    marble(ctx,86,215,35,b);
    box(ctx,150,188,450,54,p.soft);
    fractionBar(ctx,150,188,450*i/n,54,k,j,p,p.other);
    line(ctx,[[150+450*i/n,124],[150+450*i/n,188]],p.ink,2,[7,6]);
    label(ctx,j+"/"+k,675,215,{size:32,color:p.ink});
  });
  group(ctx,{opacity:m.range(12,15)},()=>{
    label(ctx,a+b+"     "+i+"/"+n+" · "+j+"/"+k+" = "+row.mass,380,328,{size:40,color:p.ink,face:"Fraunces"});
  });
}
function total({ctx,p,m}){
  const u=m.range(1,6);
  chanceTree(ctx,p,tree,{totals:u,unit:45});
  group(ctx,{opacity:m.range(10,13)},()=>{
    label(ctx,"⅓ + ⅓ + ⅓ = 1",529,349,{color:p.ink,size:35});
  });
}
sequence([
 {paper:"linen",paint:stones,lines:[
   [0,"Drei gleich große Steine, zwei rote und ein weißer. Jeder einzelne Stein soll beim blinden Griff dieselbe Chance haben."],
   [9,"Wir mischen sie wieder. Für zwei Griffe bleibt der zuerst gezogene Stein draußen. Wie verteilen sich die Chancen jetzt?"]
 ]},
 {paper:"meadow",paint:arms,lines:[
   [17,"Vom Start verzweigen sich die Möglichkeiten des ersten Griffs. Zwei von drei Steinen führen nach Rot. Einer führt nach Weiß."],
   [24,"Die beiden Brüche ergeben zusammen eins. Der obere Ast ist doppelt so breit wie der untere."],
   [31,"Nach Rot liegt noch ein roter Stein im Beutel und der weiße ist auch noch da."],
   [39,"Nach Weiß sind beide roten Steine übrig. Für den nächsten Griff haben wir in beiden Fällen zwei Steine, aber andere Farben."]
 ]},
 {paper:"linen",paint:grow,lines:[
   [46,"Verzweigen wir zuerst den roten Ast. Von den zwei verbliebenen Steinen ist einer rot. Der obere Weg bekommt die Hälfte."],
   [54,"Die andere Hälfte geht an Weiß. Beachte den Nenner. Wir zählen nur die Steine, die nach Rot übrig sind."],
   [62,"Nun der Weg nach einem weißen Stein. Beide verbliebenen Steine sind rot. Rot ist jetzt sicher."],
   [69,"Zwei von zwei bedeutet eins. Der ganze untere Ast läuft weiter zu Rot. Für Weiß nach Weiß bleibt kein Weg."],
   [77,"An jeder Verzweigung ergeben die Brüche der ausgehenden Äste zusammen eins. Trotzdem ist nicht jeder dieser Äste gleich breit."],
   [86,"Der Bruch gilt ab der letzten Verzweigung. Die Breite zeigt die Chance vom Start bis zu dieser Stelle."]
 ]},
 {paper:"tide",paint:multiply,lines:[
   [94,"Für den Weg Rot und noch einmal Rot nehmen wir zuerst zwei Drittel aller Fälle."],
   [101,"Teile nur den ersten roten Abschnitt. Beim zweiten Griff bleibt die Hälfte."],
   [106,"Eine Hälfte von zwei Dritteln ist ein Drittel. Das Wort „von“ bedeutet hier Multiplikation."],
   [112,"Das ist die erste Pfadregel. Multipliziere entlang des Weges die Wahrscheinlichkeiten seiner Äste."],
   [119,"Rot und dann Weiß hat dieselbe Rechnung. Einer der zwei verbleibenden Steine ist weiß."],
   [128,"Weiß und dann Rot beginnt mit nur einem Drittel. Dafür ist der zweite Griff sicher rot. Das Produkt bleibt ein Drittel."],
   [136,"Der zweite Faktor hängt hier vom ersten Griff ab. Die Pfadregel funktioniert gerade mit diesen angepassten Chancen."]
 ]},
 {paper:"meadow",paint:total,lines:[
   [144,"Die drei Enden sind gleich breit. Jede dieser Farbfolgen hat in diesem besonderen Beutel die Wahrscheinlichkeit ein Drittel."],
   [154,"Genau einer der drei Wege tritt ein. Addieren wir alle Wege, kommt eins heraus. Das ist unsere Probe."],
   [165,"Andere Anzahlen oder Zurücklegen verändern den Baum. Zähle für jeden Ast neu, was zu diesem Zeitpunkt im Beutel liegt."]
 ]}
],{cover:82});
