import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { timeJump } from "../../shared/math/scenes/time-jump.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { letterDesk } from "../../shared/math/material/letter.js";
import { token } from "../../shared/math/material/coin.js";
import { ruler } from "../../shared/math/view/lengths.js";
import { box,label,line,group } from "../../shared/math/view/draw.js";

const gauge=brassRule(0,40,{major:5,minor:5,width:635}),desk=letterDesk();
const span=reveal({requireAnswer:true,duration:3.9,
  alt:"Zwei Handspannen von je 18 cm nebeneinander und eine Skala von 0 bis 40 cm.",
  explain:"Die Schätzung liegt bei 36 cm. Die Länge lässt sich erst durch Messen sichern.",
  paint({ctx,p,m}){
    for(let i=0;i<2;i++)ruler(ctx,p,{x:380+gauge.x(i*18),y:68,value:18,unit:635/40,text:"18 cm",fill:i?p.soft:p.glow});
    gauge.paint(ctx,380,229,m.t===0?undefined:36*m.range(.22,2.52),{readout:m.t>=2.52?"etwa 36 cm":"cm"});
  }});
const bag=reveal({requireAnswer:true,duration:3.8,
  alt:"Eine Packliste mit 650 Gramm, einem Kilogramm und 250 Gramm sowie 760 Gramm. Grenze 3 Kilogramm.",
  explain:"650 Gramm plus 1 250 Gramm plus 760 Gramm ergeben 2 660 Gramm. Bis 3 000 Gramm bleiben 340 Gramm.",
  paint({ctx,m}){
    desk(ctx,{title:"Packliste",code:m.t<1?"bis 3 kg":"bis 3 000 g",angle:0,
      lines:["Rucksack     650 g",m.t<1.6?"Flasche     1 kg 250 g":"Flasche     1 250 g","Bücher     760 g"],
      foot:m.t>2.3?"2 660 g + 340 g = 3 000 g":"Wie viel passt noch hinein?"});
  }});
const length=reveal({...unfold({alt:"Ein Kartenrohr endet bei 37 cm, das Fach bei 38 cm.",
  explain:"Bis zum Ende des Fachs bleibt ein Zentimeter, also zehn Millimeter.",
  start:"1 cm = 10 mm",finish:"380 mm − 370 mm = 10 mm",body:250,
  draw({ctx,p,progress}){
    for(const [i,n] of [37,38].entries()){
      const y=76+99*i;
      ruler(ctx,p,{x:70,y,value:n,unit:16,text:(i?"Fach   ":"Karte   ")+
        (progress===1?n*10+" mm":n+" cm"),fill:i?p.soft:p.glow});
      group(ctx,{opacity:progress},()=>line(ctx,[[70+n*16,y-37],[70+n*16,y+37]],p.mark,5));
    }
  }}),requireAnswer:true});
const fare=reveal({...unfold({alt:"Eine Fahrt kostet zwei Euro und fünfundsiebzig Cent. Du gibst drei Euro.",
  explain:"Von 300 Cent gehen 275 Cent ab. 25 Cent erhältst du zurück.",
  start:"3 € = 300 ct",finish:"300 ct − 275 ct = 25 ct",
  draw({ctx,p,progress}){
    box(ctx,44,30,672,183,p.soft,17);
    for(const [i,v] of [2,50,20,5].entries()){
      const x=140+160*i;
      token(ctx,x,101,53,{text:!i&&progress===1?200:v,silver:i>0});
      label(ctx,i||progress===1?"Cent":"Euro",x,185,{color:p.ink,size:28,max:143});
    }
  }}),requireAnswer:true});

