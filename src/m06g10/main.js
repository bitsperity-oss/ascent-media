import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { measureStrip } from "../../shared/math/scenes/measure-strip.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { box,label,line,group } from "../../shared/math/view/draw.js";

const n=(id,title,answer,wrong,unit)=>number(id,title,answer,{wrong,unit});
const strip=spec=>reveal({...measureStrip({...spec,paper:"linen"}),requireAnswer:true});
const price=unfold({alt:"Ein Leistenstück steht für 16 Euro. Oben fünf Stücke für 80 Euro, unten vier Stücke für 64 Euro.",
  explain:"Für den Rückweg fehlt ein Stück von 16 Euro. Das ist oben ein Fünftel und unten ein Viertel des Ausgangspreises.",
  start:"16 €   von   64 €",finish:"16 : 64 = 1/4 = 25 %",body:266,develop:3.5,
  draw({ctx,p,progress,done}){
    for(const [i,t] of ["80 €","64 €"].entries()){
      const x=128,y=45+127*i;
      label(ctx,t,66,y+28,{size:31,color:p.ink});
      for(let j=0;j<5-i;j++){
        box(ctx,x+118*j,y,115,53,j===4?"#fbe1aa":"#124b42",6);
        label(ctx,"16",x+118*j+58,y+27,{size:31,color:j===4?"#553916":"#fff7d4"});
      }
      const end=x+118*(5-i)-2;
      line(ctx,[[x,y-8],[x,y-19],[end,y-19],[end,y-8]],p.ink,3);
      if(i){
        const w=118*progress;
        if(w>0)box(ctx,end+2,y,w,53,"#efb558",6);
        if(done)label(ctx,"+16",end+60,y+27,{size:30,color:"#4b2f0f"});
      }
      group(ctx,{opacity:progress},()=>{
        label(ctx,i?"1 von 4 fehlt":"1 von 5 weg",380,y+75,{size:31,color:p.mark});
      });
    }
  }});
