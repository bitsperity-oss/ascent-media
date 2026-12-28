import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { fieldBook } from "../../shared/math/material/field-book.js";
import { daisyMeadow } from "../../shared/math/models/quadrats.js";
import { frequency } from "../../shared/math/models/outcomes.js";
import { tally } from "../../shared/math/view/tally.js";
import { box,line,group,label,trace } from "../../shared/math/view/draw.js";

const book=fieldBook({seed:687}),ink="#133e38",red="#8a341a",honey="#efd590";
const {sample,values,total}=daisyMeadow().every(3,0);
const counts=frequency(values,x=>x);
const stamp=(ctx,s,x,y,color=ink,size=33,max=518)=>label(ctx,s,x,y,{size,color,max});
function head(ctx,text){
  book(ctx);stamp(ctx,text,411,58,ink,35);
  line(ctx,[[148,89],[676,89]],ink,2.1);
}
function report(ctx,m,show){
  head(ctx,"Meldungen der Gruppen");
  for(const [i,n] of [0,1,2,2,3,4,5].entries()){
    const x=213+131*(i%4),y=i<4?159:287;
    const mark=show&&[2,3,6].includes(i)?m.range(i===6?2.16:.34,i===6?3.9:1.75):0;
    box(ctx,x-56,y-55,112,110,"#fff9e7",6,"#856640");
    group(ctx,{opacity:mark},()=>box(ctx,x-55,y-54,110,108,honey,6));
    stamp(ctx,sample[n].name,x,y-22);
    line(ctx,[[x-41,y+1],[x+41,y+1]],"#705c44",1.4);
    stamp(ctx,i===6?"?":String(values[n]),x,y+29,i===6?red:ink,37);
    if(i===3)line(ctx,trace([[x-46,y+42],[x+46,y-44]],mark),red,5);
  }
  stamp(ctx,"? = offen",606,287,red,28,119);
}
function list(ctx){
  for(const [i,p] of sample.entries()){
    const x=191+i*88;
    stamp(ctx,p.name,x,123);
    stamp(ctx,String(values[i]),x,174,red,39);
  }
  line(ctx,[[148,200],[676,200]],ink,1.9);
}
function marks(ctx,m,show){
  head(ctx,"Urliste   ·   Blütenköpfe");
  list(ctx);
  const t=show?m.range(.38,3.8):0;
  tally(ctx,410,253,total,{gap:27,h:50,cross:red,weight:5.7});
  if(t>0)for(let i=0;i<3;i++){
    const x=233+154*i;
    line(ctx,trace([[x,290],[x,302],[x+(i===2?39:101),302],[x+(i===2?39:101),290]],
      Math.min(1,Math.max(0,3*t-i))),red,3);
    group(ctx,{opacity:m.stagger(i,1,.65,.82)},()=>stamp(ctx,i===2?"2":"5",x+(i===2?20:50),334,red,34));
  }
}
function table(ctx,m,show,filled){
  head(ctx,"Wie viele Felder?");
  if(filled&&show){
    const t=m.range(.25,1.14);
    group(ctx,{opacity:1-t},()=>list(ctx));
    group(ctx,{opacity:t},()=>stamp(ctx,"1 + 0 + 3 + 2 = 6 Felder",410,122));
    group(ctx,{opacity:m.range(1.69,3.8)},()=>stamp(ctx,"0 · 1 + 1 · 0 + 2 · 3 + 3 · 2 = 12 Köpfe",410,173,red,30));
  }else list(ctx);
  for(let i=0;i<4;i++){
    const x=319+98*i,n=counts.get(i)??0;
    if(i===0){stamp(ctx,"Köpfe",211,233,ink,30);stamp(ctx,"Felder",211,332,ink,30);}
    stamp(ctx,String(i),x,233,red);
    const t=show?m.stagger(i,.81,.21,1):0;
    if(filled||t>0)tally(ctx,x,280,n,{shown:filled?n:n*t,h:29});
    stamp(ctx,filled||t===1?String(n):"?",x,332,ink);
  }
}
function compare(ctx,m,show){
  head(ctx,"Sechs Zahlen in beiden Listen");
  for(let i=0;i<2;i++){
    const order=i?[0,1,2,3,4,5]:[0,1,2,2,3,4];
    const y=126+i*133;
    for(const [j,n] of order.entries()){
      const x=191+j*88;
      if(show&&(i?j===5:j===3))group(ctx,{opacity:m.stagger(i,1.27,.32,.94)},()=>{
        box(ctx,x-35,y-26,70,100,honey,4);
      });
      stamp(ctx,sample[n].name,x,y);
      stamp(ctx,String(values[n]),x,y+49,red,37);
    }
    if(!i)line(ctx,[[148,218],[676,218]],"#674e37",2);
  }
  if(show)group(ctx,{opacity:m.range(3.12,4.2)},()=>stamp(ctx,"B1 doppelt   ·   C4 fehlt oben",411,351,red,29));
}
const raw="Die Urliste ergibt in der Reihenfolge A1, A4, B1, B4, C1, C4 die Werte 3, 0, 2, 3, 2, 2.";
function sheet(alt,explain,draw){
  return reveal({duration:4.7,alt,explain,paint({ctx,m,model}){draw(ctx,m,model.show);}});
}
exercise({decoration:false,steps:[
  {title:"Ist jede Meldung da?",tag:"Eingang",
    question:"Die sechs Felder heißen A1, A4, B1, B4, C1 und C4. Ein Fragezeichen bedeutet, dass die Gruppe noch nicht geantwortet hat. Welches Feld wurde zweimal gemeldet? Wie gehst du mit A4 und C4 um?",
    widget:sheet("A1 meldet 3, A4 meldet 0, B1 meldet 2 und noch einmal 2, B4 meldet 3, C1 meldet 2. Bei C4 steht ein Fragezeichen.",
      "B1 wurde zweimal gemeldet. A4 ist leer, C4 ist noch offen.",report),
    fields:[
      choice("copy","Doppelte Meldung",{a:"A1 mit 3",b:"B1 mit 2",c:"C1 mit 2"},"b",{wrong:"Zwei Felder dürfen dieselbe Anzahl haben. Suche denselben Feldnamen zweimal."}),
      choice("missing","Die Null und die Lücke",{x:"A4 und C4 sind leer.",y:"A4 ist leer. Bei C4 frage ich nach.",z:"Ich streiche A4 und C4."},"y",
        {wrong:"Bei einer Null hat jemand nachgesehen. Kannst du das auch beim Fragezeichen sagen?"})],
    hint:"Gehe die Feldnamen einzeln durch. Lege zu jedem genau eine Antwort.",
    solution:"B1 hat zweimal denselben Wert gemeldet. Wir übernehmen ihn einmal. In A4 hat die Gruppe gezählt und null gefunden. Den Wert von C4 kennen wir noch nicht."},
  {title:"Ein Strich für jeden Kopf",tag:"Striche",
    question:"C4 meldet zwei Köpfe. Oben siehst du die Urliste, also die einzelnen Beobachtungen in ihrer Reihenfolge. Darunter steht ein Strich für jeden Kopf. Jeder fünfte Strich geht quer. Wie viele vollständige Fünfergruppen und wie viele Köpfe zählst du?",
    widget:sheet(raw+" Darunter stehen vier Striche mit einem Querstrich, dann dieselbe Gruppe noch einmal und zwei einzelne.",
      "Zwei Fünfergruppen und zwei einzelne Striche ergeben zwölf Blütenköpfe.",marks),
    fields:[
      number("five","Ganze Fünfergruppen",2,{wrong:"Eine Gruppe besteht aus vier stehenden Strichen und genau einem Querstrich."}),
      number("heads","Köpfe insgesamt",total,{wrong:v=>v==="10"?"Auch jeder schräge Strich steht für einen Kopf.":"Zähle fünf pro Gruppe und dann die einzelnen Striche."})],
    hint:"Vergleiche die Summe der sechs Werte oben mit der Zahl der Striche unten.",
    solution:"Die Strichliste zeigt 5 + 5 + 2 = 12 Köpfe. Die Urliste liefert 3 + 0 + 2 + 3 + 2 + 2 = 12. Damit passen die Summen zusammen."},
  {title:"Jetzt zählen wir Felder",tag:"Tabelle",
    question:"Wie häufig kommt jede Zahl in der Urliste vor? Ein Strich steht jetzt für ein Feld. Ergänze die Anzahl der Felder zu jedem Wert, auch wenn dieser nie vorkommt.",
    widget:sheet(raw+" Trage in der Tabelle zu null, einem, zwei und drei Köpfen die Zahl der Felder ein.",
      "Unter den Kopfzahlen 0, 1, 2, 3 stehen die Feldzahlen 1, 0, 3, 2.",table),
    fields:[0,1,2,3].map(i=>number("f"+i,i===1?"Felder mit einem Kopf":"Felder mit "+i+" Köpfen",counts.get(i)??0,
      {wrong:["Ein leeres Feld zählt als Feld. Wo steht eine Null?","Suche eine einzelne Eins in der Liste. Falls sie fehlt, trägst du null ein.","Wie oft steht oben die Zahl 2? Jeder dieser Einträge steht für ein Feld.","Zähle die Dreien in der Liste. Wie viele Felder haben diesen Wert?"][i]})),
    hint:"Gehe die sechs Werte nacheinander durch. Setze für jeden einen Strich unter seine Kopfzahl.",
    solution:"Ein Feld ist leer, keines trägt nur einen Kopf. In drei Feldern stehen je zwei, in zwei Feldern je drei. Die absoluten Häufigkeiten 1, 0, 3, 2 zählen die sechs Felder."},
  {title:"Zwei verschiedene Summen",tag:"Probe",
    question:"Wie viele Felder enthält die Häufigkeitstabelle insgesamt? Wie viele Blütenköpfe sind das zusammen? Prüfe deine Rechnung mit der Urliste.",
    widget:sheet(raw+" Für 0, 1, 2 und 3 Köpfe stehen unten die Häufigkeiten 1, 0, 3 und 2.",
      "Die vier Häufigkeiten ergeben sechs Felder. Drei Zweierfelder und zwei Dreierfelder tragen zwölf Köpfe.",(ctx,m,s)=>table(ctx,m,s,true)),
    fields:[
      number("plots","Felder insgesamt",sample.length,{wrong:"Addiere die Zahlen der unteren Zeile. Auch das leere Feld gehört dazu."}),
      number("count","Köpfe insgesamt",total,{wrong:"Drei Felder mit je zwei Köpfen tragen zusammen sechs. Wie viele kommen aus den anderen Feldern dazu?"})],
    hint:"Für die Zahl der Köpfe multiplizierst du in jeder Spalte Kopfzahl mit Feldzahl. Addiere dann die Produkte.",
    solution:"Wir zählen 1 + 0 + 3 + 2 = 6 Felder. Auf ihnen stehen 0 · 1 + 1 · 0 + 2 · 3 + 3 · 2 = 12 Köpfe."},
  {title:"Kann die Probe täuschen?",tag:"Kontrolle",
    question:"Oben stehen die sechs Zahlen vom Anfang, unten die sechs geprüften Meldungen. Beide Summen sind zwölf. Weshalb zeigt die Summe den Fehler diesmal nicht?",
    widget:sheet("Oben A1, A4, B1, B1, B4, C1 mit 3, 0, 2, 2, 3, 2. Unten A1, A4, B1, B4, C1, C4 mit 3, 0, 2, 3, 2, 2.",
      "In der oberen Liste steht statt des Feldes C4 ein zweites Mal B1. Beide tragen zwei Köpfe.",compare),
    fields:[choice("why","Meine Erklärung",{a:"Sechs Zahlen reichen immer als Beleg.",b:"Die Null von A4 hat die Lücke gefüllt.",c:"Der doppelte Wert von B1 war genauso groß wie der fehlende von C4."},"c",
      {wrong:"Vergleiche die Feldnamen und schau nach, wie viele Köpfe B1 und C4 gemeldet haben."})],
    hint:"Streiche auf beiden Listen die Feldnamen, die genau einmal vorkommen und zueinander passen.",
    solution:"B1 und C4 melden beide zwei Köpfe. Ein doppeltes B1 kann also das fehlende C4 in der Summe verdecken. Erst der Vergleich der Feldnamen deckt den Fehler auf."}
],ending:"Zu jeder Zahl gehört die Frage, was gezählt wurde. Prüfe zuerst, ob jedes Feld genau einmal vorkommt. Die Summe ist eine zweite Kontrolle."});
