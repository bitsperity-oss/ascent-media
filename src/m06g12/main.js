import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { drawingScale } from "../../shared/math/models/drawing-scale.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { working } from "../../shared/math/scenes/working.js";
import { soil } from "../../shared/math/material/sapling.js";
import { label,box,line,dot,group } from "../../shared/math/view/draw.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";

const plan=drawingScale(200),length=plan.metres(4),depth=plan.metres(new Q(3,2));
const bed=soil(87);
const n=(id,title,answer,wrong,unit)=>number(id,title,String(answer),{wrong,unit});
const viewed=spec=>reveal({...spec,requireAnswer:true});
function garden(rows){
  return unfold({body:332,foot:83,develop:3.64,
    alt:rows?"Die beiden äußeren Reihen liegen jeweils 25 Zentimeter von den langen Rändern entfernt.":
      "Rechteck von vier mal eineinhalb Zentimetern im Maßstab eins zu zweihundert.",
    explain:rows?"Zwischen den zwei äußeren Reihen liegen fünf Abstände, begrenzt von sechs Reihen.":"Draußen ist das Beet acht Meter lang und drei Meter breit.",
    start:rows?"300 cm − 2 · 25 cm":"1 : 200",finish:rows?"250 cm : 50 cm = 5 Abstände":"1 cm im Plan entspricht 2 m",
    draw({ctx,p,progress,done}){
      const x=59,y=75;
      box(ctx,x-8,y-8,592,232,"#86512c",5);
      group(ctx,{x,y,sx:576/760,sy:216/92},()=>bed(ctx,0));
      const real=rows||done;
      label(ctx,real?"8 m":"4 cm",347,30,{size:35,color:p.ink});
      label(ctx,real?"3 m":"1,5 cm",698,183,{size:32,max:100,color:p.ink});
      if(!rows)return;
      for(let j=0;j<=5;j++){
        const Y=y+18+36*j;
        const u=j===5||j===0?1:Math.min(1,Math.max(0,progress*5-j+1));
        if(u>0){
          line(ctx,[[x+2,Y],[x+2+572*u,Y]],"#ffe29a",5);
          dot(ctx,x+3,Y,7,"#ffcc6d","#47281c",2);
          if(done)label(ctx,j+1,x-27,Y,{size:27,color:p.ink});
        }
      }
      if(progress>0)for(let j=0;j<5;j++){
        const Y=y+19+36*j;
        line(ctx,[[x+287,Y+2],[x+287,Y+32]],"#f9fff8",3.9);
      }
    }});
}
const timeline=unfold({body:267,alt:"Der achtminütigen Einweisung folgen 24 Minuten Aussaat mit zwei Personen.",
  explain:"Bei vier Personen bleibt der erste Block acht Minuten lang. Der zweite schrumpft von vierundzwanzig Minuten auf zwölf.",
  start:"8 min + 24 min",finish:"8 min + 12 min = 20 min",
  draw({ctx,p,progress,done}){
    for(const [i,title] of ["zu zweit","zu viert"].entries()){
      const y=40+126*i,x=147,w=16;
      label(ctx,title,77,y+34,{size:28,color:p.ink});
      box(ctx,x,y,8*w,68,"#fbd08a",6);
      label(ctx,"8 min",x+4*w,y+34,{size:29,color:"#432614"});
      if(i&&!progress){
        label(ctx,"?",x+12*w,y+34,{size:36,color:p.ink});continue;
      }
      const dx=w*(24-12*i*progress);
      box(ctx,x+8*w+4,y,dx,68,"#123c36",6);
      label(ctx,i?done?"12 min":"…":"24 min",x+8*w+4+dx/2,y+34,{size:30,color:"#fff0c1"});
    }
  }});
