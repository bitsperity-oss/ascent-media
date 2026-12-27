import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { plane,interpolate } from "../../shared/math/models/plane.js";
import { weightedPoint } from "../../shared/math/models/barycentric.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { birchTriangle,tack,thread } from "../../shared/math/scenes/birch-triangle.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { group,dot,line,label,arrow,box,polygon } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,frac,tint } from "../../shared/math/view/notation.js";
import { decimal } from "../../shared/math/view/plot.js";

const table=forestTable(),wood=birchTriangle(771),v=[[0,0],[6,0],[0,3]],end=v.map(q=>q.map(x=>x+3));
const g=plane([-.6,9.7],[-.65,6.65],[7,26,477,330],true);
const real=["1/3","1/3","1/3"],fake=[0,"1/3","1/3"];
const position=(q,w)=>g.point(...weightedPoint(q,w).point.map(x=>x.number()));
const journey=(w,t)=>interpolate(position(v,w),position(end,w),t);
function intro({ctx,p,m}){
  table(ctx);
  const x=m.range(14,20),points=[[112,342],[666,253],[67.5,65]].map(([u,v])=>[u+61*x,v-26*x]);
  wood(ctx,p,points,{fade:0,thickness:11});
  const mid=points.map((_,i)=>interpolate(points[(i+1)%3],points[(i+2)%3],.5));
  for(const [i,q] of points.entries()){
    thread(ctx,q,mid[i],i===2?"#993720":"#114650",{progress:m.stagger(i,2.2,.5,2.1)});
    tack(ctx,...q,{r:11});tack(ctx,...mid[i],{r:7});
  }
  const s=interpolate(points[0],mid[0],2/3);
  group(ctx,{opacity:m.range(7,8)},()=>{
    dot(ctx,...s,17,"#fbf2da","#522713",2);
    tack(ctx,...s,{r:12});
  });
  group(ctx,{opacity:m.range(8,9)},()=>{
    box(ctx,404,35,304,68,"#172e29ed",18);
    label(ctx,"Bleibt der Stift sitzen?",556,69,{size:24,color:"#fff5d8",face:"Fraunces"});
  });
}
function zero({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["a = (0 | 0)    b = (6 | 0)    c = (0 | 3)"]],
    [6,["s =",frac("a + b + c",3),"= (2 | 1)"]],
    [14,["q =",frac("b + c",3),"= (2 | 1)"]],
    [22,["a = 0    ⇒    s = q"]]],{size:37});
}
function slide({ctx,p,m}){
  const t=m.range(7,16),points=v.map(([x,y])=>g.point(x+3*t,y+3*t));
  const A=journey(real,0),s=journey(real,t),q=journey(fake,t);
  coordinateWindow(ctx,p,g,{size:20});
  group(ctx,{opacity:t*.56},()=>polygon(ctx,v.map(q=>g.point(...q)),p.grid,p.ink,2.4));
  wood(ctx,p,points,{fade:.25});
  line(ctx,[A,s],p.ink,2,[7,6]);
  for(const [i,u] of points.entries())tack(ctx,...u,{r:6,name:"ABC"[i],offset:[[-14,21],[14,20],[-20,0]][i],color:p.ink});
  dot(ctx,...s,9,p.mark,p.paper,2.5);
  const square=[[-11,-11],[11,-11],[11,11],[-11,11],[-11,-11]].map(([x,y])=>[x+q[0],y+q[1]]);
  line(ctx,square,p.paper,6);line(ctx,square,p.other,3.8);
  label(ctx,"t = (3 | 3)",588,54,{size:27,color:p.ink,face:"Fraunces"});
  dot(ctx,513,132,9,p.mark);
  label(ctx,"s",546,132,{size:28,color:p.mark});
  line(ctx,[[503,213],[523,213],[523,233],[503,233],[503,213]],p.other,3.8);
  label(ctx,"q",546,223,{size:28,color:p.other});
  const pair=u=>"( "+u.map(x=>decimal(x,1)).join(" | ")+" )";
  const values=t===1?[pair([5,4]),pair([4,3])]:t===0?[pair([2,1]),pair([2,1])]:["…","…"];
  values.forEach((v,i)=>label(ctx,v,642,132+91*i,{size:30,color:i?p.other:p.mark,face:"Fraunces"}));
  group(ctx,{opacity:m.range(22,24)},()=>{
    notation(ctx,p,["s′ = s + t"],598,299,{size:29,ink:p.mark});
    notation(ctx,p,["q′ = q +",frac(2,3),"t"],598,354,{size:27,ink:p.other});
  });
}
function general({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["x = αa + βb + γc"]],
    [7,["x′ = α(a + t) + β(b + t) + γ(c + t)"]],
    [16,["x′ = x +",tint("(α + β + γ)",p.other),"t"]],
    [26,["x′ = x + t    für alle t    ⇔    α + β + γ = 1"]]],{size:37});
}
function origin({ctx,p,m}){
  const t=m.range(6,13),O=[113+207*t,302-51*t],V=[[246,97],[594,139],[485,271]];
  const X=[(246+594+485)/3,(97+139+271)/3];
  polygon(ctx,V,p.other+"16",p.other,2.4);
  for(const [i,q] of V.entries()){
    arrow(ctx,O,q,p.other,2.7,14);
    dot(ctx,...q,5,p.other);
    label(ctx,"ABC"[i],q[0]+(i===0?-16:23),q[1]-12,{color:p.ink,size:26});
  }
  arrow(ctx,O,X,p.mark,5,19);
  dot(ctx,...X,7.5,p.mark,p.paper,2);
  label(ctx,"X",X[0],X[1]-25,{color:p.mark,size:26});
  dot(ctx,...O,7,p.ink);
  label(ctx,t===0?"O":"O′",O[0]-24,O[1]+4,{size:24,color:p.ink});
  if(t>0)arrow(ctx,[113,302],O,p.ink,2.5,12,[7,6]);
  group(ctx,{opacity:m.range(12,14)},()=>{
    label(ctx,"t",199,307,{size:26,color:p.ink});
    notation(ctx,p,["x′ = x − t"],380,358,{size:36,ink:p.mark});
  });
  label(ctx,"Die Zeichnung bleibt liegen",380,34,{color:p.ink,size:25,weight:600});
}
const walk=track([0,0],[6,.5],[12,.5],[19,1],[24,1],[30,1.25]);
function extent({ctx,p,m}){
  const a=[114,222],b=[538,222],u=m.at(walk),v=interpolate(a,b,u);
  notation(ctx,p,["x = (1 − λ)a + λb = a + λ(b − a)"],380,56,{size:37,width:682});
  line(ctx,[a,b],p.ink,5);line(ctx,[b,[707,222]],p.other,3.8,[7,8]);
  for(const [i,q] of [a,b].entries()){
    dot(ctx,...q,8,p.paper,p.ink,3.6);label(ctx,"AB"[i],q[0],266,{size:28,color:p.ink});
  }
  dot(ctx,...v,10,p.mark,p.paper,2);
  label(ctx,"X",v[0],181,{size:28,color:p.mark});
  const approximate=Math.abs(Math.round(u*100)/100-u)>1e-8;
  const sign=approximate?" ≈ ":" = ";
  for(const [i,n] of [1-u,u].entries())
    label(ctx,["1 − λ","λ"][i]+sign+decimal(n,2),207+337*i,344,{size:30,color:n<0?p.mark:p.ink});
}
function beyond({ctx,p,m}){
  const points=[[122,310],[644,310],[122,49]],X=[644,49];
  wood(ctx,p,points,{fade:.27});
  for(const [i,q] of points.entries())tack(ctx,...q,{r:8,name:"ABC"[i],offset:[[-20,18],[19,18],[-23,-12]][i],color:p.ink});
  const [a,b,c]=points;
  const u=m.range(5,11);
  arrow(ctx,a,b,p.mark,4,19);
  arrow(ctx,c,interpolate(c,X,u),p.mark,4,19);
  group(ctx,{opacity:m.range(10,12)},()=>{
    line(ctx,[b,X],p.other,3,[9,8]);dot(ctx,...X,8,p.mark,p.paper,2);
    label(ctx,"X",673,46,{size:27,color:p.mark});
  });
  notation(ctx,p,["x = c + (b − a) = −a + b + c"],380,369,{size:31});
  group(ctx,{opacity:m.range(14,16)},()=>label(ctx,"−1 + 1 + 1 = 1",538,125,{size:26,color:p.other}));
}
function close({ctx,p,m}){
  const V=[[79,318],[460,273],[180,51]],d=interpolate(V[1],V[2],.5);
  wood(ctx,p,V,{fade:.23});
  const s=interpolate(V[0],d,2/3),x=m.range(10,16),P=interpolate(s,d,x);
  thread(ctx,V[0],d,p.other);
  for(const [i,q] of V.entries())tack(ctx,...q,{r:7,name:"ABC"[i],offset:[[-21,16],[19,18],[-21,-9]][i],color:p.ink});
  dot(ctx,...P,10,p.mark,p.paper,2.5);
  const u=(1-x)/3;
  const w=x===1?["0",frac(1,2),frac(1,2)]:x===0?real.map(()=>frac(1,3)):[u,(1-u)/2,(1-u)/2].map(n=>"≈ "+decimal(n,2));
  for(const [i,q] of w.entries())notation(ctx,p,["αβγ"[i],...(x===1||x===0?["="]:[]),q],596,76+i*100,{size:35,ink:i===0?p.mark:p.other});
  label(ctx,x===1?"Auf der Kante BC":"Im Inneren",369,369,{size:27,color:p.ink});
}
sequence([
  {paint:intro,paper:"night",lines:[
    [0,"Drei Fäden laufen von den Ecken zur jeweils gegenüberliegenden Seitenmitte. Stell dir vor, du drückst am Schnittpunkt einen kleinen Messingstift in die Rinde."],
    [8,"Die Lage des Stifts gehört zum Dreieck. Eine gute Formel für diesen Punkt muss etwas ganz Einfaches können."],
    [15,"Wenn wir das Dreieck verschieben, muss der Punkt genau mitwandern. Welche Rolle spielen dabei die Koordinaten?"]
  ]},
  {paint:zero,paper:"linen",lines:[
    [24,"Die kleinen Buchstaben stehen für die Ortsvektoren der Ecken. Sie führen vom Ursprung zu den Punkten. A liegt zunächst im Ursprung."],
    [31,"Die drei Vektoren addieren und durch drei teilen liefert den bekannten Schnittpunkt. Jeder trägt mit Gewicht ein Drittel bei."],
    [39,"Was wäre, wenn wir den ersten Vektor einfach weglassen? Auch b plus c geteilt durch drei ergibt zwei und eins."],
    [47,"Im ersten Bild stimmen die Ergebnisse überein. Das liegt allein daran, dass a gerade der Nullvektor ist."]
  ]},
  {paint:slide,paper:"meadow",lines:[
    [55,"Der Kreis zeigt alle drei Beiträge. Das Quadrat lässt den Beitrag von A aus. Noch liegen beide Markierungen übereinander."],
    [62,"Verschiebe die Rinde drei Einheiten nach rechts und drei nach oben. Der Kreis bleibt am selben Ort der Rinde. Das Quadrat fällt zurück."],
    [71,"Der Stift sitzt jetzt bei fünf und vier. Das Quadrat liegt bei vier und drei. In jeder Richtung fehlt ihm eine Einheit."],
    [79,"Jeder der drei Ortsvektoren hat dieselbe Verschiebung t erhalten. Die zweite Formel nimmt von t nur zweimal ein Drittel mit."]
  ]},
  {paint:general,paper:"tide",lines:[
    [89,"Ersetze die Drittel durch drei beliebige reelle Zahlen, die Gewichte Alpha, Beta und Gamma. Wir halten sie während des Verschiebens fest."],
    [97,"Jeder Ortsvektor erhält dasselbe t. Multipliziere in allen drei Klammern aus."],
    [105,"Die alten Beiträge ergeben zusammen x. Was von der Verschiebung mitkommt, ist die Summe der drei Gewichte mal t."],
    [115,"Ist die Summe eins, bewegt sich der Punkt genau mit. Umgekehrt muss bei jedem von null verschiedenen t der Faktor eins sein, damit die Verschiebung stimmt."],
    [125,"Eine Linearkombination mit Gewichtssumme eins heißt affine Kombination. Das Kriterium gilt genauso für mehr Punkte und im Raum."]
  ]},
  {paint:origin,paper:"linen",lines:[
    [135,"Wechsle die Perspektive. Das Dreieck und der Punkt X bleiben jetzt liegen. Wir verschieben nur den Ursprung des Koordinatensystems und behalten die Achsenrichtungen bei."],
    [144,"Alle Pfeile zu den Ecken beginnen an der neuen Stelle. Auch der Pfeil zu X muss dort beginnen."],
    [151,"Wandert der Ursprung um t, ändern sich die Ortsvektoren um minus t. Bei Gewichtssumme eins bekommt x dieselbe Korrektur. Der geometrische Punkt bleibt genau derselbe."],
    [162,"Deshalb können wir den Ursprung für einen Beweis bequem wählen. Wir müssen zuvor wissen, dass die Formel von dieser Wahl unabhängig ist."]
  ]},
  {paint:extent,paper:"clay",lines:[
    [172,"Zwei Punkte genügen für einen ersten Überblick. Gib B das Gewicht Lambda und A den Rest bis eins."],
    [180,"Für Lambda gleich ein Halb bekommt jede Ecke dasselbe Gewicht. X ist dann der Mittelpunkt."],
    [187,"In der zweiten Schreibweise führt der Weg zuerst nach A und dann einen Anteil von A nach B. Zwischen null und eins bleibt X auf der Strecke."],
    [196,"Bei fünf Vierteln geht X über B hinaus. Das Gewicht von A wird negativ. Die Summe ist weiterhin eins."]
  ]},
  {paint:beyond,paper:"linen",lines:[
    [206,"Dasselbe geht im Dreieck. Starte bei C und trage von dort den ganzen Pfeil von A nach B noch einmal ab."],
    [216,"X liegt außerhalb des Dreiecks. Das Gewicht von A ist minus eins, die beiden anderen sind eins. Die Konstruktion wandert trotzdem genau mit."],
    [224,"Solche Gewichte sind als Rechenregel sinnvoll. Als Anteile einer tatsächlichen Masse wären negative Zahlen hier unmöglich."]
  ]},
  {paint:close,paper:"meadow",lines:[
    [232,"Bei drei positiven Gewichten mit Summe eins liegt X im Inneren des Dreiecks. Gleiche Gewichte ergeben den Schwerpunkt."],
    [241,"Sinkt das Gewicht von A bis null, bleiben hier zwei gleiche Hälften. X landet genau auf der Mitte der Seite BC."]
  ]}
],{cover:12});
