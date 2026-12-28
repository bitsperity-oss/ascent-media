import { sequence } from "../../shared/math/stage/sequence.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { linear } from "../../shared/math/core/motion.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { through3 } from "../../shared/math/models/space-line.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { parameterAxis } from "../../shared/math/view/parameter.js";
import { planeGrid,spot3,shadows3,axes3 } from "../../shared/math/view/space.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { label,dot,group,line,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { tern } from "../../shared/math/material/tern.js";
import { landscape } from "../../shared/math/material/valley.js";

const A=[0,1,2],B=[2,3,6],u=[2,2,4],g=through3(A,B);
const sky=landscape(),ruler=parameterAxis([-1,2],{y:334});
const extent=[[-2,4],[-1,5],[-2,10]],path=lineWindow(g,extent);
const c=spaceFrame({box:extent,pitch:.42,yaw:.61,view:[25,19,358,271]});
function flight({ctx,m}){
  const t=m.at(decimalTrack(2,[0,0],[4,0],[11,.5,linear],[16,.5],[23,1,linear]));
  const eye=spaceFrame({box:extent,pitch:.02,yaw:Math.PI/4,target:[1,2,4],unit:59,center:[380,189]});
  sky(ctx,760,400,"lake",211);
  const a=eye.project(A),b=eye.project(B);
  line(ctx,[a,b],"#25434b",3,[6,8]);
  for(const [q,n] of [[a,"A"],[b,"B"]]){
    dot(ctx,...q,7,"#ffcf83","#172f39",2);
    dot(ctx,q[0]+44,q[1]+15,19,"#142d37dd");
    label(ctx,n,q[0]+44,q[1]+15,{size:27,color:"#fff5cd"});
  }
  path3(ctx,eye,path,"#ffe2a5",{a:0,b:t,width:5});
  tern(ctx,eye,path.at(t),u,{phase:27*t,span:1.75,dark:true});
  for(const [i,s] of ["τ = "+decimal(2*t,2)+" s","t = "+decimal(t,2)].entries()){
    if(i===1&&m.t<11)return;
    const x=i?611:140,y=i?329:77;
    box(ctx,x-104,y-29,208,58,"#142d37e6",17);
    label(ctx,s,x,y,{size:32,face:"Fraunces",color:"#ffe9bf"});
  }
}
function form({ctx,p,m}){
  const row=(t,parts,y)=>group(ctx,{opacity:t},()=>arrayMath(ctx,p,parts,380,y,{size:34,width:679,height:105}));
  row(1,["u =",col(B),"−",col(A),"=",m.t>=6?col(u,{ink:p.mark}):"?"],73);
  row(m.range(10,13),["X(t) =",col(A),"+ t ·",col(u,{ink:p.mark})],201);
  row(m.range(21,24),["X(t) =",col(["2t","1 + 2t","2 + 4t"],{ink:p.other})],327);
}
const times=decimalTrack(2,[0,0],[6,0],[11,.5],[16,.5],[21,1],[24,1],[31,1.5],[35,1.5],[41,-.5],[46,-.5],[53,1.25]);
function locate(ctx,p,t,span=[0,1]){
  planeGrid(ctx,p,c,2);
  axes3(ctx,p,c,{originName:"",steps:[2,2,2],ends:19,size:19,heads:7,nameOffsets:[null,[28,0]]});
  path3(ctx,c,path,p.ink,{dash:[7,7],width:2.5});
  path3(ctx,c,path,p.other,{a:span[0],b:span[1],width:7});
  t=Math.round(t*100)/100;
  const q=path.at(t);
  shadows3(ctx,p,c,q,{which:[2]});
  for(const [end,n] of [[A,"A"],[B,"B"]])spot3(ctx,p,c,end,{name:n,ink:p.ink,offset:end===A?[32,-7]:[30,12]});
  spot3(ctx,p,c,q,{r:10,ink:p.mark});
  ruler.paint(ctx,p,{now:t,span,step:.5,ink:p.other});
  label(ctx,"t = "+decimal(t,2),546,46,{size:34,color:p.mark,face:"Fraunces"});
  arrayMath(ctx,p,["X(t) =",col(q.map(x=>decimal(x,2)),{ink:p.mark})],546,165,{size:39,width:356});
}
function travel({ctx,p,m}){locate(ctx,p,m.at(times));}
function interval({ctx,p,m}){
  const k=m.range(0,6),u=m.range(9,15),t=m.range(19,30,linear);
  locate(ctx,p,t,[-1+k,2-u]);
  if((!k||k===1)&&(!u||u===1))label(ctx,["Gerade","Strahl ab A","Strecke AB"][u===1?2:k===1?1:0],540,272,{size:29,color:p.other});
}
function sample({ctx,p,m,index}){
  const fixed=index===5,bad=index===4;
  const row=bad?[3,4,7]:[3,4,8];
  const direction=fixed?[2,0,4]:u;
  arrayMath(ctx,p,[col(A),"+ t ·",col(direction),"=",col(row,{ink:p.mark})],380,80,{size:39});
  for(const [i,s] of ["2t = 3",fixed?"1 + 0t = 4":"1 + 2t = 4","2 + 4t = "+row[2]].entries()){
    const k=m.range(4+7*i,7+7*i);
    const x=139+238*i;
    group(ctx,{opacity:k},()=>{
      label(ctx,s,x,218,{size:27,color:p.ink});
      const conflict=bad&&i===2||fixed&&i===1;
      const text=fixed&&i===1?"1 ≠ 4":bad&&i===2?"t = 1,25":"t = 1,5";
      label(ctx,text,x,289,{size:33,color:conflict?p.mark:p.other,face:"Fraunces"});
    });
  }
  if(fixed)label(ctx,"Auf dieser Geraden ist y immer 1",380,358,{size:28,color:p.ink});
  else if(m.t>21)label(ctx,bad?"Kein gemeinsames t":"Auf der Geraden, außerhalb der Strecke",380,358,{size:28,color:p.ink});
}
function newUnits({ctx,p,m}){
  const t=m.at(decimalTrack(3,[0,0],[9,1,linear],[14,1],[20,.5],[24,.5],[31,0,linear]));
  const axis=parameterAxis([0,1],{x:106,y:87,w:540});
  const other=parameterAxis([0,.5],{x:106,y:211,w:540});
  axis.paint(ctx,p,{step:.25,name:"t",span:[0,1],now:t});
  other.paint(ctx,p,{step:.125,name:"s",span:[0,.5],now:t/2,ink:p.other});
  line(ctx,[[axis.at(t),138],[other.at(t/2),196]],p.ink,2,[4,6]);
  label(ctx,"A + t·u",380,34,{size:31,color:p.mark,face:"Fraunces"});
  label(ctx,"A + s·(2u)",380,164,{size:31,color:p.other,face:"Fraunces",halo:p.paper});
  mathLines(ctx,p,m,[[0,"t = 2s"],[18,"B + (1 − t)·(−u) = A + t·u"]],{y:264,h:130,size:32});
}
sequence([
  {paper:"night",paint:flight,lines:[
    [0,"Ein Vogel fliegt in zwei Sekunden von A nach B. Im Modell hält er Richtung und Tempo konstant."],
    [8,"Wir nennen die verstrichene Zeit τ. Wenn eine Sekunde vergangen ist, hat er die halbe Strecke zurückgelegt."],
    [15,"Teile die Flugzeit seit dem Start durch die volle Dauer. Dieser Anteil t hat keine Einheit.","t = τ / (2 s)"],
    [22,"Bei der Ankunft ist t genau eins. Dieselbe Skala passt zu jedem geradlinigen Flug mit konstantem Tempo.","t = 1"]
  ]},
  {paper:"linen",paint:form,lines:[
    [29,"In Metern sei A = (0 | 1 | 2) und B = (2 | 3 | 6). Der ganze Schritt ist Ziel minus Start.","u = B − A"],
    [36,"Zwei in x, zwei in y, vier nach oben. A ≠ B, also ist u ≠ 0."],
    [40,"Für einen Anteil t multiplizieren wir den ganzen Schritt mit t. Den neuen Ort erhalten wir erst durch Addition zum Start.","X(t) = A + t·u"],
    [50,"Der Ortsvektor von A ist der Stützvektor. Der Schritt u heißt Richtungsvektor. In jeder Zeile wirkt derselbe Parameter t."],
    [57,"Nun kann t jede reelle Zahl annehmen. Jeder Wert beschreibt einen Ort auf der Geraden und jeder Ort darauf gehört zu einem einzigen t.","g(t) = A + t·u"]
  ]},
  {paper:"meadow",paint:travel,lines:[
    [66,"Bei t = 0 fällt der ganze Schritt weg. Übrig bleibt der Startpunkt A.","X(0) = (0 | 1 | 2)"],
    [73,"Setze ein Halb ein. Der Schritt wird zu (1 | 1 | 2). Addiert zum Start ergibt das die Mitte.","X(0,5) = (1 | 2 | 4)"],
    [82,"Der volle Schritt verbindet die beiden vorgegebenen Orte.","X(1) = A + (B − A) = B"],
    [90,"Was passiert bei eineinhalb? Wir gehen über B hinaus noch einmal die halbe Strecke weiter.","X(1,5) = (3 | 4 | 8)"],
    [101,"Eine negative Zahl dreht den Schritt um. Bei minus ein Halb erreichen wir hinter A den Boden.","X(−0,5) = (−1 | 0 | 0)"],
    [112,"Die Gerade setzt sich auf beiden Seiten unbegrenzt fort. Gezeigt ist ein Ausschnitt. Die Zahl t ist jetzt ein Ortsparameter.","t ∈ ℝ"]
  ]},
  {paper:"tide",paint:interval,lines:[
    [121,"Wir schließen alle negativen t aus. Vom ganzen Weg bleibt der Strahl mit Anfangspunkt A.","t ≥ 0"],
    [130,"Nun fallen auch alle Werte über eins weg. Die Strecke reicht von A bis B und enthält beide Endpunkte.","0 ≤ t ≤ 1"],
    [140,"Mit dem Schritt B − A gibt t auf der Strecke an, welchen Anteil des Weges wir zurückgelegt haben.","X(t) = (1 − t)·A + t·B"],
    [147,"Für den Abstand in Metern multipliziere den Betrag von t mit der Länge des Richtungsvektors.","|X(t) − A| = |t| · |u|"]
  ]},
  {paper:"linen",paint:sample,lines:[
    [154,"Drehen wir die Frage um. Liegt P(3 | 4 | 8) auf der Geraden? Wir setzen den gesuchten Punkt rechts ein."],
    [160,"Die erste Koordinate erzwingt t = 1,5. Damit haben wir einen Kandidaten, noch keinen Nachweis."],
    [166,"Auch die zweite Zeile verlangt dieselbe Zahl. Jetzt fehlt die Höhe."],
    [173,"Die dritte Zeile passt ebenfalls. P liegt auf der Geraden. Weil t größer als eins ist, liegt P hinter dem Ende der Strecke."],
    [180,"Jetzt senken wir P um einen Meter. Die ersten zwei Zeilen bleiben gleich, die dritte verlangt 1,25. Kein t erfüllt alle drei Gleichungen."],
    [188,"Andere Gerade. Die Null im Schritt hält y bei 1. Für P ist y = 4. Prüfe direkt, ohne durch null zu teilen."]
  ]},
  {paper:"meadow",paint:newUnits,lines:[
    [195,"Wir legen zwei Maßstäbe an dieselbe Strecke. Unten gehen wir doppelt so große Schritte. Beide Markierungen stehen für denselben Ort."],
    [203,"Mit dem Richtungsvektor 2u genügt s = 1/2, um B zu erreichen. Die Strecke ist jetzt durch 0 ≤ s ≤ 1/2 beschrieben.","s = t/2"],
    [212,"Wir können sogar bei B starten und die Richtung umdrehen. Zum Anteil t ab A gehört der Anteil 1 − t ab B."],
    [220,"Start und Schritt legen die Skala fest. Welche Orte wir wirklich zulassen, entscheidet der Parameterbereich."]
  ]}
],{cover:12});
