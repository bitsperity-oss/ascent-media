import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { rankPaths } from "../../shared/math/core/lanes.js";
import { statistics } from "../../shared/math/models/chance.js";
import { group,dot,box,label,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { fieldBook } from "../../shared/math/material/field-book.js";

const book=fieldBook({seed:687}),ink="#133c35",red="#8a341a";
const weeks=[[12,11,14,11],[16,11,13,16]];
const sorted=weeks.map(a=>rankPaths(a)),stats=weeks.map(statistics);
const times="Schulweg in Minuten von Montag bis Donnerstag. Erste Woche 12, 11, 14 und 11. Zweite Woche 16, 11, 13 und 16.";
const word=(ctx,s,x,y,color=ink,size=32,max=653)=>label(ctx,s,x,y,{size,color,max});
function lists(median){
  return reveal({duration:5.7,alt:times,
    explain:median?"Woche eins ist 11, 11, 12, 14. Woche zwei ist 11, 13, 16, 16. Die Mittelwerte der mittleren Paare sind 11,5 und 14,5.":
      "Die vier Zeiten ergeben 48 und 56 Minuten. Geteilt durch vier erhalten wir 12 und 14 Minuten.",
    paint({ctx,m,model}){
      book(ctx);
      for(const [i,values] of weeks.entries()){
        const y=122+i*155,t=model.show&&median?m.stagger(i,1.63,.19,1.6):0;
        const u=model.show?m.range(median?3.6:.46,median?4.7:1.55):0;
        word(ctx,"Woche "+(i+1),208,y,ink,28,118);
        const x=n=>317+101*n;
        for(const [j,v] of values.entries()){
          const [k,h]=sorted[i](j,t),X=x(k),Y=y+h*101;
          const emphasis=median&&t===1&&(k===1||k===2);
          dot(ctx,X,Y,41,emphasis?"#f6ce77":"#fff7dd",ink,2.4);
          word(ctx,["Mo","Di","Mi","Do"][j],X,Y-15,ink,23);
          word(ctx,String(v),X,Y+15,red,33);
        }
        group(ctx,{opacity:u},()=>{
          const s=stats[i];
          if(median){
            const [a,b]=s.sorted.slice(1,3);
            word(ctx,"("+a+" + "+b+") : 2 = "+decimal(s.median)+" min",456,y+63,red,29,418);
          }else{
            const sum=values.reduce((a,b)=>a+b,0);
            word(ctx,sum+" min : 4 = "+s.mean+" min",457,y+63,red,30,421);
          }
        });
      }
    }});
}
function bars(restore){
  const cut="Die Balken für die Mittelwerte von 12 und 14 Minuten beginnen bei 10. Die Skala endet bei 16 Minuten.";
  return reveal({duration:5.7,paper:"linen",alt:cut,
    explain:restore?"Die neue Skala beginnt bei null. Der zweite Balken ist nur zwei Minuten länger.":
      "Die sichtbaren Längen reichen von 10 bis 12 und von 10 bis 14. Die zweite sichtbare Länge ist doppelt so groß wie die erste.",
    paint({ctx,m,model}){
      const t=model.show?m.range(.6,4.35):0,min=restore?10*(1-t):10;
      const X=n=>159+512*(n-min)/(16-min);
      word(ctx,"Mittlere Zeit in Minuten",380,39,ink,34);
      for(let j=0;j<=16;j+=2){
        if(j<min)continue;
        const x=X(j);
        line(ctx,[[x,88],[x,276]],j===min?ink:"#153e3359",j===min?3.4:2);
        if(!restore||t===1||j>=10)word(ctx,String(j),x,302,ink,30);
      }
      if(min>0)for(const x of [140,149])line(ctx,[[x-3,274],[x+5,257]],red,3.8);
      for(const [i,s] of stats.entries()){
        const y=126+i*102,v=s.mean,x=X(v);
        word(ctx,"Woche "+(i+1),76,y,ink,29,126);
        box(ctx,X(min),y-27,x-X(min),54,i?"#a04428":"#1c6855",3,ink);
        word(ctx,String(v)+" min",x-66,y,"#fff9e6",30,119);
        if(t>0&&!restore)group(ctx,{opacity:t},()=>{
          word(ctx,"nur "+(v-10)+" min",x+91,y,red,30,167);
        });
      }
      if(restore&&t>0){
        line(ctx,[[159,88],[159,276]],ink,3.4);
        for(const y of [126,228])for(let i=1;i<10;i+=2){
          const x=X(i);
          if(x>159&&x<X(12)-128)line(ctx,[[x,y-24],[x,y+24]],"#fff7d4a0",2.4);
        }
      }
      word(ctx,restore&&t===1?"Ganze Zeiten ab null":"Vergleiche die Startmarke",380,363,red,32);
    }});
}
const minutes=(key,label,value,wrong)=>number(key,label,value,{unit:"min",wrong});
exercise({decoration:false,steps:[
  {title:"Die Zeit für einen Weg",tag:"Zeiten",
    question:"Sam hat in beiden Wochen von Montag bis Donnerstag die Gehzeit zur Schule in Minuten notiert. Wie viele Minuten dauerte der Weg im arithmetischen Mittel in jeder Woche?",
    widget:lists(false),fields:stats.map((s,i)=>minutes("m"+i,"Mittelwert in Woche "+(i+1),s.mean,
      "Addiere alle vier Gehzeiten in dieser Reihe und teile die Summe durch vier.")),
    hint:"Vier gemessene Tage gehören zu jeder Reihe. Die beiden Wochen rechnest du getrennt aus.",
    solution:"Für Woche 1 ergeben sich 48 min : 4 = 12 min. In Woche 2 sind es 56 min : 4 = 14 min. Sam braucht im Mittel zwei Minuten länger."},
  {title:"Bei vier Zeiten gibt es zwei mittlere",tag:"Median",
    question:"Sortiere die vier Werte jeder Woche. Für den Median bei einer geraden Anzahl nimmst du den Mittelwert nur der beiden mittleren Werte. Bestimme beide Mediane in Minuten.",
    widget:lists(true),fields:stats.map((s,i)=>minutes("d"+i,"Median in Woche "+(i+1),s.median,
      i?"Nimm nach dem Sortieren die Plätze zwei und drei. Auch zwei gleiche Messwerte behalten beide Plätze.":"Die beiden Werte von 11 Minuten zählen einzeln. Auf welche zwei Zeiten zeigen die mittleren Plätze?")),
    hint:"Schreibe die Zeiten jeder Reihe auf vier Zettel. Ordne sie und drehe nur den ersten und letzten um. Dazwischen bleiben zwei Zettel.",
    solution:"11, 11, 12, 14 ergeben in der Mitte (11 + 12) : 2 = 11,5 min. Bei 11, 13, 16, 16 ist der Median (13 + 16) : 2 = 14,5 min. Eine halbe Minute sind 30 Sekunden."},
  {title:"Wo fangen die Balken an?",tag:"Ausschnitt",
    question:"Die Zeitung zeigt die Mittelwerte 12 und 14 Minuten. Lies die Skala. Wie vielen Minuten entspricht jeweils nur der sichtbare Teil des Balkens? Wie oft passt der erste sichtbare Balken in den zweiten?",
    widget:bars(false),fields:[
      minutes("a","Sichtbar in Woche 1",2,"Beginne bei 10. Wie weit ist es von dort bis zur 12?"),
      minutes("b","Sichtbar in Woche 2",4,"Ziehe auch hier die fehlenden zehn Minuten ab."),
      number("factor","Verhältnis der sichtbaren Längen",2,{wrong:"Teile die sichtbare Länge des zweiten Balkens durch die des ersten."})],
    hint:"Die Skala links beginnt bei zehn Minuten. Die vorderen zehn Minuten beider Balken fehlen im Druck.",
    solution:"Wir sehen von 10 bis 12 nur 2 Minuten und von 10 bis 14 nur 4 Minuten. Im Ausschnitt ist der zweite Balken doppelt so lang. Das erklärt den Eindruck der Redaktion."},
  {title:"Die Bildunterschrift für morgen",tag:"Redaktion",
    question:"Soll die Zeitung schreiben, dass Sams Schulweg jetzt doppelt so lange dauert? Gib an, wo ganze Balken beginnen sollten. Schreibe einen Satz mit dem wirklichen Unterschied und erkläre, was das Bild irreführend macht.",
    widget:bars(true),fields:[
      choice("start","Für ganze Zeiten beginne ich bei",{a:"0 Minuten",b:"10 Minuten",c:"11 Minuten"},"a",
        {wrong:"Bei welcher Startmarke ist ein Balken für 12 Minuten auch wirklich zwölf Minuten lang?"}),
      minutes("gap","Unterschied der Mittelwerte",2,"Vergleiche die Werte 12 und 14 direkt."),
      writing("caption","Meine Bildunterschrift und Begründung")],
    criteria:["Ich beziehe mich auf Sams vier gemessene Tage je Woche und nenne die beiden Mittelwerte.","Ich nenne den Unterschied und prüfe, was doppelt so lange wirklich wäre.","Ich erkläre, welche zehn Minuten in der Abbildung fehlten."],
    hint:"Verdopple zuerst den vollständigen Wert von 12 Minuten. Vergleiche diese Zahl mit 14 Minuten.",
    solution:"Auf den vier gemessenen Wegen pro Woche stieg Sams mittlere Zeit von 12 auf 14 Minuten, also um 2 Minuten. Doppelt so lang wären 24 Minuten. Die Grafik ab 10 zeigt nur die Reste von 2 und 4 Minuten. Ich würde die ganzen Balken ab null drucken."}
],ending:"Die Zahl am rechten Rand und die gezeichnete Länge beantworten nur bei einem Start bei null dieselbe Frage. Prüfe auch, welche Mitte der Text meint."});
