import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { storage } from "../../shared/math/models/storage.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { label,line } from "../../shared/math/view/draw.js";

const drum=storage({initial:5,rate:3,capacity:26});
const final=drum.at(10),knots=drum.knots(10);
const grid=plane([0,10],[0,30],[73,87,623,243]);
const axes={dx:1,dy:5,size:21,titleGap:60,xTitle:"Zeit in min",yTitle:"Menge in l"};
const points=key=>knots.map(p=>[p.t.number(),p[key].number()]);
const turn={key:"time",label:"Knickzeit",min:1,max:9,start:4,format:v=>v+" min"};
const litres=(key,label,start)=>({key,label,min:0,max:30,start,format:v=>v+" l"});
function guides({ctx,p}){
  line(ctx,[grid.point(0,26),grid.point(10,26)],p.mark,2.4,[7,6]);
  line(ctx,[[493,27],[545,27]],p.mark,2.4,[7,6]);
  label(ctx,"Rand · 26 l",558,27,{color:p.mark,size:21,align:"left"});
}
function full({ctx,p}){
  chart(ctx,p,grid,axes);
  series(ctx,p,grid,points("stock"));
  series(ctx,p,grid,points("spill"),{ink:p.mark,dash:[10,5]});
  for(const [i,s] of ["Vorrat","Überlauf"].entries()){
    const x=305+i*202,ink=i?p.mark:p.other;
    line(ctx,[[x,28],[x+52,28]],ink,4,i?[10,5]:[]);
    label(ctx,s,x+64,28,{color:ink,align:"left",size:23});
  }
}
exercise({decoration:false,lead:"Im Fass sind schon 5 l. Bis zum Rand passen insgesamt 26 l hinein. Die Rinne liefert 3 l/min und läuft zehn Minuten lang. Ein zweites, anfangs leeres Gefäß fängt alles auf, was überläuft.",
 steps:[
 {tag:"Vorrat",title:"Zeichne den Inhalt des Fasses",
  question:"A liegt fest. Setze B auf den Zeitpunkt und den Vorrat beim ersten Erreichen des Randes. Setze C auf den Vorrat bei Minute zehn. Ziehe die Punkte oder nutze die Regler.",
  ...graph({grid,axes:{...axes,yTitle:"Vorrat in l"},alt:"Der feste Startpunkt A liegt bei Minute null und 5 l. Der Rand liegt bei 26 l. B bestimmt den Knick und C das Ende.",paper:"tide",
    points:[[0,5],["time","corner"],[10,"end"]],names:["A","B","C"],
    controls:[turn,litres("corner","Vorrat bei B",15),litres("end","Vorrat bei C",20)],underlay:guides,
    references:[[[0,26],[10,26]]],headroom:44,
    check:([,[t,b],[,end]])=>{
      if(t!==drum.limit.number())return "Prüfe die Zeit bis zum Rand. Das Fass ist zu Beginn schon teilweise gefüllt. Teile den freien Platz durch den Zufluss.";
      if(b!==26)return "Sobald das Wasser den Rand erreicht, ist die ganze Kapazität belegt.";
      if(end!==final.stock.number())return "Die Rinne liefert weiter Wasser. Was sich oberhalb des Randes ansammelt, läuft sofort über. Im Fass bleibt der Pegel gleich.";
    }}),fields:[],
  hint:"Von 26 l sind 5 l belegt. Für 21 l Zusatzmenge brauchst du bei 3 l/min sieben Minuten.",
  solution:"Bis t = 7 gilt V(t) = 5 + 3t. Dann liegen 26 l im Fass. Von (7 | 26) bis (10 | 26) verläuft der Graph waagerecht."},
 {tag:"Überlauf",title:"Zeichne den Inhalt des zweiten Gefäßes",
  question:"Die gestrichelte Linie zeigt den Vorrat im ersten Fass. Zeichne die seit Beginn gesammelte Überlaufmenge. Verschiebe D zum Ende der Wartezeit und E zum Wert bei Minute zehn.",
  ...graph({grid,axes,alt:"Der erste Vorrat steigt von 5 bis 26 l und bleibt ab Minute sieben konstant. Die gesammelte Überlaufmenge startet bei null.",
    paper:"linen",points:[[0,0],["time",0],[10,"end"]],names:["","D","E"],controls:[turn,litres("end","Überlauf bei E",16)],
    references:[points("stock")],headroom:44,
    underlay({ctx,p}){series(ctx,p,grid,points("stock"),{ink:p.mark,dash:[9,7],r:0});},
    check:([,[t],[,end]])=>{
      if(t!==drum.limit.number())return "Der Knick muss bei derselben Zeit liegen wie im ersten Graphen. Bis dahin landet noch alles im Fass.";
      if(end!==final.spill.number())return end===3?"3 l sind die Menge aus nur einer Minute. Wie viele Minuten lang läuft Wasser über?":"Vom ersten Erreichen des Randes bis Minute zehn fließt die gesamte neue Menge ins zweite Gefäß.";
    }}),fields:[],
  hint:"Bis einschließlich Minute sieben enthält das zweite Gefäß 0 l. Dann kommen drei Minuten lang je 3 l an.",
  solution:"Der zweite Graph läuft von (0 | 0) nach (7 | 0). Danach gilt S(t) = 3(t − 7). Nach zehn Minuten liegen 9 l im zweiten Gefäß."},
 {tag:"Bilanz",title:"Wo sind die 35 Liter?",
  question:"Vergleiche die beiden Mengen in Minute neun. Entscheide, was der Term 5 + 3t für die gesamte Beobachtungszeit beschreibt.",
  alt:"Vorrat und gesammelte Überlaufmenge bis zur zehnten Minute. Ab Minute sieben bleibt der Vorrat bei 26 l und die Überlaufmenge steigt um 3 l je Minute.",
  paint:full,paper:"meadow",
  fields:[number("v","Erstes Fass bei Minute neun",26,{unit:"l",wrong:"Der Vorrat im ersten Fass ist durch den Rand begrenzt."}),
    number("s","Zweites Gefäß bei Minute neun",6,{unit:"l",wrong:"Seit dem Erreichen des Randes sind zwei Minuten vergangen."}),
    choice("term","5 + 3t beschreibt in Litern",{first:"nur den Inhalt des ersten Fasses",second:"nur die gesammelte Überlaufmenge",sum:"die Summe beider Vorräte"},"sum",
      {wrong:"Bei Minute zehn erhältst du 35 l. Prüfe, wie sich diese auf die Gefäße verteilen."})],
  hint:"Die Steigung 3 geht nach Minute sieben vom ersten zum zweiten Graphen über.",
  solution:"Bei Minute neun sind es 26 + 6 = 32 l. Bei Minute zehn sind es 26 + 9 = 35 l. Jeder Liter aus dem Anfangsvorrat und der Leitung ist erfasst."}],
 ending:"Die einfache Gerade bleibt richtig, wenn wir die Grenze des Modells neu ziehen und beide Gefäße zusammen betrachten."});