exercise({decoration:false,steps:[
  {title:"Erst die Hand, dann das Maßband",tag:"Schätzen",
    question:"Spreize Daumen und kleinen Finger. Der Abstand der Spitzen ist deine Handspanne. Linas Spanne misst 18 cm. Sie schätzt die Kartenrolle auf zwei Spannen. Das Fach ist 38 cm lang. Welche Schätzung und welche Entscheidung passen?",
    fields:[numeral("estimate","Etwa",36,{unit:"cm",wrong:"Lina legt ihre 18 cm lange Spanne zweimal an."}),
      choice("real","Vor dem Einpacken",{fits:"Die Karte passt sicher.",check:"Es sieht knapp aus. Ich messe nach.",long:"Zwei Spannen sind sicher länger als das Fach."},"check",{wrong:"Eine Handspanne ist ein grobes Maß. Wie sicher sind zwei Zentimeter Unterschied?"})],
    widget:span,hint:"Verdopple 18. Eine Schätzung kann auch ein paar Zentimeter danebenliegen.",
    solution:"2 · 18 cm = 36 cm. Das spricht dafür, dass es klappt. Bei nur etwa 2 cm Spielraum lohnt das Nachmessen. Deine eigene Hand kann eine andere Spanne haben."},
  {title:"Ein einziger Großbuchstabe",tag:"Länge",
    question:"Mit dem Maßband sind es 37 cm. Schreibe die Länge in Millimetern. Welche Aufschrift passt auf das Etikett?",
    fields:[numeral("length","Länge",370,{unit:"mm",wrong:"In jeden Zentimeter passen zehn Millimeter. Die Zahl der kleinen Einheiten wird größer."}),
      choice("case","Einheitenzeichen für Millimeter",{large:"Mm",small:"mm",km:"km"},"small",{wrong:"Das kleine m vor dem Meter steht für ein Tausendstel. Ein großes M steht für eine Million."})],
    widget:length,hint:"1 m = 100 cm = 1 000 mm. Die Vorsilbe Milli schreibt man im Einheitenzeichen klein.",
    solution:"Die 370 mm passen in 380 mm. Ein Millimeter ist der tausendste Teil eines Meters. 1 Mm ist ein Megameter, also 1 000 000 m oder 1 000 km."},
  {title:"Das Limit der Gepäckwaage",tag:"Masse",
    question:"Für das Gepäckfach gilt eine Grenze von 3 kg. Addiere nur die drei Posten auf dem Zettel. Wie viele Gramm bleiben noch frei?",
    fields:[numeral("mass","Masse zusammen",2660,{unit:"g",wrong:"1 kg 250 g sind 1 250 g. Addiere den leeren Rucksack und die Bücher dazu."}),
      numeral("remaining","Noch frei",340,{unit:"g",wrong:"Die drei Kilogramm sind die Grenze. Ergänze deine Summe bis 3 000 g."})],
    widget:bag,hint:"1 kg = 1 000 g. Rechne alle drei Angaben in derselben Einheit zusammen.",
    solution:"650 + 1 250 + 760 = 2 660. Mit 340 g mehr wären es 3 000 g. Diese Tausenderschritte gibt es auch bei 1 g = 1 000 mg und 1 t = 1 000 kg."},
  {title:"Über die volle Stunde",tag:"Zeit",
    question:"Lina geht um 14:38 Uhr los und braucht 37 Minuten bis zum Anleger. Wann kommt sie an? Gib die Uhrzeit im 24-Stunden-Format ein.",
    fields:[numeral("hour","Stunde",15,{wrong:"Reichen die 37 Minuten bis zur nächsten vollen Stunde?"}),
      numeral("minute","Minute",15,{wrong:v=>+v>=60?"Bei 60 Minuten beginnt schon die nächste Stunde.":"Wie viele Minuten von den 37 sind nach 15 Uhr noch übrig?"})],
    widget:reveal(timeJump(14*60+38,37)),hint:"Von 14:38 Uhr bis 15:00 Uhr vergehen 22 Minuten.",
    solution:"37 − 22 = 15. Lina erreicht den Anleger um 15:15 Uhr. Eine Stunde hat 60 Minuten, eine Minute 60 Sekunden und ein Tag 24 Stunden."},
  {title:"Kleingeld für die Fähre",tag:"Geld",
    question:"Die Fahrt kostet 2 Euro und 75 Cent. Du zahlst mit 3 Euro. Rechne den Preis in Cent um und bestimme das Rückgeld.",
    fields:[numeral("price","Fahrpreis",275,{unit:"ct",wrong:"Ein Euro ist genau 100 Cent wert."}),
      numeral("change","Zurück",25,{unit:"ct",wrong:"Ergänze vom Fahrpreis bis 300 Cent. Vergiss die zwei ganzen Euro nicht."})],
    widget:fare,hint:"Zähle von 75 Cent bis zum nächsten vollen Euro.",
    solution:"2 € und 75 ct sind 275 ct. Zurück bekommst du 25 ct. Zur Probe müssen Preis und Rückgeld zusammen wieder 3 € ergeben."}
],ending:"Hänge die Einheit an deine Antwort. 25 Gramm, 25 Cent und 25 Minuten lösen ganz verschiedene Probleme."});
