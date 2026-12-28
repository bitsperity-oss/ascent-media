import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { readout } from "../../shared/math/view/readout.js";
import { exponential } from "../../shared/math/models/exp.js";
import { landscape } from "../../shared/math/material/valley.js";
import { staff } from "../../shared/math/material/staff.js";
import { frond } from "../../shared/math/material/botany.js";
import { gradient } from "../../shared/math/view/surface.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { plane } from "../../shared/math/models/plane.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { line,group,dot,box,label,arrow } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { notation,pow,tint } from "../../shared/math/view/notation.js";

const sky=landscape(),water=exponential(6,.5,2);
const day=decimalTrack(2,[0,0],[6,0],[9,1],[14,1],[17,2],[23,2],[26,3],[35,3],[43,5]);
const lift=decimalTrack(2,[7,0],[14,2]);
const mark=decimalTrack(2,[0,0],[15,0],[21,1],[26,1],[29,2],[34,2],[37,3],[45,3]);
const advance=decimalTrack(2,[0,2],[7,4],[12,4],[18,8],[23,8],[33,12],[42,12]);
const magnify=decimalTrack(1,[0,1],[8,1],[14,4],[20,4],[25,64],[34,64],[40,1024]);
function ebb({ctx,m}){
  const t=m.at(day);
  const y=v=>343-31*v,h=water.value(t),Y=y(h),time=m.reduced?0:m.t;
  sky(ctx,760,400,"autumn",837);
  box(ctx,0,Y,760,401-Y,gradient(ctx.createLinearGradient(0,Y,67,402),"#8fdbca92","#18637ecc","#103949ed"));
  for(let i=0;i<78;i++){
    const u=i*71%760+4*Math.sin(time+i),v=Y+(400-Y)*(i*21%79)/79;
    line(ctx,[[u-25,v],[u+12,v]],"#edffda43",1.3);
  }
  line(ctx,[[0,Y],[760,Y]],"#fff2ac",4);
  group(ctx,{opacity:m.range(23,28)},()=>{
    line(ctx,[[115,y(2)],[682,y(2)]],"#153931",7,[8,7]);
    line(ctx,[[115,y(2)],[682,y(2)]],"#fff3bd",3,[8,7]);
  });
  staff(ctx,{x:180,y:y(0),height:279,w:70,ticks:Array.from({length:10},(_,i)=>[31*i,i]),notch:62,water:Y});
  box(ctx,369,27,340,122,"#112f2be8",20);
  label(ctx,"Tag "+decimal(t,2),539,56,{color:"#ffeac8",size:26});
  label(ctx,readout(h,4,{unit:"dm"}),539,107,{size:44,color:"#fff6dd",face:"Fraunces"});
  frond(ctx,2,427,267,-1.23,143);frond(ctx,769,395,223,-2.14,41);
}
function legend(ctx,p,expr,y,ink=p.ink,size=34){
  notation(ctx,p,expr,586,y,{width:309,size,ink,height:83});
}
function shifted({ctx,p,m}){
  const g=plane([-1,6],[-1,10],[54,41,354,297]);
  coordinateWindow(ctx,p,g,{dy:2});
  const b=m.at(lift),f=exponential(6,.5,b),x=m.at(mark);
  group(ctx,{opacity:.43*m.range(6,12)},()=>expGraph(ctx,p,g,exponential(6,.5),{ink:p.ink,dash:[5,5],width:3.1}));
  expGraph(ctx,p,g,f,{guide:true});
  for(const n of [0,1,2,3]){
    if(n>x)continue;
    const a=g.point(n,b),z=g.point(n,f.value(n));
    line(ctx,[a,z],p.other,4);
    dot(ctx,...z,6,p.glow,p.ink,2.4);
  }
  legend(ctx,p,["6 ·",pow("0,5","x"),"+",tint(decimal(b,2),p.other)],63);
  label(ctx,"Abstand",586,152,{size:29,color:p.other});
  legend(ctx,p,["6 ·",pow("0,5",decimal(x,2))],216);
  if(Number.isInteger(x))legend(ctx,p,["=",decimal(f.value(x)-b),"dm"],279,p.mark);
  group(ctx,{opacity:m.range(37,43)},()=>legend(ctx,p,["y","=",2],355,p.other));
}
function family({ctx,p,m}){
  const g=plane([-4,5],[-5,9],[65,40,340,297]);
  coordinateWindow(ctx,p,g,{dy:2});
  const f=m.t<17?exponential(2,.5,4):m.t<37?exponential(-2,.5,4):exponential(3,2,-1);
  const x=m.at(track([0,0],[11,3],[16,3],[17,0,"cut"],[32,3],[36,3],[37,1,"cut"],[51,-4]));
  if(m.t>=17&&m.t<37)expGraph(ctx,p,g,exponential(2,.5,4),{ink:p.ink,width:2.6,dash:[7,7]});
  expGraph(ctx,p,g,f,{guide:true,marks:[0]});
  const s=g.point(x,f.value(x)),a=g.point(x,f.b);
  line(ctx,[a,s],p.other,4.7);
  dot(ctx,...s,6.4,p.ink,p.glow,2.4);
  legend(ctx,p,[decimal(f.a),"·",pow(decimal(f.q),"x"),f.b>0?"+ 4":"− 1"],70);
  legend(ctx,p,["y","=",decimal(f.b)],153,p.other);
  label(ctx,"f(0) = "+decimal(f.value(0)),585,229,{color:p.ink,size:30});
  const up=f.up;
  arrow(ctx,[498,up?345:291],[up?674:663,up?291:345],p.mark,4,14);
  label(ctx,up?"steigt":"fällt",581,366,{size:24,color:p.mark});
}
function zoom({ctx,p,m}){
  const x=m.at(advance),scale=m.at(magnify);
  const d=water.value(x)-water.b;
  const Y=297-d*110*scale;
  line(ctx,[[47,297],[714,297]],p.other,3.8,[9,8]);
  line(ctx,[[221,297],[221,Y]],p.mark,4.4);
  dot(ctx,221,Y,7,p.glow,p.ink,2.4);
  label(ctx,"y = 2",642,328,{size:31,color:p.other});
  label(ctx,"× "+decimal(scale,1),173,353,{size:27,color:p.ink});
  label(ctx,"x = "+decimal(x,2),549,81,{size:32,color:p.ink});
  label(ctx,"Abstand",550,157,{color:p.mark,size:26});
  label(ctx,readout(d,5,{unit:"dm"}),550,211,{size:36,color:p.ink});
}
function summary({ctx,p,m}){
  legendAt(61,["f(x)","=",tint("a",p.mark),"·",pow("q","x"),"+",tint("b",p.other)],0);
  legendAt(153,["f(x) − b","=","a","·",pow("q","x")],6);
  legendAt(245,["|f(x) − b|","=","|a|","·",pow("q","x")],13);
  legendAt(342,["q > 0","     q ≠ 1","     a ≠ 0"],18);
  function legendAt(y,row,t){
    group(ctx,{opacity:m.range(t,t+3)},()=>notation(ctx,p,row,380,y,{size:46,width:697}));
  }
}
sequence([
 {paper:"dusk",paint:ebb,lines:[
  [0,"Am Stausee zeigt die Messlatte acht Dezimeter. Wir beobachten einen gedachten Pegel, der sich einem Grundstand nähert."],
  [8,"Nach einem Tag sind es fünf. Am zweiten Tag wird es wieder weniger. Achte auf die Kerbe bei zwei."],
  [17,"Dreieinhalb. Von acht über fünf zu dreieinhalb. Die Messwerte selbst halbieren sich offenbar nicht."],
  [25,"Ziehe jedes Mal zwei ab. Die Abstände zur Kerbe lauten sechs, drei und eins Komma fünf."],
  [34,"Vom dritten Tag an sind wir schon näher als einen Dezimeter an der Linie. Jeden Tag halbiert sich der verbleibende Abstand."]
 ]},
 {paper:"linen",paint:shifted,lines:[
  [44,"Zeichne zuerst den Abstand als Funktion der Zeit. Bei null Tagen beginnt er mit sechs und wird pro Tag halb so groß."],
  [53,"Jetzt heben wir jeden Punkt um zwei an. Die gestrichelte Hilfskurve bleibt an der alten Stelle."],
  [62,"Das Plus zwei verändert den Pegel an Tag null auf acht. Die Abstände bleiben bei der Verschiebung erhalten."],
  [72,"An Tag zwei messen wir einen Abstand von anderthalb. Zum Pegel gehört noch der Grundstand dazu.","2 + 6 · 0,5² = 3,5"],
  [81,"Die Gerade y = 2 heißt waagerechte Asymptote. Der Abstand zu ihr kann nach rechts beliebig klein werden."]
 ]},
 {paper:"tide",paint:family,lines:[
  [90,"Wir vergleichen ganze Funktionen auch für negative x. Der Faktor vor der Potenz ist der vorzeichenbehaftete Abstand bei x = 0."],
  [99,"Zwei Einheiten über der Vier ergeben den Startwert sechs. Bei jedem Schritt nach rechts halbiert sich der Abstand zur Vier."],
  [107,"Ein Minus vor der Zwei spiegelt die Kurve an der Geraden y = 4. Bei null landen wir dadurch unter der Geraden."],
  [116,"Auch hier halbiert sich der Abstand. Doch von unten nähert sich die Kurve der Vier, indem sie steigt."],
  [127,"Jetzt ist die Basis zwei. Der Abstand zu y = −1 verdoppelt sich nach rechts. Folge dem Punkt nach links."],
  [136,"Jeder Schritt nach links halbiert den Abstand. Bei einer Basis größer als eins liegt die Annäherung links."]
 ]},
 {paper:"meadow",paint:zoom,lines:[
  [144,"Zurück zum Pegel. Wir vergrößern nur die senkrechte Strecke zur Linie. Bei vier Tagen beträgt sie noch 0,375 Dezimeter."],
  [154,"Mit freiem Auge verschwindet die Lücke bald. Die Vergrößerung steht unter der Zeichnung."],
  [164,"Nach acht Tagen ist der Abstand nur noch 6/256 Dezimeter. Vier weitere Halbierungen lassen noch weniger übrig."],
  [174,"Auch wenn zwei Linien auf demselben Bildpunkt landen, ist der Abstand bei jeder endlichen Zeit positiv."],
  [181,"Eine größere Vergrößerung zeigt die Lücke erneut. Der Beweis dafür steckt in der Potenz selbst."]
 ]},
 {paper:"linen",paint:summary,lines:[
  [188,"Allgemein steht b für die Höhe der Asymptote. Der Startwert bei x = 0 ist a + b."],
  [195,"Subtrahiere b. Der Rest kann nur dann null werden, wenn a oder die Potenz null wird."],
  [202,"Für eine positive Basis ist jede reelle Potenz positiv. Mit a ungleich null bleibt ein echter Abstand."],
  [209,"Die Basis eins und der Faktor null würden konstante Funktionen ergeben. Hier haben wir beide ausgeschlossen."]
 ]}
],{cover:66});
