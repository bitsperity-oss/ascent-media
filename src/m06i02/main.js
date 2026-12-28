import { tiedBed } from "../../shared/math/scenes/tied-bed.js";
import { leafBeetle } from "../../shared/math/material/leaf-beetle.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { interpolate } from "../../shared/math/models/plane.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { linear } from "../../shared/math/core/motion.js";

const {garden,draw}=tiedBed(),ink="#123b36",cream="#fff7cf",gold="#ffcb64",mint="#a4f5ec";
function plaque(ctx,title,first,second){
  box(ctx,486,51,252,297,ink,11,cream);
  label(ctx,title,612,106,{size:35,color:cream,max:226,face:"Fraunces"});
  line(ctx,[[509,151],[715,151]],cream,2);
  label(ctx,first,612,207,{size:34,color:gold,max:224});
  label(ctx,second,612,280,{size:42,color:mint,max:222});
}
function route({ctx,m}){
  garden(ctx);
  const x=m.t,unit=89;
  const portions=[[9.6,15.6,4],[17.7,20.7,2],[22.6,28.6,4],[30.4,33.4,2]];
  const steps=portions.reduce((v,[from,to,n])=>v+n*m.range(from,to,linear),0);
  const {edges,at}=draw(ctx,4,2,{left:92,top:111,unit,marks:true,steps});
  const i=Math.min(11,Math.floor(steps)),e=edges[i],u=steps-i;
  const here=at(interpolate(e.a,e.b,u));
  const angle=[16,21,29,34].reduce((v,s)=>v+m.range(s,s+1),0)*Math.PI/2;
  const until=1-m.range(35,37);
  group(ctx,{opacity:until},()=>{
    dot(ctx,...here,26,"#ffdf857d");
    leafBeetle(ctx,...here,24,{angle,path:steps*unit,feel:m.reduced?0:x});
  });
  const n=Math.floor(steps);
  if(x<8)plaque(ctx,"Das Beet","Wie weit?","Wie groß?");
  else if(x<36)plaque(ctx,"Am Rand","volle Meter",String(n));
  else if(x<43)plaque(ctx,"Umfang","4 + 2 + 4 + 2","12 m");
  else plaque(ctx,"Umfang","2 · (4 + 2)","12 m");
}
function squares({ctx,m}){
  garden(ctx);
  const u=m.range(0,2.4);
  const n=m.range(2.6,4.4)+3*m.range(10.2,15)+4*m.range(19.2,24.5);
  draw(ctx,4,2,{left:92,top:111,unit:89,marks:true,grid:u,inside:n,rope:1-u*.68});
  if(m.t<9)plaque(ctx,"Ein Feld","1 m mal 1 m","1 m²");
  else if(m.t<19)plaque(ctx,"Eine Reihe","4 Felder","4 m²");
  else if(m.t<26)plaque(ctx,"Zwei Reihen","4 m² + 4 m²","8 m²");
  else plaque(ctx,"Fläche","4 m · 2 m","8 m²");
}
function compare({ctx,m}){
  garden(ctx);
  const swap=m.range(17.5,20.8);
  const a=swap<.5?4:3,b=6-a;
  const unit=76;
  group(ctx,{opacity:Math.abs(1-2*swap)},()=>{
    const options={left:268-a*unit/2,top:200-b*unit/2,unit,grid:.4,marks:true,steps:12};
    draw(ctx,a,b,options);
    plaque(ctx,a===b?"Quadrat":"Rechteck","U = 12 m","A = "+a*b+" m²");
  });
}
sequence([
  {paint:route,paper:"night",lines:[
    [0,"Unser Käfer sitzt links oben an der Schnur. Wie weit ist eine Runde um das Beet? Wie viel Platz hat es innen?"],
    [8,"Zwischen zwei Marken liegt ein Meter. Der Käfer folgt der Schnur. Oben liegen vier Meter vor ihm."],
    [16,"Jetzt kommt die kurze Seite rechts. Zwei Meter weiter erreicht er die nächste Ecke."],
    [22,"Unten geht es wieder vier Meter zurück. Zähle den Weg mit, auch wenn der Käfer jetzt in die andere Richtung läuft."],
    [30,"Die letzten zwei Meter führen zum Start. Die Länge des ganzen Randes nennen wir Umfang und schreiben U dafür."],
    [37,"Addiere die Längen der vier Seiten. Die Eckpunkte zählt man nicht dazu. Ein Punkt allein hat keine Länge.","U = 4 m + 2 m + 4 m + 2 m"],
    [44,"Gegenüberliegende Seiten sind gleich lang. Wir brauchen die lange und die kurze Seite also je zweimal.","U = 2 · (4 m + 2 m) = 12 m"]
  ]},
  {paint:squares,paper:"night",lines:[
    [51,"Innen zählen wir anders. Ein Quadrat von einem Meter Seitenlänge bedeckt einen Quadratmeter. Kurz schreibt man m²."],
    [60,"Lege solche Quadrate Kante an Kante. In der ersten Reihe haben vier Platz, ohne Lücke und ohne Überlappung."],
    [69,"Die zweite Reihe ist genauso breit. Noch einmal vier Quadratmeter. Jetzt ist das ganze Beet bedeckt."],
    [77,"Vier Quadrate pro Reihe und zwei Reihen. Darum multiplizieren wir beim Rechteck die Länge mit der Breite.","4 m · 2 m = 8 m²"],
    [86,"Der Buchstabe A steht für den Flächeninhalt. Die hochgestellte Zwei am m erinnert an die zwei Richtungen.","A = 8 m²"]
  ]},
  {paint:compare,paper:"night",lines:[
    [94,"Nennen wir die beiden Seitenlängen a und b. Die Addition aller vier Seiten gibt die allgemeine Umfangsformel.","U = 2 · (a + b)"],
    [102,"Für den Flächeninhalt multiplizierst du beide Seitenlängen. Verwende dabei zunächst dieselbe Längeneinheit.","A = a · b"],
    [110,"Versetzen wir die Eckpfähle. Bei drei mal drei Metern bleibt der Umfang zwölf Meter. Innen passt ein Quadratmeter mehr hinein."],
    [119,"Die Schnur misst den Rand. Die Quadrate messen den Platz darin."]
  ]}
],{cover:14});