exercise({decoration:false,steps:[
  {title:"Wie viele Bäume sind das?",tag:"Prozentwert",
    question:"Die Schule pflanzt 80 Bäume. 25 % davon sind Apfelbäume. Die ganze Gruppe nennt man Grundwert. Der gesuchte Teil heißt Prozentwert. Welche Zahl steht für das Ganze und wie viele Apfelbäume sind es?",
    widget:strip({parts:4,filled:1,whole:"100 % sind 80 Bäume",part:done=>done?"20 Bäume":"25 %",
      start:"25 % von 80",finish:"80 : 4 = 20",
      alt:"Eine Leiste für alle achtzig Bäume. Eins von vier gleichen Stücken ist gefärbt.",explain:"Ein Viertel von achtzig sind zwanzig Apfelbäume."}),
    fields:[n("base","Grundwert in Bäumen",80,"Zähle alle gepflanzten Bäume."),
      n("value","Prozentwert in Apfelbäumen",20,"Viermal 25 Prozent sind 100 Prozent. Teile alle Bäume in vier gleich große Gruppen.")],
    hint:"Schreibe 25 % als Bruch mit Nenner 100 und kürze.",
    solution:"Alle 80 Bäume entsprechen 100 %. 25 % sind ein Viertel. 80 : 4 = 20. Der Grundwert ist 80 Bäume, der Prozentsatz 25 %, der Prozentwert 20 Apfelbäume."},
  {title:"Wie viel Prozent sind das?",tag:"Prozentsatz",
    question:"In einer zweiten Pflanzung sind 18 von 60 Bäumen Birnbäume. Wie viele Bäume sind ein Zehntel der Pflanzung? Bestimme daraus den Prozentsatz der Birnbäume.",
    widget:strip({parts:10,filled:3,whole:"60 Bäume",part:done=>done?"30 %":"18 Birnbäume",
      start:"18 von 60",finish:"18/60 = 3/10 = 30 %",
      alt:"Sechzig Bäume in zehn gleich großen Gruppen. Die Birnbäume belegen drei Gruppen.",
      explain:"Auf ein Zehntel entfallen sechs Bäume. Achtzehn Bäume sind drei Zehntel."}),
    fields:[n("tenth","Bäume je Zehntel",6,"Verteile 60 gleichmäßig auf zehn Gruppen."),
      n("rate","Anteil der Birnbäume",30,"Wie oft passt die Sechsergruppe in die achtzehn Birnbäume? Jede Gruppe steht für 10 Prozent.","%")],
    hint:"Die Prozentzahl bezieht sich auf 100. Du kannst auch 18/60 kürzen und auf Hundertstel erweitern.",
    solution:"Ein Zehntel sind 6 Bäume. 18 Bäume sind drei Zehntel, also 30 %. Diesmal sind Grundwert und Prozentwert gegeben. Gesucht ist der Prozentsatz."},
  {title:"Wie groß ist die ganze Pflanzung?",tag:"Grundwert",
    question:"In der dritten Pflanzung stehen 24 Kirschbäume. Sie machen 30 % aller Bäume aus. Bestimme erst 10 %, dann 100 %.",
    widget:strip({parts:10,filled:3,whole:"100 % gesucht",part:done=>done?"3 · 8":"24 Kirschbäume",
      start:"30 % sind 24",finish:"10 % sind 8     →     100 % sind 80",
      alt:"Drei von zehn Stücken entsprechen 24 Bäumen.",explain:"Je acht Bäume in zehn gleich großen Stücken ergeben achtzig."}),
    fields:[n("ten","Bäume für 10 %",8,"24 Bäume gehören hier zu drei Zehnteln. Ein Zehntel ist der dritte Teil davon."),
      n("all","Bäume für 100 %",80,"Die ganze Leiste hat zehn Stücke von je zehn Prozent.")],
    hint:"Die 24 sind nur ein Teil. Der gesuchte Grundwert muss größer sein als 24.",
    solution:"30 % entsprechen 24 Bäumen. Ein Drittel davon, also 10 %, sind 8 Bäume. Zehn solcher Gruppen ergeben 80 Bäume. Probe mit 30 % von 80 ergibt wieder 24."},
  {title:"Der Preis im Schaufenster",tag:"Rabatt",
    question:"Eine Pflanzkiste kostet 80 €. Der Laden gibt 20 % Rabatt. Wie viel sparst du? Was steht danach auf dem Preisschild?",
    widget:strip({parts:5,filled:1,whole:"100 % sind 80 €",part:done=>done?"16 €":"20 %",
      start:"20 % von 80 €",finish:"80 € − 16 € = 64 €",
      alt:"Eines von fünf gleichen Stücken des Preises entfällt.",
      explain:"Ein Fünftel von achtzig Euro sind sechzehn Euro. Vier Fünftel bleiben."}),
    fields:[n("save","Rabatt",16,"20 Prozent sind ein Fünftel des alten Preises.","€"),
      n("pay","Neuer Preis",64,"Ziehe den Rabatt von 80 Euro ab.","€")],
    hint:"Teile den vollen Preis in fünf gleiche Teile. Der Rabatt nimmt einen davon weg.",
    solution:"Der Rabatt ist 80 € : 5 = 16 €. Somit bleiben 64 €. Das sind 80 % des ursprünglichen Preises."},
  {title:"Zurück auf achtzig",tag:"Rückweg",
    question:"Der Laden möchte von 64 € wieder auf 80 € erhöhen. Welcher Preis bedeutet jetzt 100 %? Rechne nach, wo eine Erhöhung um 20 % landet. Wie viel Prozent sind für den Rückweg nötig?",
    widget:reveal({...price,requireAnswer:true}),fields:[
      choice("now","Grundwert der Erhöhung",{old:"80 €",sale:"64 €",gap:"16 €"},"sale",
        {wrong:"Bei welcher Zahl beginnt die Erhöhung?"}),
      n("new","Preis nach 20 % Erhöhung","76,8","Ein Fünftel des neuen Ausgangspreises ist weniger als 16 Euro. Addiere es zu 64 Euro.","€"),
      n("back","Tatsächlich nötige Erhöhung",25,"16 Euro fehlen. Welcher Bruchteil von 64 Euro ist das?","%")],
    hint:"Die fehlenden 16 € sind eins der vier gleich großen Stücke des reduzierten Preises.",
    solution:"Jetzt sind 64 € der Grundwert. 20 % davon sind 12,80 €. Damit landet man bei 76,80 €. Für den Rückweg fehlen 16 €. Das ist ein Viertel von 64 €, also 25 %. Der Unterschied entsteht durch den Wechsel des Grundwerts."}
],ending:"Setze bei jeder Prozentfrage zuerst die Marke für 100 %. Dann weißt du, mit welchem Ganzen du den gesuchten Teil vergleichen musst."});
