import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { shareGrid } from "../../shared/math/tasks/share-grid.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { leafCounts,leafKinds,leafStrip } from "../../shared/math/scenes/leaf-graphs.js";
import { countParts } from "../../shared/math/models/count-parts.js";
import { copyShares } from "../../shared/math/models/share-formula.js";
import { label,box,line,group,arrow } from "../../shared/math/view/draw.js";
import { fieldBook } from "../../shared/math/material/field-book.js";

const book=fieldBook({seed:348});
const ink="#133c35",red="#8a341a";
const sheet={labels:leafKinds,counts:leafCounts};
const failed=copyShares("=B2/B5",leafCounts);
function word(ctx,s,x,y,color=ink,size=32,max=584){
  label(ctx,s,x,y,{size,color,max});
}
function shifted({ctx,m,model}){
  book(ctx);
  word(ctx,"Formel nach unten kopieren",412,59,ink,34,518);
  line(ctx,[[151,89],[679,89]],ink,2.4);
  const a=model.show?m.range(.42,2.48):0;
  for(let i=0;i<2;i++){
    const y=140+i*136,x=225;
    box(ctx,153,y-33,107,66,ink,6);
    word(ctx,"C"+(2+i),206,y,"#fff8dc");
    word(ctx,i&&a<1?"?":failed.rows[i].formula,x+168,y,ink,37);
    word(ctx,a<1?"?":i?"B6 leer":"60 %",586,y,red,33,151);
  }
  if(a>0)for(let i=0;i<2;i++){
    const x=381+55*i;
    arrow(ctx,[x,171],[x,171+69*a],i?red:ink,4.2,12);
  }
  if(a===1)word(ctx,"Der Nenner rutscht unter die Summe.",413,341,red,29,523);
}
function ratio(ctx,q,title,y,old=false){
  const first=q.parts.map(v=>v.count);
  word(ctx,title,380,y-80,ink,31,687);
  leafStrip(ctx,first,{x:61,y:y-12,w:638,h:55,labels:false,ticks:q.n<=25});
  const names=q.parts.map(v=>leafKinds[v.i]+" "+v.count);
  word(ctx,names.join("      "),380,y+72,old?ink:red,30,649);
}
function changed({ctx,model,m}){
  const next=countParts([11,5,4]);
  const x=model.show?m.range(.34,3.8):0;
  word(ctx,"Ein Blatt wechselt das Fach",380,45,ink,36);
  word(ctx,"Grün   12      Gelb   5      Rot   3",380,106);
  leafStrip(ctx,leafCounts,{y:136,h:48,labels:false});
  leafStrip(ctx,next.parts.map(p=>p.count),{y:241,h:48,labels:false});
  word(ctx,"Grün   11      Gelb   5      Rot   4",380,328);
  if(x>0)group(ctx,{opacity:x},()=>{
    arrow(ctx,[427,190],[427,233],red,3.8,11);
    arrow(ctx,[587,190],[587,233],red,3.8,11);
    word(ctx,"55 %      +      25 %      +      20 %      =      100 %",380,375,red,29);
  });
}
const rate=(id,title,value,wrong)=>number(id,title,value,{unit:"%",wrong});
exercise({decoration:false,steps:[
  {title:"Eine Formel für die Summe",tag:"Summe",
    question:"Die Buchstaben oben nennen die Spalten, die Zahlen links die Zeilen. In B2 stehen 12 grüne Blätter. Addiere in B5 die Zellen B2, B3 und B4. Schreibe eine Formel mit = und Pluszeichen oder nutze SUMME. Wähle „Summe bilden“.",
    ...shareGrid(sheet),
    fields:[number("sum","Gesamtzahl der Blätter",20,{wrong:"Addiere 12, 5 und 3. Jede Farbe zählt einmal."})],
    hint:"Zum Addieren zweier Zellen schreibst du zum Beispiel =B2+B3. Hänge die dritte an. Der Doppelpunkt in SUMME bezeichnet einen Bereich.",
    solution:"=B2+B3+B4 ergibt 20. Kürzer geht es mit =SUMME(B2:B4). Der Bereich beginnt bei B2 und endet einschließlich B4. Ändert sich eine Anzahl, wird die Summe neu berechnet."},
  {title:"Warum geht die Kopie schief?",tag:"Kopie",
    question:"In C2 teilen wir mit =B2/B5 die Zahl der grünen Blätter durch die Summe. Die Spalte ist als Prozent formatiert. Was zeigt C2 bei 12 von 20? Beim Kopieren nach unten gehen beide Zeilennummern um eins weiter. Auf welche Zelle greift der Nenner in C3 jetzt zu?",
    widget:reveal({duration:3.85,alt:"C2 enthält =B2/B5 bei 12 von 20 Blättern. Gesucht ist die Kopie in C3.",
      explain:"C3 enthält =B3/B6. Unter der Summe in B5 ist B6 leer. Es fehlt eine gültige Gesamtzahl.",paint:shifted}),
    fields:[rate("green","C2 für Grün",60,"Teile zwölf durch zwanzig. Im Prozentformat steht 0,6 für 60 %."),
      choice("cell","Nenner der Kopie",{a:"B3",b:"B5",c:"B6"},"c",{wrong:"Auch die 5 hinter dem Schrägstrich wandert beim Kopieren zunächst eine Zeile tiefer."})],
    hint:"Die Kopie hat denselben Abstand zu ihren Bezugszellen. B3 liegt eine Zeile unter B2. Was liegt eine Zeile unter B5?",
    solution:"Die erste Zeile liefert 12 : 20 = 0,6, angezeigt als 60 %. In der Kopie steht =B3/B6. B3 passt zu Gelb. B6 liegt unter der Summe und ist leer. Teilen durch eine leere Zelle ergibt hier keinen gültigen Anteil."},
  {title:"Halte nur die Summe fest",tag:"Bezug",
    question:"Ein Dollarzeichen vor der Zeilennummer hält diese Zeile beim Kopieren fest. Verbessere =B2/B5 in C2 und wähle „Nach unten ausfüllen“. Die Farbe soll wechseln, die Summe in B5 soll bleiben. Wie viel Prozent erscheinen dann für Rot?",
    ...shareGrid({...sheet,copy:true}),
    fields:[rate("red","C4 für Rot",15,"Teile die drei roten durch alle zwanzig Blätter. Die Tabelle zeigt das Ergebnis als Prozentsatz.")],
    hint:"B$7 würde beim Herunterkopieren in Zeile 7 bleiben. Bei uns steht die Summe in Zeile 5. Für die Zelle links vom Schrägstrich ist ein Zeilenwechsel erwünscht.",
    solution:"Mit =B2/B$5 entstehen =B3/B$5 und =B4/B$5. Auch =B2/$B$5 klappt. Dort bleibt zusätzlich die Spalte B fest. C2 bis C4 zeigen 60 %, 25 % und 15 %. Die Anteile ergänzen sich zu 100 %."},
  {title:"Ein Blatt war falsch eingeordnet",tag:"Wechsel",
    question:"Ein rotes Blatt war bei Grün einsortiert. Wir tragen für Grün 11 und für Rot 4 ein. Die 5 gelben bleiben. Wie ändert sich die Summe B5? Welche Prozente zeigen C2 und C4?",
    widget:reveal({duration:4.3,alt:"Oben 12, 5 und 3 Blätter. Unten 11, 5 und 4. Beide Streifen sind gleich lang.",
      explain:"Beide Grenzen wandern genau ein Blatt nach links. Gelb behält seine Breite. Die Anteile sind jetzt 55, 25 und 20 Prozent.",paint:changed}),
    fields:[number("sum","B5 nach dem Umordnen",20,{wrong:"Wir nehmen ein Blatt bei Grün weg und geben es zu Rot. Keines verlässt die Sammlung."}),
      rate("green","Anteil Grün",55,"Ein Blatt entspricht weiterhin 5 %. Ziehe diese 5 Prozentpunkte vom alten Anteil ab."),
      rate("red","Anteil Rot",20,"Vier von zwanzig ist ein Fünftel. Wie viele von hundert wären es?")],
    hint:"Ein Blatt hat die Farbe in der Liste gewechselt. Es ist kein neues hinzugekommen.",
    solution:"11 + 5 + 4 ergibt wieder 20. Der grüne Anteil sinkt von 60 % auf 55 %. Der rote Anteil steigt von 15 % auf 20 %. Gelb bleibt bei 25 %."},
  {title:"Fünf neue Fundstücke",tag:"Zuwachs",
    question:"Eine zweite Gruppe beginnt mit den ursprünglichen 12 grünen, 5 gelben und 3 roten Blättern. Sie findet fünf weitere rote. Stelle B4 auf die neue Anzahl. Beobachte den Streifen. Wie viel Prozent sind jetzt grün und rot? Erkläre den kürzeren grünen Teil.",
    widget:afterAnswer(pointer,{min:1,max:10,start:3,key:"b4",label:"Anzahl in B4",pick:false,duration:3.4,
      alt:"Die ursprüngliche Sammlung enthält zwanzig Blätter. Die Anzahl roter Blätter der zweiten Sammlung lässt sich ändern.",
      describe:v=>"B4 · "+v+" rot   ·   B5 = "+(17+v),
      paint({ctx,m,model}){
        const q=countParts([12,5,model.pos]);
        ratio(ctx,countParts(leafCounts),"Anfang   ·   20 Blätter",111,true);
        ratio(ctx,q,"Zweite Sammlung   ·   "+q.n+" Blätter",304);
        if(model.done)group(ctx,{opacity:m.range(.25,2.38)},()=>{
          for(const [v,y] of [[.6,111],[12/q.n,304]]){
            const x=61+638*v;
            arrow(ctx,[x,y-50],[x,y-14],ink,4.7,14);
          }
        });
      }}),
    validate:({b4=3})=>b4===8?null:"In B4 stehen schon drei rote Blätter. Füge noch fünf hinzu.",
    fields:[rate("green","Anteil Grün",48,"Der Zähler bleibt 12. Der neue Nenner ist 25. Erweitere mit vier."),
      rate("red","Anteil Rot",32,"Acht von fünfundzwanzig ergeben wie viele von hundert?"),
      choice("why","Grün wird kürzer, weil",{x:"weniger grüne Blätter da sind.",y:"dieselben zwölf durch eine größere Gesamtzahl geteilt werden."},"y",
        {wrong:"Vergleiche B2 vor und nach dem Fund. Welche Zahl hat sich im Nenner geändert?"})],
    hint:"Eine feste Adresse wie B$5 hält die Zeile fest. Die Zahl in der Zelle kann sich trotzdem ändern.",
    solution:"B4 enthält 8 und B5 jetzt 25. Grün fällt auf 12/25 = 48 %, Rot steigt auf 8/25 = 32 %. Auch Gelb fällt auf 20 %. Die Formel findet die neue Summe unter derselben Adresse B5."}
],ending:"Eine Zelle hat eine Adresse und einen Wert. Das Dollarzeichen hält beim Kopieren einen Teil der Adresse fest. Die Werte dürfen sich ändern und die ganze Rechnung bewegt sich mit."});