exercise({decoration:false,steps:[
  {title:"Den Plan lesen",tag:"Beet",
    question:"Das rechteckige Beet ist im Plan 4 cm lang und 1,5 cm breit. Der Maßstab ist 1 : 200. Bestimme die wirklichen Seitenlängen in Metern.",
    widget:viewed(garden(false)),fields:[n("long","Länge",length,"Zu einem Zentimeter gehören 200 Zentimeter, also zwei Meter.","m"),
      n("short","Breite",depth,"Für den halben Zentimeter kommt ein weiterer Meter dazu.","m")],
    hint:"Rechne erst aus, wie viele Meter ein Zentimeter im Plan bedeutet.",
    solution:"Jeder Zentimeter der Zeichnung steht für 2 m. Im Schulgarten ist das Beet 4 · 2 m = 8 m lang und 1,5 · 2 m = 3 m breit."},
  {title:"Die erste Reihe zählt mit",tag:"Abstände",
    question:"Die Reihen sollen die vollen 8 m lang sein. Die erste und die letzte liegen je 25 cm vom nächsten langen Rand entfernt. Zwischen benachbarten Reihen liegen 50 cm. Wie viele Reihen passen auf 3 m Breite?",
    widget:viewed(garden(true)),fields:[
      n("space","Zwischen erster und letzter Reihe",250,"Rechne die 3 m in Zentimeter um. Ziehe beide Randstreifen ab.","cm"),
      n("gaps","Anzahl der 50-cm-Abstände",5,"Teile die verbleibende Breite durch 50 cm."),
      n("lines","Anzahl der Reihen",6,"Denke an zwei Reihen. Wie viele Zwischenräume hast du zwischen ihnen?")],
    hint:"Lege den Finger auf die erste Reihe. Zähle sie schon mit, bevor du den ersten Abstand überspringst.",
    solution:"300 cm − 25 cm − 25 cm = 250 cm. Das sind fünf Abstände von 50 cm. Mit der ersten Reihe ergibt das sechs Reihen. Ihre Entfernungen vom oberen Rand sind 25, 75, 125, 175, 225 und 275 cm."},
  {title:"Saat mit Reserve",tag:"Bedarf",
    question:"Ihr sät sechs Reihen von je 8 m. Pro Meter Reihe braucht ihr 2 g Saat. Packt zusätzlich 25 % des berechneten Bedarfs als Reserve ein. Wie viel nehmt ihr insgesamt mit?",
    widget:viewed(working([
      ["6 Reihen zu je 8 m","Plan"],
      ["6 · 8 m = 48 m","Saatlänge"],
      ["48 · 2 g = 96 g","Bedarf"],
      ["96 g + 24 g = 120 g","mit Reserve"]
    ],{height:382,alt:"Sechs gleich lange Reihen im Beet.",explain:"Zur Saat von 96 Gramm kommt ein Viertel davon als Reserve."})),
    fields:[n("total","Länge aller Reihen",48,"Die Saat wird pro Meter Reihe berechnet. Addiere alle sechs Strecken.","m"),
      n("stock","Bedarf ohne Reserve",96,"Jeder Meter benötigt zwei Gramm.","g"),
      n("extra","Nur die Reserve",24,"Nimm ein Viertel des Bedarfs ohne Reserve.","g"),
      n("bag","Im Gepäck",120,"Addiere Reserve und ursprünglichen Bedarf.","g")],
    hint:"Hier zählen die Meter der Reihen. Die 100 % für die Reserve sind der Saatbedarf, bevor du etwas dazupackst.",
    solution:"6 · 8 m = 48 m. Dafür braucht ihr 48 · 2 g = 96 g. Die Reserve ist ein Viertel von 96 g, also 24 g. Nehmt zusammen 120 g mit."},
  {title:"Doppelt so viele Hände",tag:"Zeitplan",
    question:"Zuerst braucht die Gruppe immer 8 Minuten für die gemeinsame Einweisung. Danach dauert das Säen zu zweit 24 Minuten. Alle arbeiten gleich schnell, die Arbeit lässt sich beliebig teilen. Juri sagt, zu viert brauche die Gruppe insgesamt nur halb so lange. Prüfe das.",
    widget:viewed(timeline),fields:[n("work","Aussaat zu viert",12,"Beim Säen bleibt die Menge der Arbeit gleich, die Zahl der Helfer verdoppelt sich.","min"),
      n("clock","Gesamtzeit zu viert",20,"Die gemeinsame Einweisung ist für alle gleich lang. Sie kommt einmal hinzu.","min"),
      writing("reason","Hat Juri recht? Vergleiche beide Gesamtzeiten und erkläre, was sich halbieren lässt.")],
    hint:"Markiere den Teil, den jede Person gleichzeitig mit den anderen erlebt, und den Teil, den ihr untereinander aufteilen könnt.",
    criteria:["Ich habe die Einweisung von der Arbeit im Beet getrennt.",
      "Ich habe die Gesamtzeiten zu zweit und zu viert mit der behaupteten Hälfte verglichen.",
      "Ich habe erklärt, unter welchen Bedingungen sich die Zeit für das Säen halbiert."],
    solution:"Zu zweit braucht ihr 8 + 24 = 32 Minuten. Zu viert halbiert sich bei gleich schnellen Helfern und frei teilbarer Arbeit nur die Aussaat. Mit der Einweisung dauert es 8 + 12 = 20 Minuten. Die Hälfte der alten Gesamtzeit wären 16 Minuten. Juri hat die Einweisung mit halbiert."}
],ending:"Plant mit Größen, die zur jeweiligen Frage passen. Die Reihen brauchen Platz, die Saat wird pro Meter bemessen und nur ein Teil der Arbeitszeit lässt sich aufteilen."});
