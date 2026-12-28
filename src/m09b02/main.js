import { fractionArea } from "../../shared/math/view/formula-areas.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { landscape } from "../../shared/math/material/valley.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { ramp,slopeTriangle } from "../../shared/math/view/trig.js";
import { label,box,line,polygon,group,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { book } from "../../shared/math/view/book.js";
const sky=landscape(),fir=spruce(41);
const text=(ctx,p,s,x,y,size=31,color=p.ink)=>label(ctx,s,x,y,{size,color,face:"Fraunces"});
function slope({ctx,p,m}){
  sky(ctx,760,400,"lake",151);
  const x=117,y=335;
  const {A,B}=ramp(x,y,4,3,95);
  for(const [d,h] of [[-60,110],[62,84],[129,65],[276,69],[349,57],[465,78],[550,62]]){
    fir(ctx,x+d,d<0?355:d>380?100:y-.75*d+10,h);
  }
  polygon(ctx,[[0,361],A,B,[760,98],[760,400],[0,400]],"#194739");
  line(ctx,[A,B],"#f1cb85",8);
  const k=m.at(track([0,.5],[6,.5],[15,1],[22,1],[31,.67]));
  const v=ramp(x,y,4*k,3*k,95);
  slopeTriangle(ctx,p,v,{colors:{side:"#ffcb6e",height:"#99ecdd",base:"#fff9df"},fill:"#1d6e6777",angleColor:"#fffad5"});
  dot(ctx,...v.B,9,"#f8c562","#fff3c9",3);
  group(ctx,{opacity:m.range(15,21)},()=>{
    for(const scale of [.5,.75]){
      const {B,C}=ramp(x,y,4,3,95*scale);
      line(ctx,[B,C],"#98dfd4",2.5,[6,6]);
    }
  });
}
function sides({ctx,p,m}){
  const key=m.t<8?"side":m.t<16?"height":"base";
  slopeTriangle(ctx,p,ramp(103,316,4,3,79),{side:"5",height:"3",base:"4",selected:key,vertices:true});
  for(const [i,t] of ["Hypotenuse","Gegenkathete","Ankathete"].entries()){
    group(ctx,{opacity:m.stagger(i,8,0,2)},()=>{
      const ink=[p.ink,p.mark,p.other][i],y=92+100*i;
      line(ctx,[[482,y-25],[720,y-25]],ink,4);
      text(ctx,p,t,603,y+5,28,ink);
    });
  }
}
function scales({ctx,p,m}){
  const k=m.at(track([0,1],[5,1],[15,2],[22,2],[29,1.5]));
  const v=ramp(63,321,4*k,3*k,41);
  const n=x=>decimal(x*k,1);
  slopeTriangle(ctx,p,v,{side:n(5),height:n(3),base:n(4),radius:35,heightOffset:12});
  const rows=[["Höhe","Weg","Bruch"],["3","5","3/5"],["6","10","6/10"],["4,5","7,5","4,5/7,5"]];
  book(ctx,p,rows,{x:445,y:65,width:292,h:57,size:23,weights:[1,1,1.32],show:i=>i<=1?1:m.stagger(i-2,14,12,2)});
  group(ctx,{opacity:m.range(15,19)},()=>text(ctx,p,"3/5 = 0,6",588,344,33));
}
function fraction(ctx,p,x,y,a,b,s=25){
  fractionArea(ctx,a,b,x,y-24,y+26,224,s);
  text(ctx,p,a,x,y-24,s);line(ctx,[[x-112,y],[x+112,y]],p.ink,2.4);text(ctx,p,b,x,y+26,s);
}
function ratios({ctx,p,m,index}){
  const n=Math.min(2,Math.floor(index/2));
  const names=["sin","cos","tan"],num=["Gegenkathete","Ankathete","Gegenkathete"],den=["Hypotenuse","Hypotenuse","Ankathete"];
  const values=["3 / 5 = 0,6","4 / 5 = 0,8","3 / 4 = 0,75"];
  const selected=index%2?["side","side","base"][n]:["height","base","height"][n];
  slopeTriangle(ctx,p,ramp(64,306,4,3,74),{height:"3",base:"4",side:"5",selected,heightOffset:18});
  text(ctx,p,names[n]+" α",569,76,45);
  fraction(ctx,p,569,187,num[n],den[n],28);
  group(ctx,{opacity:m.stagger(n,16,7,2)},()=>text(ctx,p,values[n],569,309,35));
}
function choose({ctx,p,m}){
  const k=m.at(track([0,1],[6,1],[16,2]));
  const b=m.range(22,25);
  slopeTriangle(ctx,p,ramp(57,304,4,3,38*k),{
    side:decimal(5*k,1)+" m",base:b===1?decimal(4*k,1)+" m":"?",height:m.t>=15?decimal(3*k,1)+" m":"?",heightOffset:12,radius:36});
  for(const [i,t] of ["sin α = 3/5","cos α = 4/5","tan α = 3/4"].entries()){
    text(ctx,p,t,576,77+75*i,32);
  }
  group(ctx,{opacity:m.range(13,16)-m.range(34,35)},()=>{
    box(ctx,457,284,239,60,p.glow,11);
    text(ctx,p,m.t<18?"10 · 3/5 = 6":m.t<26?"10 · 4/5 = 8":"8 · 3/4 = 6",576,315,30);
  });
}
sequence([
 {paper:"night",paint:slope,lines:[
   [0,"Am Hang markiert ein heller Faden unseren geraden Weg. Fällt man vom Ziel ein Lot auf die Waagerechte, entsteht ein rechtwinkliges Dreieck."],
   [9,"Das Ziel wandert weiter nach oben. Der Fußpunkt des Weges bleibt derselbe. Was geschieht mit der Neigung?"],
   [17,"Alle Dreiecke haben einen rechten Winkel und denselben Winkel α am Start. Nach dem Winkelkriterium sind sie ähnlich."],
   [25,"Jede Länge ändert sich mit demselben Faktor. Teilen wir zwei Seitenlängen durcheinander, kürzt er sich heraus."]
 ]},
 {paper:"linen",paint:sides,lines:[
   [33,"Die Hypotenuse ist die Seite gegenüber dem rechten Winkel. Sie misst hier fünf Meter. Der schräge Weg ist die längste Seite."],
   [41,"Wir schauen vom Winkel α aus. Ihm gegenüber liegt die drei Meter hohe Kathete. Sie heißt Gegenkathete zu α."],
   [49,"Die andere Kathete beginnt bei α. Sie verläuft hier vier Meter waagerecht. Das ist die Ankathete zu α."],
   [57,"Auch die Hypotenuse berührt den Winkel. Bestimme sie zuerst. Dann kannst du die beiden übrigen Seiten sicher benennen."]
 ]},
 {paper:"tide",paint:scales,lines:[
   [65,"Vergleiche die gewonnene Höhe mit dem Weg. Von je fünf Metern Weg entfallen drei Meter auf den Höhengewinn.","3 m / 5 m = 3/5"],
   [74,"Gehen wir doppelt so weit, gewinnen wir sechs Meter auf zehn Metern Weg. Der gekürzte Bruch bleibt derselbe.","6/10 = 3/5"],
   [82,"Der Quotient hat keine Einheit. Verwendest du für beide Strecken Zentimeter, erhältst du wieder denselben Wert.","600/1000 = 0,6"],
   [90,"Auch Faktor 1,5 ändert daran nichts. Der Wert gilt für jedes rechtwinklige Dreieck mit diesem spitzen Winkel."],
   [98,"Deshalb können wir diese Zahl dem Winkel zuordnen. Das funktioniert bei jedem spitzen Winkel."]
 ]},
 {paper:"linen",paint:ratios,lines:[
   [105,"Der erste Quotient heißt Sinus. Oben im Bruch steht die Gegenkathete zum Winkel α. Unten steht die Hypotenuse."],
   [113,"Der Sinus verrät, wie viel Höhe du pro Meter Weg gewinnst. Auf dieser Strecke sind es sechzig Zentimeter.","sin α = 3/5"],
   [121,"Beim Kosinus vergleichen wir die Ankathete mit derselben Hypotenuse. Er beschreibt die waagerechte Reichweite pro Meter Weg."],
   [129,"Pro Meter am Hang kommst du waagerecht achtzig Zentimeter voran. Die beiden Richtungen stehen senkrecht aufeinander.","cos α = 4/5"],
   [137,"Der Tangens vergleicht die Gegenkathete direkt mit der Ankathete. Im Nenner steht jetzt die waagerechte Strecke."],
   [145,"Drei Meter Höhengewinn je vier Meter waagerechter Strecke entsprechen einer Steigung von fünfundsiebzig Prozent.","tan α = 3/4 = 75 %"]
 ]},
 {paper:"meadow",paint:choose,lines:[
   [153,"Welcher Bruch hilft uns, wenn wir die Weglänge kennen und die Höhe suchen? Suche die beiden Größen im selben Bruch."],
   [161,"Wir gehen zehn Meter am Hang entlang. Multipliziere die Weglänge mit dem Sinus. Sechs Meter Höhe sind gewonnen.","Höhe = Weg · sin α"],
   [170,"Für die waagerechte Strecke nehmen wir den Kosinus. Wir haben acht Meter in dieser Richtung zurückgelegt.","Waagerechte = Weg · cos α"],
   [179,"Hätten wir nur die acht waagerechten Meter und denselben Winkel, kämen wir mit dem Tangens wieder auf sechs Meter Höhe.","Höhe = 8 m · 3/4 = 6 m"],
   [188,"Und wenn du den anderen spitzen Winkel betrachtest? Zeige zuerst auf die Hypotenuse. Wie wechseln die Rollen der Katheten?"]
 ]}
],{cover:56});
