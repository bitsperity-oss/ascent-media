import { sequence } from "../../shared/math/stage/sequence.js";
import { splitCube,squarePeak } from "../../shared/math/models/pyramids.js";
import { fit,paintPanels } from "../../shared/math/view/panels.js";
import { peak } from "../../shared/math/view/pyramid.js";
import { orbit } from "../../shared/math/view/solid.js";
import { dot,group,line,label,arrow,polygon } from "../../shared/math/view/draw.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";
import { track } from "../../shared/math/core/motion.js";
import { interpolate } from "../../shared/math/models/plane.js";

const colors=["#e8a651","#80c0af","#cc7251"];
function interlock({ctx,p,m,index}){
  const gap=m.at(track([0,0],[6,0],[14,.72],[27,.72],[35,0],[44,0]));
  const pieces=splitCube(1,gap);
  const panels=pieces.flatMap(t=>t.panels);
  const c=fit(panels,{pitch:.55,yaw:-.66+.23*m.range(18,30),x:90,w:580,y:32,h:321});
  paintPanels(ctx,c,panels,(f,d)=>({fill:colors[Number(f.name[1])],
    glaze:"rgba(45,28,8,"+(.42*(1-Math.abs(d)))+")",width:2.2,stroke:"#382d26"}));
  for(const body of pieces)dot(ctx,...c.project(body.tip),7.8,p.glow,p.ink,2.1);
  if(index===0)label(ctx,"S",c.project(pieces[0].tip)[0]-22,c.project(pieces[0].tip)[1]-12,{size:31,color:p.ink,halo:p.paper});
}
function ray({ctx,p,m,index}){
  const parts=splitCube();
  const c=fit(parts.flatMap(t=>t.panels),{x:36,w:383,y:44,h:306,yaw:-.69,pitch:.6});
  const O=parts[0].tip;
  const body=parts[index>1?2:0];
  const dest=index>1?[.65,.46,0]:[1,.26,.54];
  for(const [i,t] of parts.entries()){
    const poly=t.base.map(c.project);
    polygon(ctx,poly,colors[i]+(body===t?"da":"38"),p.ink,2.5);
    for(const v of poly)line(ctx,[c.project(O),v],p.ink+"52",1.7);
  }
  const q=interpolate(O,dest,m.range(0,5));
  line(ctx,[c.project(O),c.project(q)],p.mark,5);
  dot(ctx,...c.project(O),8,p.glow,p.ink,2.3);
  dot(ctx,...c.project(q),7,p.mark,p.paper,2);
  label(ctx,"Spitze",570,82,{size:31,color:p.ink});
  arrow(ctx,[570,116],[570,189],p.mark,4,14);
  label(ctx,"erster Austritt",570,234,{size:29,color:p.ink});
  label(ctx,index>1?"durch den Boden":"durch die Seite",570,290,{size:26,color:p.mark});
}
function third({ctx,p,m}){
  const body=squarePeak(1,1,{x:-.5,y:-.5});
  const c=peak(ctx,p,body,{x:34,y:63,w:292,h:255,yaw:-.59,pitch:.49,fill:colors[2]});
  const T=c.project(body.tip),B=c.project(body.base[0]);
  line(ctx,[T,B],p.ink,4.2);
  label(ctx,"a",T[0]-23,(T[1]+B[1])/2,{size:30,color:p.ink,halo:p.paper});
  const texts=[["G","=",pow("a",2)],["3V","=",pow("a",3)],["V","=",frac([pow("a",2),"·","a"],3)]];
  for(let i=0;i<3;i++)group(ctx,{opacity:m.stagger(i,7,0,1.4)},()=>notation(ctx,p,texts[i],548,76+112*i,{size:41}));
}
const cuts=[.125,.25,.375,.5,.625,.75,.875];
function stretch({ctx,p,m,index}){
  const h=1+.8*m.range(5,16);
  const b=squarePeak(1,h,{x:-.5,y:-.5});
  const c=orbit({yaw:-.57,pitch:.4,center:[179,282],scale:132});
  const T=c.project(b.tip),H=c.project(b.base[0]);
  peak(ctx,p,b,{camera:c,ghost:true,section:.5,sections:cuts});
  line(ctx,[[37,T[1]],[37,H[1]]],p.ink,2);
  for(const u of [0,...cuts,1]){
    const y=c.project(b.slice(u).vertices[0])[1];
    line(ctx,[[30,y],[44,y]],p.ink,2.8);
  }
  const v=index===0?"a":"h";
  label(ctx,v,65,(H[1]+T[1])/2,{size:28,color:p.ink,halo:p.paper});
  notation(ctx,p,index<2?["Höhenfaktor",frac("h","a")]:["V","=",frac(pow("a",3),3),"·",frac("h","a")],536,110,{size:39,width:342});
  if(index>=2)notation(ctx,p,["V","=",frac([pow("a",2),"h"],3)],543,262,{size:45,ink:p.mark});
}
function shear({ctx,p,m}){
  const v=m.at(track([0,-.5],[7,-.5],[17,0],[26,0],[34,.8],[50,.8]));
  const chosen=.5+.3*m.range(22,28)-.53*m.range(36,43);
  const a=squarePeak(1,1.32,{x:-.5,y:-.5}),b=squarePeak(1,1.32,{x:v,y:v===0?0:Math.min(0,v)});
  for(const [i,body] of [a,b].entries()){
    const x=i?535:182;
    const c=orbit({center:[x,282],scale:138,yaw:-.53,pitch:.45});
    peak(ctx,p,body,{camera:c,ghost:true,sections:cuts,section:chosen});
    label(ctx,i?"verschoben":"fest",x,362,{size:27,color:p.ink});
  }
  group(ctx,{opacity:m.range(3,5)},()=>{
    const s=chosen*80;
    for(const x of [331,411])polygon(ctx,[[x-s/2,36],[x+s/2,36],[x+s/2,36+s],[x-s/2,36+s]],p.mark+"64",p.mark,2.4);
  });
}
function finish({ctx,p,m}){
  const b=squarePeak(1,1.14,{x:.92*m.range(3,9)});
  peak(ctx,p,b,{x:29,y:52,w:324,h:291,ghost:true,section:.62,height:true});
  notation(ctx,p,["G","=",pow("a",2)],557,92,{size:46});
  notation(ctx,p,["V","=",frac(["G","·","h"],3)],557,221,{size:54,ink:p.mark});
  label(ctx,"senkrechte Höhe h",557,337,{size:26,color:p.other});
}
sequence([
 {paint:interlock,paper:"linen",lines:[
  [0,"Wähle eine Ecke S des Würfels. Drei Flächen berühren sie. Die drei anderen liegen ihr gegenüber."],
  [8,"Nimm jede der drei gegenüberliegenden Flächen als Grundfläche und verbinde ihre Ecken mit S."],
  [17,"Drei Pyramiden kommen zum Vorschein. Jede hat ein Quadrat als Boden und die Spitze über einer seiner Ecken."],
  [26,"Durch Drehen um die Raumdiagonale von S zur fernsten Ecke gehen sie ineinander über. Sie sind kongruent."],
  [35,"Beim Zusammenschieben werden die drei goldenen Punkte wieder zu einer einzigen Spitze. Bleibt irgendwo ein Hohlraum?"]]},
 {paint:ray,paper:"meadow",lines:[
  [44,"Schicke von S aus einen Strahl durch einen beliebigen inneren Punkt. Verlängere ihn bis zum Austritt aus dem Würfel."],
  [52,"Der Strahl endet auf einer der drei gegenüberliegenden Flächen. Also gehört der Punkt zur Pyramide über dieser Fläche."],
  [61,"Trifft der Strahl eine Kante, liegt der Punkt auf einer Trennfläche. Die Körper haben gemeinsame Ränder und keine überlappenden Innenräume."]]},
 {paint:third,paper:"tide",lines:[
  [71,"Der Würfel habe Kantenlänge a. Die Grundfläche jeder Pyramide ist a², die senkrechte Höhe ist a."],
  [79,"Drei kongruente Teile füllen das Volumen a³ aus. Also hat jeder ein Drittel davon.","3V = a³"],
  [87,"Schreibe das als Grundfläche mal Höhe geteilt durch drei. Gilt das auch für eine andere Höhe?","V = a² · a / 3"]]},
 {paint:stretch,paper:"linen",lines:[
  [96,"Zerlege die Höhe in gleiche Abschnitte. Wenn wir die Pyramide senkrecht strecken, wandern die gezeichneten Schnitte mit."],
  [105,"Ihre Flächen ändern sich nicht, ihr Abstand wächst. Jede dünne Vergleichsschicht aus Quadern wird um denselben Faktor dicker."],
  [114,"Auch bei beliebig feinen Schichten ist dieser Faktor h durch a. Deshalb skaliert das ganze Volumen im selben Verhältnis.","V neu = V alt · h/a"],
  [124,"Eine Länge a kürzt sich heraus. Die Formel stimmt jetzt für jede positive Höhe, noch immer mit der Spitze über der Ecke.","V = a²h/3"]]},
 {paint:shear,paper:"meadow",lines:[
  [134,"Betrachte zwei gleiche Pyramiden. Die hervorgehobenen Schnitte liegen gleich hoch. Die zwei kleinen Quadrate zeigen ihre Draufsicht."],
  [144,"Schiebe rechts nur die Spitze über den Mittelpunkt. Jeder innere Schnitt verschiebt sich parallel zum Boden. Seine Größe bleibt gleich."],
  [155,"Nahe der Spitze verschiebt er sich stärker als unten. Die Verschiebung wächst im selben Verhältnis wie die Höhe über dem Boden."],
  [164,"Die Spitze darf sogar seitlich über den Boden hinausragen. Vergleiche die kleinen und großen Schnitte."],
  [174,"Das Prinzip von Cavalieri sagt, dass zwei Körper gleicher Höhe bei gleich großen Schnittflächen in jeder Höhe gleiches Volumen haben."],
  [184,"Die markierten Ebenen sind Beispiele. Für jede beliebige Zwischenhöhe gilt dasselbe, weil eine ganze horizontale Ebene gemeinsam verschoben wird."]]},
 {paint:finish,paper:"linen",lines:[
  [194,"Die senkrechte Höhe zählt. Eine lange schräge Kante kann sich ändern, obwohl das Volumen gleich bleibt.","V = Gh/3"],
  [204,"Bisher war der Boden ein Quadrat. Wie gelingt der Schritt zum Kreis?"]]}
],{cover:20});
