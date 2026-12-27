import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { token } from "../../shared/math/material/coin.js";
import { ledger,euros } from "../../shared/math/models/balance.js";
import { percentOf,portionOf } from "../../shared/math/models/percent.js";
import { label,box,group } from "../../shared/math/view/draw.js";
import { table } from "../../shared/math/view/table.js";
import { reference } from "../../shared/math/view/reference.js";

const tray=seedbed(10,8,i=>i%8<6?"green":"seed",{side:40});
const amount=ledger({initial:200,rate:3,periods:1})[0];
const seeds=reveal({paper:"meadow",alt:"Acht Reihen mit je zehn Plätzen. In sechs Reihen ist jeder Samen gekeimt, in zwei Reihen keiner.",
  explain:"Sechs von acht gleich großen Reihen sind drei Viertel.",
  paint({ctx,p,m,model}){
    group(ctx,{x:35,y:40},()=>tray.draw(ctx));
    label(ctx,"80 gesät",584,102,{size:35,color:p.ink});
    label(ctx,"60 gekeimt",584,163,{size:33,color:p.other});
    for(let i=0;i<4;i++)group(ctx,{opacity:m.stagger(i,.32,0,.4)},()=>{
      box(ctx,34,41+i*80,402,78,null,8,p.paper);
      box(ctx,32,39+i*80,406,82,null,9,p.ink);
    });
    if(model.show)label(ctx,model.done?"75 %":"3 von 4",586,277,{size:39,color:p.mark});
  }});
const savings=reveal({paper:"night",
  alt:"Zwei Marken mit je 100 Euro und ein Zinssatz von drei Prozent für ein Jahr.",
  explain:"Für je hundert Euro fallen drei Euro Zinsen an. Zusammen sind das zweimal drei Euro.",
  paint({ctx,p,m,model}){
    for(let i=0;i<2;i++){
      const x=223+i*313;
      token(ctx,x,147,81,{text:"100"});
      for(let j=0;j<3;j++){
        const a=m.stagger(3*i+j,.3,0,.7);
        group(ctx,{y:25*(1-a),opacity:a},()=>token(ctx,x+(j-1)*74,293,33,{text:"1",silver:true}));
      }
    }
    label(ctx,"Euro",380,42,{size:30,color:p.ink});
    label(ctx,model.done?"Zinsen   "+euros(amount.interest):"3 % im Jahr",380,363,{size:31,color:p.mark});
  }});
exercise({decoration:false,lead:"Bestimme zuerst, was hundert Prozent entspricht. Rechne dann im Heft und überprüfe hier deine Ergebnisse.",
  steps:[{tag:"Quote",title:"Im Keimbeet",question:"Von 80 gesäten Samen keimen 60. Wie groß ist die Keimquote? Gib sie einmal als gekürzten Bruch oder Dezimalzahl und einmal in Prozent an.",
    widget:seeds,fields:[
      choice("g","Grundwert",{s:"Alle 80 Samen",k:"Nur die 60 gekeimten Samen"},"s",{wrong:"Gesucht ist der Anteil an allen gesäten Samen."}),
      number("q","Anteil als Zahl","3/4",{wrong:"Stelle 60 über 80. Wie viele von vier Doppelreihen sind grün?"}),
      number("p","Prozentsatz",percentOf(60,80).number(),{unit:"%",wrong:"Wie viele Hundertstel sind drei Viertel?"})],
    hint:"Zähle grüne Reihen im Verhältnis zu allen Reihen. Schreibe den Bruch mit Nenner 100.",
    solution:"Der Grundwert ist 80. Der Anteil ist 60/80 = 3/4 = 0,75. Also sind 75 % gekeimt."},
   {tag:"Reserve",title:"Samen für später",question:"Du nimmst eine neue Tüte mit 80 Samen. Genau 5 % sollen als Reserve zurückbleiben. Wie viele sind das, und wie viele kannst du jetzt aussäen?",
    paper:"clay",alt:"Ein in zwanzig gleiche Teile gegliederter Streifen steht für 80 Samen. Ein Teil ist markiert.",
    paint({ctx,p,model}){
      reference(ctx,p,{share:.05,parts:20,whole:"80 Samen",part:"5 %",ratio:model.done?"4 Samen":null});
    },
    fields:[number("part","Reserve",portionOf(80,5).number(),{unit:"Samen",wrong:"5 % entsprechen einem Zwanzigstel der neuen Tüte."}),
      number("rest","Zur Aussaat",76,{unit:"Samen",wrong:"Ziehe die Reserve von den 80 Samen ab."})],
    hint:"Zwanzig gleich große Teile ergeben die ganze Tüte. Ein Teil bleibt zurück.",
    solution:"5 % von 80 sind 80 : 20 = 4 Samen. Es bleiben 80 − 4 = 76 für die Aussaat."},
   {tag:"Zins",title:"Ein volles Jahr",question:"Im Rechenmodell liegen 200 € ein Jahr lang zu 3 % Jahreszins auf dem Konto. Sonst passiert nichts. Bestimme Zinsen und Kontostand nach der Gutschrift.",
    widget:savings,fields:[
     number("interest","Zinsen",amount.interest.number(),{unit:"€",wrong:"Je 100 € gibt es 3 € dazu. Wie oft stecken 100 € im Anfangsbetrag?"}),
     number("value","Endstand",amount.value.number(),{unit:"€",wrong:"Zum Anfangsbetrag kommt der Zinsbetrag hinzu."})],
    hint:"Multipliziere 200 € mit dem Faktor 3/100. So erhältst du nur den Zuwachs.",
    solution:"3 % von 200 € sind 0,03 · 200 € = 6 €. Nach der Gutschrift stehen 206 € auf dem Konto."},
   {tag:"Vergleich",title:"Einfacher Zins",question:"Diesmal lässt du dir die Zinsen jedes Jahr auszahlen. Auf dem Konto bleiben immer 200 €. Wie viel bekommst du bei 3 % im zweiten Jahr? Und in beiden Jahren zusammen?",
    alt:"Der Grundwert beträgt in jedem der zwei Jahre 200 Euro.",paper:"linen",
    paint({ctx,p,model}){
      table(ctx,p,[["Jahr",1,2],["Grundwert","200 €","200 €"],["Zinsen","6 €",model.done?"6 €":null]],{y:67,h:87,active:1});
    },fields:[number("second","Zinsen im zweiten Jahr",6,{unit:"€",wrong:"Der erste Zinsbetrag ist ausgezahlt. Der Grundwert beträgt weiterhin 200 €."}),
      number("all","Zinssumme",12,{unit:"€",wrong:"Addiere beide Auszahlungen ohne das Anfangskapital."})],
    solution:"Zweimal derselbe Grundwert und derselbe Zinssatz geben zweimal 6 €, zusammen 12 €."}],
 ending:"Was ändert sich, wenn die ersten 6 € auf dem Konto bleiben? Diese Frage führt zum Zinseszins in Klasse 8."});
