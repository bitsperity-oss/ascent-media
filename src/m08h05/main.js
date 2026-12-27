import { sequence } from "../../shared/math/stage/sequence.js";
import { channel,current } from "../../shared/math/view/current.js";
import { bank } from "../../shared/math/material/bank.js";
import { intercept } from "../../shared/math/view/intercept.js";
import { dilation } from "../../shared/math/models/similarity.js";
import { group,label,line,polygon,trace,dot,box } from "../../shared/math/view/draw.js";
import { circles } from "../../shared/math/models/loci.js";
import { track } from "../../shared/math/core/motion.js";
import { polar } from "../../shared/math/models/geometry.js";
import { measure } from "../../shared/math/view/construction.js";
import { proofLines } from "../../shared/math/view/reason.js";

const S=[69,181],A=[260,136],B=[260,226];
const creek=channel([[-16,167],[85,182],[195,177],[257,191],[363,171],[487,192],[594,153],[674,146],[770,186]]);
const land=bank(760,400,[creek],{bed:39,seed:310});
function map({ctx,p,m}){
  const u=m.range(20,29);
  ctx.drawImage(land,0,0,760,400);
  current(ctx,creek,{t:m.reduced?0:m.t,width:27});
  for(const q of [A,B]){
    const path=[S,dilation(S,3.8)(q)];
    line(ctx,path,"#8e5a36",12);line(ctx,path,"#f4d293",8);
  }
  for(const k of [1,2.7]){
    const [x,y]=dilation(S,k)(A),h=k*90;
    box(ctx,x-13,y,26,h,"#633a22",1);
    const count=Math.round(h/9);
    for(let i=0;i<count;i++)box(ctx,x-11,y+i*h/count,22,h/count-1,i%3?"#d6a86f":"#eec389");
    for(const j of [-1,1])line(ctx,[[x+12*j,y],[x+12*j,y+h]],"#503520",2.4);
  }
  group(ctx,{opacity:m.range(4,9)},()=>{
    for(const q of [A,B])line(ctx,trace([S,dilation(S,3.2)(q)],m.range(4,11)),"#fff9c1",3.5);
    dot(ctx,...S,7,"#ffefab","#64321c",2);
  });
  group(ctx,{opacity:u},()=>{
    box(ctx,0,0,760,400,p.paper);
    intercept(ctx,p,S,A,B,2.7);
  });
}
function scale({ctx,p,m}){
  const u=m.range(19,28);
  const k=m.at(track([0,2.7],[29,2.7],[37,1.7],[43,2],[49,2]));
  const t=m.range(2,7);
  intercept(ctx,p,S,A,B,k,{angles:t});
  if(u>0&&u<1)polygon(ctx,[S,A,B].map(dilation(S,1+u*(k-1))),p.mark+"33",p.mark,3.7);
  label(ctx,m.t<14?"AB ∥ CD":m.t<30?"△ SAB ∼ △ SCD":"k = "+String(k.toFixed(1)).replace(".",","),380,365,{size:31,color:p.ink});
}
const a=polar(S,195,-.23),b=circles(S,260,a,130).points[1];
function ratios({ctx,p,m}){
  const paths=1-m.range(27,31);
  const {C,D}=intercept(ctx,p,S,a,b,2,{paths,bands:1-paths});
  if(m.t<28){
    group(ctx,{opacity:m.range(2,5)},()=>{
      label(ctx,"SA = 3",162,122,{color:p.mark,size:24});
      label(ctx,"SC = 6",336,67,{color:p.other,size:24});
    });
    group(ctx,{opacity:m.range(9,12)},()=>{
      label(ctx,"SB = 4",180,250,{color:p.mark,size:24});
      label(ctx,"SD = 8",447,337,{color:p.other,size:24});
    });
  }else{
    group(ctx,{opacity:m.range(28,32)},()=>{
      measure(ctx,p,a,b,"2",{offset:-31,ink:p.mark});
      measure(ctx,p,C,D,m.t<42?"?":"4",{offset:-31,ink:p.other});
    });
  }
  const f=m.t<15?"SC : SA = SD : SB":m.t<28?"6 : 3 = 8 : 4 = 2":m.t<41?"CD : AB = SC : SA":"CD : 2 = 6 : 3";
  label(ctx,f,380,374,{size:29,color:p.ink});
}
function difference({ctx,p,m}){
  const k=2.5;
  const {C,D}=intercept(ctx,p,S,A,B,k);
  group(ctx,{opacity:m.range(2,6)},()=>{
    for(const [a,b] of [[A,C],[B,D]])line(ctx,[a,b],p.mark,7);
  });
  const s=m.t<10?"AC = SC − SA":m.t<19?"AC = k · SA − SA = (k − 1) · SA":m.t<28?"BD = (k − 1) · SB":"AC : SA = BD : SB = k − 1";
  label(ctx,s,380,362,{size:31,color:p.ink});
}
function butterfly({ctx,p,m}){
  const k=m.at(track([0,-1.7],[15,-1.7],[21,-1.3],[27,-1.5]));
  intercept(ctx,p,[467,180],[661,112],[661,248],k,{angles:m.range(6,10)});
  label(ctx,m.t<11?"gegenüberliegende Strahlen":"SC : SA = SD : SB = CD : AB",380,357,{color:p.ink,size:30});
}
function close({ctx,p,m}){
  group(ctx,{sx:.62,y:82},()=>intercept(ctx,p,S,A,B,2.5));
  proofLines(ctx,p,m,[
    [-2,"AB ∥ CD"],
    [5,"SC : SA = SD : SB"],
    [14,"CD : AB = SC : SA"],
    [22,"CD : AB = SD : SB"]
  ],{left:414,right:743,top:82,gap:75,size:31});
}
sequence([
 {paper:"linen",paint:map,lines:[
   [0,"Blick ins Tal. Vom selben Abzweig aus laufen zwei gerade Wege auseinander. Ein Bach schlängelt sich dazwischen."],
   [6,"Von oben wird aus jedem Weg ein Strahl. Beide haben denselben Anfangspunkt S."],
   [13,"Zwei gerade Stege verbinden die Wege. Sie sind parallel zueinander. Ob sie quer oder schräg zu den Wegen stehen, spielt keine Rolle."],
   [21,"Blende die Landschaft aus. Auf dem oberen Strahl treffen wir zuerst A, dann C. Unten gehören B und D dazu."]
 ]},
 {paper:"tide",paint:scale,lines:[
   [30,"Die Stege AB und CD liegen auf parallelen Geraden. Darum stimmen die beiden markierten Winkel oben überein. Sie sind Stufenwinkel."],
   [38,"Auch unten liefert die zweite Gerade durch S gleiche Stufenwinkel. Den Winkel bei S teilen sich beide Dreiecke."],
   [45,"Nach dem Winkelkriterium sind die Dreiecke SAB und SCD ähnlich. Lies die Reihenfolge der Ecken in beiden Namen gleich."],
   [50,"Vergrößere das erste Dreieck von S aus. A erreicht C in demselben Moment, in dem B den Punkt D erreicht."],
   [59,"Wie weit der zweite Steg entfernt ist, ändert den Faktor k. Die Richtung der Stege bleibt gleich."],
   [67,"Stellen wir den zweiten Steg doppelt so weit hinaus. Jede Entfernung von S wird verdoppelt."],
   [73,"Jetzt vergleichen wir eine andere Talform, in der die Wege bis zum ersten Steg unterschiedlich lang sind."]
 ]},
 {paper:"linen",paint:ratios,lines:[
   [79,"Oben sind es drei Längeneinheiten von S bis A. Die ganze Strecke bis C misst sechs."],
   [87,"Unten sind es vier von S bis B. Bis D ist es wieder doppelt so weit, also acht."],
   [95,"Die beiden Verhältnisse auf den Strahlen sind gleich. Das ist der erste Strahlensatz. Vergleiche jeweils groß mit klein."],
   [103,"Zähle von S aus. Bis zum zweiten Steg zählt auch der Teil vor dem ersten Steg."],
   [109,"Nun geht es um die Querstrecken. Der nahe Steg misst zwei. Wie lang muss der ferne sein?"],
   [116,"AB und CD sind entsprechende Seiten der ähnlichen Dreiecke. Ihr Verhältnis stimmt mit dem Verhältnis auf jedem Strahl überein."],
   [122,"Das ist der zweite Strahlensatz. Sechs geteilt durch drei ergibt zwei. Der zweite Steg muss also vier Einheiten lang sein."],
   [130,"Man kann auch alle Vergleiche umdrehen. Dann ist jedes Verhältnis ein Halb. Nur einen Bruch umzudrehen würde die Zuordnung zerstören."]
 ]},
 {paper:"meadow",paint:difference,lines:[
   [138,"Was ist mit den Zwischenstücken? In dieser Figur liegt A zwischen S und C. Oben bleibt AC, wenn wir von SC die Strecke SA abziehen."],
   [148,"Weil SC das k-Fache von SA ist, lässt sich SA ausklammern. Übrig bleibt der Faktor k minus eins."],
   [157,"Unten gilt dasselbe. Auch BD ist das (k − 1)-Fache der ersten Strecke."],
   [166,"So können wir auch die Zwischenstücke mit den ersten Abschnitten vergleichen. Hier ist k größer als eins."]
 ]},
 {paper:"clay",paint:butterfly,lines:[
   [174,"Verlängere beide Wege hinter S. Setze dort eine weitere Parallele. Jetzt liegt S zwischen den Stegen."],
   [183,"Die Winkel bei S sind Scheitelwinkel. An den Parallelen finden wir gleiche Wechselwinkel. Wieder sind die beiden Dreiecke ähnlich."],
   [192,"Die Streckung hat nun negatives Vorzeichen. Längen vergleichen wir mit dem Betrag. Beide Strahlensätze behalten dieselben Längenverhältnisse."],
   [201,"Für die Strecke von A bis C müssen wir in dieser Lage SA und SC addieren. S liegt dazwischen."]
 ]},
 {paper:"tide",paint:close,lines:[
   [208,"Beginne jede Rechnung mit der Frage, welche Geraden parallel sind und wo das Zentrum liegt."],
   [214,"Der erste Strahlensatz vergleicht die Strecken auf beiden Strahlen miteinander."],
   [222,"Der zweite bezieht die parallelen Querstrecken ein. Jede Seite wird mit ihrer Partnerseite verglichen."],
   [230,"Dürfen wir aus nur einem passenden Verhältnis zurück auf Parallelität schließen? Behalte diese Frage im Kopf. Dafür brauchen wir noch eine Gegenprobe."]
 ]}
],{cover:10});
