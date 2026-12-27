import { sequence } from "../../shared/math/stage/sequence.js";
import { circleBounds } from "../../shared/math/models/circle-bounds.js";
import { ringPaths } from "../../shared/math/view/circle-bounds.js";
import { halfSide,boundDisplay } from "../../shared/math/view/circle-measure.js";
import { notation,frac,pow,tint } from "../../shared/math/view/notation.js";
import { label,group,line,polygon,dot,trace } from "../../shared/math/view/draw.js";
import { arc } from "../../shared/math/view/geometry.js";
import { polar } from "../../shared/math/models/geometry.js";

function scale({ctx,p,m,index}){
  const r=73+59*m.range(2,8);
  const c=[189,196];
  arc(ctx,c,r,0,Math.PI*2,p.other,4.2);
  line(ctx,[[c[0]-r,c[1]],[c[0]+r,c[1]]],p.mark,4);
  dot(ctx,...c,5,p.ink);
  label(ctx,"2r",c[0],c[1]+28,{size:31,color:p.mark});
  label(ctx,"U",c[0],c[1]-r-27,{size:31,color:p.other});
  notation(ctx,p,[frac(tint("U",p.other),tint("2r",p.mark)),"=","π"],536,126,{size:56});
  group(ctx,{opacity:m.range(8,10)},()=>notation(ctx,p,["U","=","2πr"],536,260,{size:51}));
}
function cut({ctx,p,m}){
  const c=[209,212],r=146;
  const half=Math.PI/6;
  const {inner,outer}=ringPaths(ctx,p,c,r,6,{start:-half,inner:0,outer:0,circle:1});
  const loop=a=>[...a,a[0]];
  line(ctx,loop(outer),p.other,4);
  line(ctx,trace(loop(inner),m.range(0,4)),p.mark,4);
  // One old outer corner vanishes on introducing a new supporting line.
  const newer=circleBounds(12,r).points(c,r,-half).outer;
  const [a,b]=[newer[0],newer[1]],z=outer[0];
  const size=2.7;
  const moved=q=>[672+(q[0]-z[0])*size,202+(q[1]-z[1])*size];
  group(ctx,{opacity:m.range(6,8)},()=>{
    for(const s of [-1,1])line(ctx,[s<0?a:b,[450,202+136*s]],p.ink,1.8,[7,6]);
    line(ctx,[moved(a),moved(z),moved(b)],p.other,5.5);
    line(ctx,trace([moved(a),moved(b)],m.range(9,12)),p.mark,5);
    line(ctx,trace([a,b],m.range(9,12)),p.mark,5.5);
    for(const v of [a,z,b])dot(ctx,...moved(v),6,p.ink);
    label(ctx,"Ecke abschneiden",572,46,{size:28,color:p.ink});
    label(ctx,"kürzer",531,200,{size:30,color:p.mark});
    label(ctx,"Umweg",664,356,{size:27,color:p.other});
  });
}
function six({ctx,p,m}){
  const c=[207,201],r=165;
  const {inner}=ringPaths(ctx,p,c,r,6,{outer:0,start:-Math.PI/6});
  for(const [i,pt] of inner.entries())line(ctx,trace([c,pt],m.stagger(i,.32,0,1.2)),p.other,2.4);
  group(ctx,{opacity:m.range(3,5)},()=>{
    polygon(ctx,[c,inner[0],inner[1]],p.mark+"36",p.mark,3);
    line(ctx,[c,[inner[0][0],c[1]]],p.ink,2.8,[6,6]);
    label(ctx,"60°",525,95,{size:51,color:p.other});
    notation(ctx,p,["α","=",frac("180°","n")],554,216,{size:49});
    label(ctx,"hier 30°",554,322,{color:p.mark,size:31});
  });
}
function half({ctx,p,m,data}){
  const outer=!!data;
  const t=m.after(outer?15:0);
  halfSide(ctx,p,{outer,angle:t.range(.1,2),answer:t.range(5,7)});
}
function example({ctx,p,beat,data}){
  const n=data;
  const c=[202,203],r=147;
  ringPaths(ctx,p,c,r,n,{pins:n<=12,start:-Math.PI/n,width:n>24?1.6:3.1,fill:p.glow+"5a"});
  group(ctx,{opacity:beat.range(0,.7)},()=>boundDisplay(ctx,p,n,{x:562,digits:5}));
  label(ctx,"r = 1",202,203,{size:34,color:p.ink});
}
function ratio({ctx,p,m,index}){
  const n=[6,12,24,48][index];
  const c=[66,211];
  const {inside,outside,half}=circleBounds(n,283);
  const T=polar(c,outside.radius,-half),A=polar(c,283,-half);
  const B=[c[0]+inside.height,c[1]],H=[c[0]+283,c[1]];
  polygon(ctx,[c,T,H],p.other+"29",p.other,4);
  polygon(ctx,[c,A,B],p.mark+"33",p.mark,3.8);
  dot(ctx,...c,6,p.ink);
  line(ctx,[[B[0],232],[B[0],264]],p.mark,2.6);
  line(ctx,[[c[0],252],[B[0],252]],p.mark,4);
  line(ctx,[[c[0],306],[H[0],306]],p.other,4);
  label(ctx,"h",195,235,{size:27,color:p.mark});
  label(ctx,"r",200,289,{size:27,color:p.other});
  label(ctx,n+" Seiten",173,45,{size:31,color:p.ink});
  notation(ctx,p,[frac(tint("Uᵢ",p.mark),tint("Uₐ",p.other)),"=",frac("h","r"),"=","cos α"],550,109,{size:40,width:334});
  group(ctx,{opacity:m.range(6,8)},()=>notation(ctx,p,["α → 0°",",","h → r"],554,221,{size:32,width:335}));
  group(ctx,{opacity:m.range(13,15)},()=>notation(ctx,p,["Uₐ − Uᵢ","→",0],550,315,{size:38,width:344}));
}
function area({ctx,p,index,beat}){
  const n=[6,6,6,12,24,48][index];
  const c=[196,201],r=142,half=Math.PI/n;
  const {inner,outer}=circleBounds(n).points(c,r,-half);
  const out=index===2;
  const vs=out?outer:inner,color=out?p.other:p.mark;
  for(let i=0;i<n;i++){
    const t=index===0?beat.stagger(i,.6,0,1.4):1;
    group(ctx,{opacity:t},()=>polygon(ctx,[c,vs[i],vs[(i+1)%n]],color+(i%2?"32":"1b"),color,2));
  }
  arc(ctx,c,r,0,2*Math.PI,p.ink,2);
  const mid=vs[0].map((x,i)=>(x+vs[1][i])/2);
  line(ctx,[c,mid],p.ink,3,[4,5]);
  if(n===6)label(ctx,out?"r":"h",(c[0]+mid[0])/2,(c[1]+mid[1])/2+22,{size:28,color:p.ink});
  if(index<3){
    label(ctx,out?"Äußeres Vieleck":"Inneres Vieleck",559,69,{size:31,color});
    notation(ctx,p,["A", "=",frac(1,2),"·",out?"Uₐ":"Uᵢ","·",out?"r":"h"],556,197,{size:43,width:324});
    label(ctx,"Grundseiten zusammen",558,300,{size:24,color:p.ink});
    label(ctx,out?"n · t = Uₐ":"n · s = Uᵢ",558,347,{size:30,color});
  }else{
    notation(ctx,p,[frac(1,2),"·","U","·","r"],548,84,{size:42});
    notation(ctx,p,["=",frac(1,2),"·","2πr","·","r"],548,200,{size:41,width:348});
    if(index>=4)notation(ctx,p,["A","=","π",pow("r",2)],550,318,{size:54,ink:p.mark});
  }
}
sequence([
 {paint:scale,paper:"meadow",lines:[
  [0,"Vergrößere einen Kreis. Sein Durchmesser und sein Umfang wachsen im selben Verhältnis. Alle Kreise sind ähnlich."],
  [8,"Das gemeinsame Verhältnis Umfang zu Durchmesser nennen wir π. Wie finden wir seinen Wert ohne ein biegsames Maßband?","U = 2πr"]]},
 {paint:cut,paper:"linen",lines:[
  [17,"Wir messen eine Kurve durch immer feinere Sehnenzüge. Die Länge ist die kleinste obere Schranke aller eingeschriebenen Polygonlängen."],
  [26,"Ein konvexes Vieleck außen lässt sich an den Seiten eines inneren Vielecks zuschneiden. Jeder Schnitt ersetzt einen Umweg durch eine gerade Strecke."],
  [35,"Deshalb ist jeder eingeschriebene Umfang höchstens so groß wie der äußere. Die Kreislänge liegt zwischen den beiden Zäunen.","U innen ≤ U Kreis ≤ U außen"]]},
 {paint:six,paper:"tide",lines:[
  [44,"Vom Mittelpunkt aus zerlegen wir das innere Vieleck in n gleiche Dreiecke. Jede Spitze hat einen Winkel von 360° geteilt durch n."],
  [52,"Die Höhe halbiert die Spitze und die Grundseite. Den halben Winkel nennen wir α.","α = 180°/n"]]},
 {paint:half,paper:"linen",lines:[
  [60,"Innen ist der Radius die Hypotenuse. Die halbe Zaunseite s/2 liegt dem Winkel α gegenüber."],
  [67,"Also ist sin α gleich (s/2) geteilt durch r. Der Umfang besteht aus n solchen ganzen Seiten.","U innen = 2nr · sin α"],
  [75,"Außen reicht der Radius zum Berührpunkt. Er steht senkrecht auf der Tangente und ist jetzt die Ankathete.",null,true],
  [82,"Der Tangens vergleicht die halbe Außenseite t/2 mit dem Radius.", "U außen = 2nr · tan α",true]]},
 {paint:example,paper:"meadow",lines:[
  [90,"Am Einheitskreis ist der Durchmesser zwei. Sechs innere Seiten von Länge eins ergeben sechs. Der äußere Umfang liegt noch weit darüber.","r = 1",6],
  [98,"Bei zwölf Seiten beträgt der Unterschied nur noch etwa 0,22. Die Zahlen sind gerundete Umfangswerte.",null,12],
  [106,"Bei 24 Seiten sehen wir schon die gemeinsame Sechs vor dem Komma. Für π müssen wir beide Umfänge durch zwei teilen.","U innen / 2 ≤ π ≤ U außen / 2",24],
  [114,"Die Lücke schrumpft auch bei 48 Seiten weiter. Eine Tabelle allein beweist aber noch keinen gemeinsamen Grenzwert.",null,48]]},
 {paint:ratio,paper:"clay",lines:[
  [122,"Lege die halben Dreiecke übereinander. Sie sind ähnlich. Die Umfänge verhalten sich wie die Höhen h und r.","U innen / U außen = h/r"],
  [131,"Mit jeder Verdopplung halbiert sich α. Die Höhe h = r · cos α nähert sich r, denn cos α nähert sich eins."],
  [140,"Der äußere Umfang wächst beim Abschneiden nie. Die Lücke ist höchstens der erste äußere Umfang mal die schrumpfende relative Lücke.","U außen − U innen = U außen · (1 − cos α)"],
  [150,"So rücken beide Umfänge beliebig nahe an denselben Wert. Genau dazwischen liegt der Kreisumfang.","U = 2πr"]]},
 {paint:area,paper:"linen",lines:[
  [158,"Und die Fläche? Jedes innere Dreieck hat dieselbe Höhe h. Addiere die Grundseiten. Zusammen ergeben sie den inneren Umfang."],
  [166,"Damit kennen wir die gesamte innere Fläche. Sie liegt unter der Kreisfläche.","A innen = ½ · U innen · h"],
  [174,"Das äußere Vieleck umschließt den Kreis. Seine Dreiecke haben schon jetzt die Höhe r.","A außen = ½ · U außen · r"],
  [182,"Beide Flächen nähern sich dem halben Kreisumfang mal Radius. Die Kreisfläche kann nicht ausweichen.","A = ½ · U · r"],
  [191,"Setze den Umfang ein. Die zwei kürzt sich mit der Hälfte, und der Radius kommt zweimal vor.","A = πr²"],
  [201,"Doppelter Radius bedeutet doppelten Umfang und vierfache Fläche. In beiden Formeln steht dasselbe π, weil die Dreiecke den Rand mit dem Inneren verbinden."]]}
],{cover:100});
