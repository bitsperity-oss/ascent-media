import { sequence } from "../../shared/math/stage/sequence.js";
import { crossings } from "../../shared/math/view/crossing.js";
import { wedge } from "../../shared/math/view/angles.js";
import { polar,rad } from "../../shared/math/models/geometry.js";
import { group,dot,line } from "../../shared/math/view/draw.js";
import { rings } from "../../shared/math/material/ripple.js";
import { mix } from "../../shared/math/core/numbers.js";

const light=58;
function pond({ctx,p,m,index}){
  const scene=crossings(ctx,p,{deck:true,water:true,light});
  if(index>0)scene.angle("A",0,{ink:"#fff0a0",text:true,t:m.range(7,11)});
  if(index>1)scene.angle("B",0,{ink:"#fff0a0",text:"?",t:m.range(16,19)});
  if(!m.reduced)rings(ctx,116,237,67,m.t%4,{aspect:.58,duration:2.7});
}
function focus({ctx,p,m,index}){
  const O=[380,199];
  const rays=[0,-light,-180,180-light].map(a=>polar(O,370,rad(a)));
  line(ctx,[rays[2],rays[0]],p.ink,4);line(ctx,[rays[1],rays[3]],p.other,4);
  dot(ctx,...O,7,p.ink);
  const mark=(n,start,text,r,multiple=1)=>{
    if(m.t<start)return;
    wedge(ctx,p,rays[n],O,rays[(n+1)%4],{r,t:m.range(start,start+2),arcs:multiple,text,
      ink:n%2?p.other:p.mark,offset:34,size:32});
  };
  mark(0,0,"58°",75);
  mark(1,9,index>=2?"122°":"?",75,2);
  mark(2,27,index>=4?"58°":"?",75);
  mark(3,44,"122°",75,2);
  if(index===1||index===2)group(ctx,{opacity:m.range(9,12)},()=>{
    wedge(ctx,p,rays[0],O,rays[2],{r:159,weight:2,fill:0,ink:p.ink});
  });
}
function copy({ctx,p,index,m}){
  const {A,B,angle}=crossings(ctx,p,{light});
  const u=m.range(7,15);
  angle("A",0,{text:"58°"});
  if(u>0){
    group(ctx,{opacity:1-m.range(15,18)},()=>{
      const center=A.map((x,j)=>mix(x,B[j],u));
      line(ctx,[polar(center,-130,0),polar(center,130,0)],p.mark,2.5,[6,5]);
      dot(ctx,...center,7,p.mark);
    });
    angle(u,0,{text:u===1?"58°":"",r:49});
  }
  if(index>=3)angle("A",2,{t:m.range(27,30),text:true});
  if(index>=4){
    angle("B",2,{t:m.range(37,39),text:true});
    group(ctx,{opacity:m.range(37,41)},()=>{
      for(const path of ["A","B"]){
        angle(path,1,{text:"122°",r:47,offset:39,ink:p.other});
        angle(path,3,{text:"122°",r:47,offset:39,ink:p.other});
      }
    });
  }
}
function alternate({ctx,p,index,m}){
  const beta=-15*m.range(18,24)+15*m.range(42,47);
  const {A,B,angle}=crossings(ctx,p,{beta,light});
  angle("A",2,{text:true});
  angle("B",0,{text:beta===0||beta===-15,ink:beta?p.other:p.mark});
  if(index===0||index===1){
    const t=m.range(1,6);
    line(ctx,[[A[0]-172,A[1]],A,B,[B[0]+172*t,B[1]]],p.mark,3,[4,6]);
  }
  if(index>=3)angle("B",2,{text:beta===0||beta===-15,ink:beta?p.other:p.mark});
  if(index===1||index===4)angle("A",0,{text:true});
}
sequence([
 {paint:pond,paper:"dusk",lines:[
  [0,"Zwei gerade Stege laufen parallel über das Wasser. Stell dir vor, du siehst von oben auf ihre Mittellinien."],
  [7,"Ein schmaler Lichtstreifen kreuzt beide Stege. Am ersten Schnittpunkt A messen wir 58 Grad."],
  [16,"Können wir den Winkel bei B kennen, ohne ihn zu messen?"]
 ]},
 {paint:focus,paper:"tide",lines:[
  [25,"Betrachte zuerst nur eine Kreuzung. Die beiden Schenkel des markierten Winkels sind Teile zweier Geraden."],
  [34,"Direkt daneben liegt ein Nebenwinkel. Die beiden teilen einen Schenkel. Die übrigen Schenkel bilden zusammen eine Gerade."],
  [43,"Der Bogen über der Geraden umfasst 180 Grad. Ziehe 58 Grad ab. Für den Nachbarn bleiben 122 Grad.","180° − 58° = 122°"],
  [52,"Nun der Winkel gegenüber. Auch er hat den blauen Winkel als Nachbarn. Deshalb ergänzt er dieselben 122 Grad auf 180 Grad."],
  [61,"Die gegenüberliegenden Winkel heißen Scheitelwinkel. Sie sind gleich groß, weil beide denselben Nebenwinkel auf 180 Grad ergänzen."],
  [69,"Gegenüber den 122 Grad stehen wiederum 122 Grad. Diese Aussagen gelten an jeder Kreuzung zweier verschiedener Geraden."]
 ]},
 {paint:copy,paper:"linen",lines:[
  [78,"Jetzt kommt der zweite Schnittpunkt dazu. Die kleinen Pfeilmarken sagen, dass die beiden Stege parallel sind."],
  [85,"Verschiebe die Ecke bei A geradewegs bis B. Die Richtung der Schenkel bleibt dabei gleich. Der eine gleitet an der Lichtlinie entlang."],
  [95,"Der andere trifft genau die Richtung des zweiten Stegs. Winkel in dieser gleichen Lage heißen Stufenwinkel. An Parallelen sind sie gleich."],
  [105,"Übertrage nun auch den Scheitelwinkel bei A. Sein Partner bei B ist ebenfalls 58 Grad groß."],
  [115,"Alle vier spitzen Winkel tragen einen Bogen. Die vier stumpfen tragen zwei. Eine einzige Messung bestimmt alle acht.","4 · 58° + 4 · 122° = 720°"]
 ]},
 {paint:alternate,paper:"meadow",lines:[
  [126,"Lass nur die zwei inneren Winkel auf verschiedenen Seiten der Lichtlinie stehen. Sie bilden ein Paar von Wechselwinkeln."],
  [136,"Der untere Winkel ist Stufenwinkel zum oberen äußeren. Dieser wiederum ist Scheitelwinkel zum oberen inneren. Deshalb sind beide markierten Winkel gleich."],
  [144,"Was ändert sich, wenn wir nur den unteren Steg drehen? Die beiden Stege sind jetzt nicht mehr parallel."],
  [155,"Unten messen wir nun 73 Grad. Dort sind die beiden Scheitelwinkel weiter gleich. Die Wechselwinkel oben und unten sind verschieden."],
  [167,"Sobald die Stege wieder parallel sind, stimmen auch die Wechselwinkel wieder überein.","Parallelität ⇒ gleich große Wechselwinkel"]
 ]},
 {paint:copy,paper:"dusk",lines:[
  [178,"Wir haben drei Ideen benutzt. Eine Gerade trägt 180 Grad. Gegenüberliegende Winkel haben denselben Nebenwinkel."],
  [188,"Und eine Verschiebung ändert keine Richtung. So kommt die Parallelität ins Spiel."],
  [198,"Kann man auch umgekehrt aus gleich großen Wechselwinkeln auf parallele Stege schließen?"]
 ]}
],{cover:20});
