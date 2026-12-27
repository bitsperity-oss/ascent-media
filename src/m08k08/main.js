import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { prism } from "../../shared/math/models/nets.js";
import { plate } from "../../shared/math/models/hinges.js";
import { groundShadow,paintPanels,fit } from "../../shared/math/view/panels.js";
import { vesselNet } from "../../shared/math/view/nets.js";
import { group,label,line,polygon,box } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { landscape } from "../../shared/math/material/valley.js";
import { grain } from "../../shared/math/material/fibre.js";

const cross=[[0,0],[5,0],[3.2,2.4]];
const body=prism(cross,4);
const sky=landscape(),turn=([x,y,z])=>[x,z,y];
const tent=body.panels.filter(f=>f.name!=="side0").map(f=>plate(f.name,turn(f.origin),turn(f.u),turn(f.v),f.w,f.h,f.shape));
const cloth=layer(340,300,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,320,100),"#cf662f","#ffbd60","#e78139","#ed8b42");
  g.fillRect(0,0,340,300);
  for(let i=0;i<340;i+=3)line(g,[[i,0],[i+1,300]],i%2?"#ffe48254":"#79341a38",1);
  for(const y of [16,284])line(g,[[0,y],[340,y]],"#fff2c0",3,[6,4]);
  grain(g,17,323);
},1.6);
function scene({ctx}){
  sky(ctx,760,400,"dawn",64);
  box(ctx,0,253,760,147,gradient(ctx.createLinearGradient(0,253,0,400),"#647842","#2a5547"));
  const c=fit(tent,{x:86,y:83,w:580,h:286,yaw:-.74,pitch:.23});
  groundShadow(ctx,c,tent,{dx:1.04,dy:.17});
  paintPanels(ctx,c,tent,f=>({texture:f.name.startsWith("side")?cloth:null,fill:"#f4c578",stroke:"#7e3d25",width:2}));
  line(ctx,[c.project([3.2,0,2.4]),c.project([3.2,0,0])],"#854327",2.5,[7,4]);
  for(const z of [0,4])line(ctx,[c.project([3.2,z,2.4]),c.project([3.2,z+(z?1.5:-1.5),0])],"#fff3ba",2);
}
function plan({ctx,p,m}){
  const progress=m.range(.1,2.8);
  const a=[119,302],b=[634,302],c=[448.6,54.8];
  group(ctx,{opacity:1-progress},()=>{
    polygon(ctx,[a,b,c],p.glow,p.ink,3.8);
    rightMark(ctx,p,a,c,b,{size:31,weight:3});
    for(const [text,x,y] of [["4 m",245,149],["3 m",589,153],["5 m",380,338]])label(ctx,text,x,y,{size:31,color:p.ink});
  });
  group(ctx,{opacity:progress},()=>{
    const net=prism(cross,4,0);
    const camera=vesselNet(ctx,net,0,{x:31,w:698,y:25,h:350});
    const [origin,corner]=[camera.project([0,0,4]),camera.project([5,0,0])];
    const [x,y]=origin,w=corner[0]-x,h=corner[1]-y;
    box(ctx,x,y,w,h,p.paper+"dd");
    for(const [i,s] of ["Boden","3 · 4","4 · 4"].entries()){
      const f=net.sides[i];
      label(ctx,s,...camera.project(f.at([f.w/2,2])),{size:28,color:p.ink});
    }
    line(ctx,[[x+22,y+17],[x+w-22,y+h-17]],p.mark,4);
    for(const f of net.panels.slice(-2)){
      label(ctx,"½ · 3 · 4",...camera.project(f.at([2.86,.8])),{size:25,color:p.ink});
    }
  });
}
exercise({decoration:false,lead:"Ein Zelt ist ein 4 m langes gerades Prisma. Sein Querschnitt ist ein rechtwinkliges Dreieck. Die Dachkanten im Dreieck messen 3 m und 4 m, die Bodenkante 5 m.",
 steps:[
  {tag:"Zuschnitt",title:"Welche Stücke kommen auf die Stoffrolle?",question:"Das Zelt hat vorne und hinten eine geschlossene Stirnwand. Der Boden bleibt frei. Wähle alle benötigten Teile. Nähte, Seile und Verschnitt zählen wir nicht.",
   paint:scene,alt:"Im Morgenlicht steht ein Zelt mit zwei unterschiedlich breiten Dachflächen und zwei dreieckigen Stirnwänden.",
   fields:[multi("panels","Zuschnitte",{a:"Eine rechteckige Bahn 3 m × 4 m",b:"Eine rechteckige Bahn 5 m × 4 m",c:"Eine quadratische Bahn 4 m × 4 m",d:"Zwei rechtwinklige Dreiecke mit Katheten 3 m und 4 m",e:"Ein weiteres Dreieck mit Grundseite 5 m"} ,["a","c","d"],
     {wrong:"Die 5 m lange Kante läuft am Boden entlang. Zu jeder Dachkante gehört eine rechteckige Bahn. Zähle beide Zeltenden."})],
   hint:"Schiebe das Dreieck in Gedanken vier Meter nach hinten. Welche seiner Kanten erzeugen dabei die Dachflächen?",
   solution:"Die Dachbahnen sind 3 m und 4 m breit und beide 4 m lang. Dazu kommen zwei Dreiecke. Das Rechteck 5 m × 4 m läge unter dem Zelt."},
  {tag:"Fläche",title:"Wie viel Plane brauchst du?",question:"Berechne die Summe der beiden Dachflächen, die Summe der Stirnwände und die ganze benötigte Fläche.",
   widget:reveal({paint:plan,paper:"linen",duration:3,alt:"Querschnitt mit rechtem Winkel am First und Schenkeln 4 m und 3 m. Unten liegen 5 m.",
     explain:"Im Netz ist das Bodenrechteck gestrichen. Zwei Dreiecke bilden zusammen die Fläche eines Rechtecks mit den Seiten 3 m und 4 m."}),
   fields:[number("roof","Beide Dachbahnen",28,{unit:"m²",wrong:"Multipliziere die beiden Breiten jeweils mit der Zeltlänge 4 m."}),
    number("ends","Beide Stirnwände",12,{unit:"m²",wrong:"Die Seiten 3 m und 4 m stehen senkrecht aufeinander. Ein Dreieck hat die halbe Fläche ihres Rechtecks."}),
    number("all","Plane insgesamt",40,{unit:"m²",wrong:"Addiere nur beide Dachbahnen und die beiden Dreiecke. Der Boden bleibt offen."})],
   hint:"Die Grundflächen des liegenden Prismas sind seine beiden dreieckigen Stirnwände. Der Zeltboden wäre ein Teil des Mantels.",
   solution:"Die Dächer benötigen (3 + 4) · 4 = 28 m². Die Stirnwände brauchen 2 · ½ · 3 · 4 = 12 m². Zusammen sind das 40 m²."}],
 ending:"Eine zweite Rechnung prüft den Zuschnitt. Das geschlossene Prisma hätte 12 · 4 + 12 = 60 m² Hülle. Ohne die 20 m² am Boden bleiben 40 m²."});
