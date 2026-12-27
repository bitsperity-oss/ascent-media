import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { ledger as editable } from "../../shared/math/tasks/ledger.js";
import { growthTerm } from "../../shared/math/tasks/growth-rule.js";
import { ledger,euros } from "../../shared/math/models/balance.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { token } from "../../shared/math/material/coin.js";
import { book } from "../../shared/math/view/book.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const rows=ledger({initial:500,rate:2,periods:3});
const cash=(id,name,amount,wrong)=>number(id,name,String(amount),{unit:"€",wrong});
const cells=rows.slice(0,2).map(({period,start,interest,value})=>[period,
  period===1?"500,00":cash("start","Anfang im zweiten Jahr",start,"Übernimm den Stand vom Ende des ersten Jahres."),
  cash("i"+period,"Zins im Jahr "+period,interest,"Rechne 0,02 mal den Betrag am Anfang dieses Jahres."),
  cash("v"+period,"Ende im Jahr "+period,value,"Addiere Anfangsguthaben und Zinsen dieses Jahres.")]);
exercise({decoration:false,lead:"Ein Rechenmodell. Anfangs liegen 500 € auf dem Konto. Jedes Jahr kommen am Jahresende 2 % des aktuellen Guthabens hinzu. Sämtliche Zinsen bleiben liegen. Es gibt keine weiteren Buchungen.",
 steps:[
 {tag:"Buchungen",title:"Zwei Jahresabschlüsse",question:"Fülle die Tabelle in Euro aus. Welcher Faktor führt vom Anfang eines Jahres zum Ende? Wie viel Zins ist in den beiden Jahren zusammen angefallen?",
  ...editable({caption:"Guthaben und Zinsen in €",columns:["Jahr","Anfang","Zins","Ende"],rows:cells}),
  fields:[number("q","Jahresfaktor","1,02",{wrong:"Du behältst 100 % und bekommst 2 % hinzu. Schreibe 102 % als Zahl."}),
   cash("total","Zinsen zusammen","20,20","Subtrahiere die anfänglichen 500 € vom letzten Stand.")],
  hint:"Berechne zuerst 2 % von 500 €. Addiere die Gutschrift. Dieser neue Betrag ist der Grundwert im zweiten Jahr.",
  solution:"Die erste Gutschrift beträgt 10 €. Das zweite Jahr beginnt mit 510 €. Davon sind 2 % genau 10,20 €. Am Ende liegen 520,20 € auf dem Konto, davon sind 20,20 € Zinsen. Der Jahresfaktor ist 1,02."},
 {tag:"Die Münze",title:"Woher kommen die zwanzig Cent?",question:"In einem zweiten Modell wird der Zins jedes Jahr ausgezahlt und unverzinst beiseitegelegt. Vergleiche nach zwei Jahren die Summe aus Konto und ausgezahltem Geld mit dem ersten Modell.",
  widget:reveal({paper:"clay",duration:4.7,alt:"Der zweite Winter beginnt mit dem ursprünglichen Guthaben von 500 Euro und der ersten Gutschrift von 10 Euro.",
   explain:"500 Euro ergeben 10 Euro Zinsen. Die ersten 10 Euro Zinsen bringen zusätzlich 20 Cent.",
   paint({ctx,p,m,model}){
     for(const [i,t] of ["500 €","10 €"].entries()){
       const x=202+i*351,c=i?p.mark:p.ink;
       label(ctx,i?"erste Gutschrift":"Startkapital",x,52,{color:c,size:29});
       box(ctx,x-117,86,234,77,c,15);
       label(ctx,t,x,125,{size:41,color:p.paper,face:"Fraunces"});
       const f=m.stagger(i,1.6,0,1.5);
       line(ctx,[[x,165],[x,165+95*f]],c,3.8);
       label(ctx,"2 %",x+47,216,{size:28,color:c});
       if(!model.show)label(ctx,"?",x,309,{size:41,color:c});
       group(ctx,{opacity:f},()=>token(ctx,x,315,62,{text:i?"20 ct":"10 €",silver:!i}));
     }
   }}),
  fields:[cash("paid","Konto und Auszahlungen zusammen",520,"Das zweite Konto behält 500 €. Jedes Jahr wandern 10 € in die Schublade."),
   number("cent","Vorsprung des ersten Modells",20,{unit:"ct",wrong:"Berechne den Unterschied in Euro und rechne in Cent um."}),
   choice("source","Ursprung des Unterschieds",{rate:"Im zweiten Jahr ist der Zinssatz gestiegen.",extra:"Die Gutschrift aus Jahr 1 wird in Jahr 2 selbst mit 2 % verzinst.",round:"Die zusätzlichen Cent entstehen durch Runden."},"extra",{wrong:"Der Zinssatz ändert sich nicht. Vergleiche die beiden Grundwerte in Jahr 2."})],
  hint:"Die Grundwerte unterscheiden sich in Jahr 2 um 10 €. Was sind 2 % dieses Unterschieds?",
  solution:"Mit Auszahlung haben wir 500 + 10 + 10 = 520 €. Ohne Auszahlung haben wir 520,20 €. Die 20 Cent sind 2 % von 10 €. Das ist Zins auf den Zins des ersten Jahres."},
 {tag:"Gesetz",title:"Beliebig viele Winter",question:"Stelle das Guthaben K(n) mit Zinseszins in Euro nach n vollen Jahren auf. Es wird intern ohne Rundung gerechnet. Verwende * und ^. Trage für den dritten Winter auch den exakten Wert und die Anzeige auf Cent ein.",
  paper:"linen",alt:"Zeitachse über drei Jahre. Das Guthaben startet bei 500 Euro. Zwischen den Jahren gilt der Faktor 1,02.",
  paint({ctx,p,model}){
    book(ctx,p,[["Jahre",0,1,2,3],["Konto","500 €","510 €","520,20 €",model.done?euros(rows[2].value):null]],
      {weights:[1,1,1,1.38,1.32],h:74,y:48,size:29});
    notation(ctx,p,model.done?["K(n)","=",500,"·",pow("1,02","n")]:["K(n + 1)","=","1,02","·","K(n)"],380,302,{size:41,width:661});
  },
  fields:[growthTerm("rule","K(n)","n",{a:500,q:1.02},{name:"K",wrong:"Das Guthaben wird in jedem vollen Jahr mit 1,02 multipliziert. Bei n = 0 muss der Anfangsstand herauskommen."}),
    cash("exact","Nach drei Jahren, exakt",rows[2].value,"Multipliziere 520,20 € mit 1,02 und behalte auch Tausendstel bei."),
    cash("display","Auf Cent gerundet","530,60","Die dritte Nachkommastelle entscheidet, ob du den Centbetrag erhöhst.")],
  hint:"Jedes Jahr bringt einen Faktor 1,02 hinzu. 500 mal den Faktor hoch n. Bei drei Faktoren erst am Schluss auf Hundertstel runden.",
  solution:"K(n) = 500 · 1,02^n für ganze n ab null. K(3) = 530,604 €. Die Anzeige lautet 530,60 €. In diesem Modell geht die Rechnung mit 530,604 € weiter."}]});
