import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { trialPair } from "../../shared/math/scenes/trial-pair.js";
import { fieldBook } from "../../shared/math/material/field-book.js";
import { box,group,label,line } from "../../shared/math/view/draw.js";
import { shareLine } from "../../shared/math/view/share-line.js";
import { percentOf } from "../../shared/math/models/percent.js";

const sun=trialPair([[18,20,5],[5,5,5]],{seed:719});
const shade=trialPair([[1,5,5],[8,20,5]],{seed:461});
const whole=sun.trials.map((a,i)=>{
  const b=shade.trials[i],n=a.n+b.n,k=a.k+b.k;
  return {k,n,name:a.name,rate:percentOf(k,n).number(),ifEqual:a.percent.add(b.percent).div(5).number()};
});
const book=fieldBook({seed:57}),ink="#133c35",red="#8a341a",gold="#ffcb64";
const word=(ctx,s,x,y,color=ink,size=32,max=582)=>label(ctx,s,x,y,{size,color,max});
const data="In der Sonne keimen bei A 18 von 20 und bei B 5 von 5. Im Schatten keimen bei A 1 von 5 und bei B 8 von 20.";
const reason="An jedem Standort liegt B vorn. A hat mehr Samen am sonnigen Platz. Dort sind bei beiden Sorten größere Anteile gekeimt.";
const rate=(id,title,amount,why)=>number(id,title,amount,{unit:"%",wrong:why});
function overall({ctx,m,model}){
  sun.stage(ctx);
  sun.word(ctx,"Beide Standorte zusammen",380,57,{max:680});
  for(const [i,q] of whole.entries()){
    const y=114+119*i;
    shareLine(ctx,{x:148,w:493,h:49,y,part:q.k,total:q.n,title:q.name,dark:i?"#9f351c":"#11685b"});
    sun.word(ctx,q.k+" von "+q.n,380,y+83,{size:31});
    if(model.show)group(ctx,{opacity:m.stagger(i,1.3,.51,1.6)},()=>word(ctx,q.rate+" %",688,y+25,gold,28,83));
  }
}
function location(pair,name){
  const [a,b]=pair.trials;
  return {
    widget:reveal({duration:5.2,alt:name+". Sorte A mit "+a.text+" und Sorte B mit "+b.text+" gekeimten Samen.",
      explain:name+". A erreicht "+a.rate+", B erreicht "+b.rate+".",
      paint({ctx,m,model}){
        const t=model.show?m.range(.41,2.1):0;
        if(t>0&&t<1)pair.stage(ctx);
        if(t<.5)group(ctx,{opacity:1-2*t},()=>pair.beds(ctx,{marks:true,title:q=>q.name+"   ·   "+q.text,
          footer:name+"   ·   nach sieben Tagen"}));
        if(t>.5)group(ctx,{opacity:2*t-1},()=>pair.bars(ctx,{equal:m.range(2.12,4.23),split:false,
          caption:q=>m.t<4.23?q.text:q.text+"   ·   "+q.rate,footer:name+"   ·   A und B getrennt"}));
      }}),
    fields:[a,b].map(q=>rate("p"+q.name,"Keimanteil von "+q.name,q.percent.toString(),
      "Vergleiche "+q.k+" mit den "+q.n+" Samen dieser Sorte an genau diesem Standort."))};
}
function ledger(equal){
  return reveal({duration:5.2,alt:data+" Die beobachteten Keimanteile sind bei A 90 und 20 Prozent, bei B 100 und 40 Prozent.",
    explain:equal?"Bei je 20 Samen an jedem Ort ergäben dieselben Anteile für A insgesamt 22 und für B 28 Keimlinge.":reason,
    paint({ctx,m,model}){
      book(ctx);
      const t=model.show?m.range(.41,2.26):0;
      const title=equal?"Rechnung mit je 20 pro Ort":"Anzahl und Keimanteil";
      word(ctx,title,413,55,ink,34,518);
      line(ctx,[[148,83],[677,83]],ink,2.1);
      word(ctx,"Ort",233,113,ink,29);word(ctx,"A",425,113);word(ctx,"B",598,113);
      for(const [i,pair] of [sun,shade].entries()){
        const y=176+89*i;
        word(ctx,i?"Schatten":"Sonne",226,y,ink,30,153);
        for(const [j,q] of pair.trials.entries()){
          const x=425+173*j;
          if(t>0&&(!equal&&q.n===20||equal))group(ctx,{opacity:t},()=>box(ctx,x-78,y-34,156,76,"#f5d485",7));
          const f=equal&&t===1?q.percent.div(5).toString()+" von 20":q.text;
          word(ctx,f,x,y-11,ink,29,149);
          word(ctx,q.rate,x,y+25,red,30,149);
        }
      }
      line(ctx,[[148,316],[677,316]],ink,2.1);
      word(ctx,equal?(t===1?"A   22 von 40       B   28 von 40":"Gleiche Saatmenge für beide"):"Gesamt   ·   A 76 %     B 52 %",412,345,red,30,516);
    }});
}
exercise({decoration:false,steps:[
  {title:"Die erste Meldung",tag:"Gesamt",
    question:"Von jeder Sorte haben wir 25 Samen ausgesät. Nach sieben Tagen sind bei A 19 und bei B 13 aufgegangen. Welche Keimanteile können wir für diesen Versuch insgesamt melden?",
    widget:reveal({duration:4.7,alt:"Sorte A mit 19 von 25 gekeimten Samen, B mit 13 von 25.",
      explain:"Insgesamt sind bei A 76 Prozent und bei B 52 Prozent aufgegangen.",paint:overall}),
    fields:whole.map(q=>rate("p"+q.name,"Sorte "+q.name,q.rate,"Bei 25 Samen entspricht ein einzelner vier Prozentpunkten.")),
    hint:"Wie oft passt 25 in 100? Erweitere beide Brüche mit demselben Faktor.",
    solution:"19 von 25 sind 76 %, 13 von 25 sind 52 %. Insgesamt liegt A vorn. Die Gesamtliste sagt noch nichts darüber, wo die Samen lagen."},
  {title:"Das sonnige Beet",tag:"Sonne",
    question:"Jetzt öffnen wir die Listen für jeden Standort. Auf dem sonnigen Platz lagen 20 Samen von A und nur 5 von B. Bei A sind 18 gekeimt, bei B alle 5. Wie groß ist hier der Keimanteil jeder Sorte?",
    ...location(sun,"Sonne"),
    hint:"Dein Ganzes ist jetzt die Zahl der Samen einer Sorte in der Sonne. Sie ist für A und B verschieden.",
    solution:"Bei A ergeben 18 von 20 genau 90 %, bei B sind 5 von 5 ganze 100 %. In der Sonne hat B den größeren Anteil. Fünf gekeimte Samen belegen noch keine Garantie für die nächste Aussaat."},
  {title:"Hinter der Mauer",tag:"Schatten",
    question:"Im Schatten lag es umgekehrt. Bei A keimt 1 von 5, bei B keimen 8 von 20. Vergleiche die Anteile wieder nur für dieses Beet.",
    ...location(shade,"Schatten"),
    hint:"Ein Fünftel ist so viel wie vier Zwanzigstel.",
    solution:"Im Schatten sind bei A 20 % und bei B 40 % gekeimt. Also liegt auch hier B beim Anteil vorn. Zusammen stimmen die Zählungen von beiden Standorten. A hat 18 + 1 = 19, B hat 5 + 8 = 13 Keimlinge."},
  {title:"Wie kann sich der Vergleich umdrehen?",tag:"Wechsel",
    question:"A liegt insgesamt vorn und B an beiden Orten. Schau auf die Anzahlen vor dem Keimen. Welcher Anteil der 25 Samen jeder Sorte lag in der Sonne? Welche Erklärung passt zu den Daten?",
    widget:ledger(false),fields:[
      rate("a","Anteil der Samen von A in der Sonne",80,"20 von allen 25 Samen von A lagen dort. Hier geht es um die ausgesäten Samen."),
      rate("b","Anteil der Samen von B in der Sonne",20,"Fünf der 25 Samen von B lagen dort. Zähle diesmal vor dem Keimen."),
      choice("why","Meine Erklärung",{x:"Die Gesamtliste muss falsch addiert sein.",y:"A lag viel häufiger im sonnigen Beet. Dort keimte von beiden Sorten ein größerer Anteil.",z:"Sorte A ist deshalb immer besser."},"y",
        {wrong:"Vergleiche die größeren Saatmengen mit den Keimanteilen am jeweiligen Ort."})],
    hint:"In welchem Beet liegen die meisten Samen von A und in welchem die meisten von B? Welches Beet hat die höheren Anteile?",
    solution:"Bei A lagen 20/25 = 80 % in der Sonne. Bei B nur 5/25 = 20 %. Die hohen Anteile aus dem sonnigen Beet zählen für A deshalb stärker. Die beiden Listen können stimmen, obwohl sich die Reihenfolge umkehrt."},
  {title:"Was wäre bei gleicher Verteilung?",tag:"Modell",
    question:"Ein Gedankenversuch. Rechne für jede Sorte mit 20 Samen in der Sonne und 20 im Schatten. Nimm an, die beobachteten Prozente blieben gleich. Wie viele würden dann insgesamt von den 40 Samen je Sorte keimen?",
    widget:ledger(true),fields:[
      number("a","Keimlinge von A",whole[0].ifEqual,{wrong:"Rechne mit 90 % von 20 in der Sonne und 20 % von 20 im Schatten. Addiere erst dann."}),
      number("b","Keimlinge von B",whole[1].ifEqual,{wrong:"Bei 100 % würden in der Sonne alle 20 keimen. Wie viele kommen mit 40 % im Schatten hinzu?"})],
    hint:"Bei 20 Samen entspricht ein Samen fünf Prozentpunkten. Rechne für jeden Ort einzeln.",
    solution:"Für A wären es 18 + 4 = 22 Keimlinge, für B 20 + 8 = 28. Diese Zahlen sind eine Rechnung unter einer Annahme. Der neue Versuch kann anders ausgehen."},
  {title:"Eine Empfehlung an die Gärtnerei",tag:"Brief",
    question:"Was habt ihr wirklich beobachtet? Welche Ursache könnt ihr daraus noch nicht ableiten? Wähle die beiden sinnvollen Regeln für einen neuen Sortenvergleich. Schreibe dem Team einen kurzen Brief mit Zahlen und einem Versuchsplan.",
    widget:ledger(false),fields:[
      multi("rules","Für den nächsten Versuch",{a:"In jedem Beet beide Sorten gleich oft aussäen und die Plätze auslosen.",b:"Für B mehr gießen, damit es aufholt.",c:"Beide Sorten gleich behandeln und am selben Tag nach derselben Regel zählen."},["a","c"],
        {wrong:"Welcher Plan macht es schwer, einen Unterschied beim Gießen mit einem Sortenunterschied zu verwechseln?"}),
      writing("letter","Meine Nachricht")],
    criteria:["Ich habe die Gesamtanteile und den Vergleich innerhalb beider Beete beschrieben.","Ich habe die ungleiche Verteilung als mögliche Erklärung benannt und keine allgemeine Überlegenheit behauptet.","Mein Plan vergleicht beide Sorten an beiden Orten unter gleichen Bedingungen. Ich erkläre, was ich wiederholen würde."],
    hint:"Verwende die Wörter „in unserem Versuch“ und „an beiden Orten“. Denke auch daran, wie wenig fünf Samen über eine ganze Sorte sagen.",
    solution:"Bei uns keimten insgesamt 76 % von A und 52 % von B. Am gleichen Ort lag B jeweils vorn. A lag viel häufiger im sonnigen Beet. Wir wissen noch nicht, welche Sorte allgemein besser keimt oder ob allein das Licht den Unterschied verursacht hat. Wir losen in jedem Beet gleich viele Plätze für A und B aus, gießen gleich, zählen nach sieben Tagen und wiederholen den Versuch."}
],ending:"Bevor du eine Rangliste weitergibst, sieh in die einzelnen Gruppen. Woraus besteht das Ganze? Und welche Bedingungen haben die Gruppen tatsächlich gemeinsam?"});
