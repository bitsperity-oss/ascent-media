import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { dailyRain } from "../../shared/math/models/daily-rain.js";
import { waterLog } from "../../shared/math/scenes/water-log.js";
import { convert } from "../../shared/math/core/units.js";
import { box,line,group } from "../../shared/math/view/draw.js";
import { layer } from "../../shared/math/view/surface.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { sprout } from "../../shared/math/view/garden.js";
import { waterBench } from "../../shared/math/scenes/water-bench.js";

const demand=convert(750,"ml","l").mul(5);
const plan=dailyRain({area:2,initial:4,capacity:10,loss:25},[0,4,1].map(depth=>({depth,demand})));
const [mon,tue,wed]=plan.days;
const {board,tank}=waterLog();
const ml=(id,label,q,wrong)=>number(id,label,convert(q,"l","ml").toString(),{unit:"ml",wrong});
const l=(id,label,q,wrong)=>number(id,label,q.toString(),{unit:"l",wrong});
const {word,ink,mint,gold,cream}=waterBench();
const desk=forestTable();
const crop=layer(760,400,ctx=>{
  desk(ctx);
  box(ctx,95,67,570,257,"#35271be3",11,"#de9961");
  for(let i=0;i<5;i++){
    const x=156+i*112;
    box(ctx,x-46,72,92,245,"#694535",7,"#a76d44");
    for(let j=0;j<4;j++)sprout(ctx,x,107+60*j,39,62+i*7+j);
  }
},1.7);
function plants({ctx,m}){
  ctx.drawImage(crop,0,0,760,400);
  word(ctx,"Montag   ·   4 l im Vorrat",380,36,cream,33);
  for(let i=0;i<5;i++){
    const u=m.stagger(i,.67,.2,.61);
    const x=156+112*i;
    if(u)line(ctx,[[x-42,80],[x-42,80+226*u]],mint,6);
    group(ctx,{opacity:u},()=>{
      box(ctx,x-43,167,86,47,ink,7,cream);word(ctx,i+1,x,191,gold,33);
    });
  }
  word(ctx,m.t<3.73?"Je Reihe 750 ml":"5 · 750 ml  =  3 750 ml",380,361,gold,34);
}
const readings="Montag 0 mm, Dienstag 4 mm, Mittwoch 1 mm auf 2 m². Ein Viertel geht unterwegs verloren.";
exercise({decoration:false,steps:[
  {title:"Fünf Reihen am Montag",tag:"Bedarf",
    question:"In der Tonne sind 4 l. Heute regnet es nicht. Jede der fünf Reihen braucht abends 750 ml. Wie viel Wasser brauchst du insgesamt? Wie viele Milliliter bleiben in der Tonne?",
    widget:reveal({duration:5.7,alt:"Fünf Bohnenreihen, je Reihe 750 Milliliter. Vorrat vier Liter.",
      explain:"Die fünf Reihen werden nacheinander markiert. Fünf Portionen von 750 ml ergeben 3 750 ml.",paint:plants}),
    fields:[ml("total","Bedarf am Abend",demand,"750 ml sind eine Portion für eine ganze Reihe. Wie viele Reihen siehst du?"),
      ml("rest","Übrig am Montag",mon.end,"Schreibe auch den Vorrat in Millilitern. Ziehe dann alle fünf Portionen ab.")],
    hint:"4 l entsprechen 4 000 ml. Du kannst erst vier Reihen zusammenfassen und dann die fünfte dazunehmen.",
    solution:"5 · 750 ml = 3 750 ml. Von 4 000 ml bleiben nach dem Gießen 250 ml. Für die Tabelle schreiben wir 3,75 l Bedarf und 0,25 l Rest."},
  {title:"Auf dem Weg zur Tonne",tag:"Verlust",
    question:"Am Dienstag regnet es 4 mm auf eine waagerechte Fläche von 2 m². Ein Viertel des neuen Regenwassers läuft neben die Tonne. Wie viel trifft die Fläche, wie viel geht unterwegs verloren und wie viel erreicht die Tonne?",
    widget:board({names:["Mo","Di","Mi"],focus:1,rows:[
      ["Regen",["0 mm","4 mm","1 mm"]],
      ["Aufgefangen",[mon.gross,tue.gross,"–"],[1]],
      ["Verloren",[mon.lost,tue.lost,"–"],[1]],
      ["Zulauf",[mon.inlet,tue.inlet,"–"],[1]]
    ],alt:readings+" In der Dienstagsspalte fehlen Menge, Verlust und Zulauf.",
      explain:"8 l treffen die Fläche. Es gehen 2 l verloren und 6 l fließen zu. Mittwoch ist noch offen.",
      before:"Ein Viertel vom neuen Regenwasser",after:"8 l − 2 l = 6 l Zulauf"}),
    fields:[l("gross","Auf der Fläche",tue.gross,"Auf jedem der zwei Quadratmeter fallen bei 4 mm Regen vier Liter."),
      l("lost","Davon verloren",tue.lost,"Teile die aufgefangene Menge in vier gleiche Teile. Einer davon geht verloren."),
      l("inlet","Zulauf zur Tonne",tue.inlet,"Ziehe nur den Verlust ab. Den alten Vorrat brauchst du erst im nächsten Schritt.")],
    hint:"Pro Millimeter und Quadratmeter fällt ein Liter. Teile erst danach die Regenmenge im Verhältnis eins zu drei auf.",
    solution:"4 mm ergeben auf 2 m² zusammen 8 l. Ein Viertel davon sind 2 l. Die übrigen 6 l fließen in die Tonne. Der alte Rest war schon drinnen und ist vom Verlust nicht betroffen."},
  {title:"Am Dienstagabend",tag:"Vorrat",
    question:"In die 10-l-Tonne kommen zu den 0,25 l vom Montag noch 6 l Regenwasser. Wie viel ist vor dem Gießen da? Wie viel bleibt nach den 3,75 l für die fünf Reihen?",
    widget:tank(plan,1,{title:"Dienstag",events:["+ 6 l Regen","− 3,75 l Gießen"],
      alt:"Zu 0,25 l kommen 6 l. Anschließend werden 3,75 l entnommen.",
      explain:"Der Wasserstand steigt von 0,25 l auf 6,25 l und sinkt beim Gießen auf 2,5 l.",
      before:"In die Tonne passen 10 l.",after:"6,25 l − 3,75 l = 2,5 l"}),
    fields:[l("free","Vor dem Gießen",tue.available,"Der Rest vom Montag steht noch in der Tonne. Nimm ihn zum Zulauf dazu."),
      l("rest","Nach dem Gießen",tue.end,"Gehe vom ganzen Vorrat vor dem Gießen aus. Eine Abendrunde braucht 3,75 l.")],
    hint:"Lies die Uhrzeiten mit. Erst kommt der Regen, dann die Abendrunde. Der Verlust ist schon berücksichtigt.",
    solution:"0,25 l + 6 l = 6,25 l. Das passt in die Tonne. 6,25 l − 3,75 l = 2,5 l. Dieser Rest ist der Startwert für Mittwoch."},
  {title:"Den Plan bis Mittwoch fortsetzen",tag:"Prüfen",
    question:"Am Mittwoch fällt 1 mm Regen auf dieselben 2 m². Wieder geht ein Viertel davon verloren. Wie viel erreicht die Tonne? Reicht das zusammen mit den 2,5 l bereits in der Tonne für die Abendrunde? Gib auch den Rest in Litern an.",
    widget:board({names:["Mo","Di","Mi"],focus:2,rows:[
      ["Anfang",[mon.enter,tue.enter,wed.enter]],["Zulauf",[mon.inlet,tue.inlet,wed.inlet],[2]],
      ["Gießen",[mon.need,tue.need,wed.need]],["Rest",[mon.end,tue.end,wed.end],[2]]
    ],alt:readings+" Anfang am Mittwoch 2,5 l, an jedem Abend 3,75 l Bedarf.",
      explain:"Mittwoch kommen 1,5 l hinzu. Nach der letzten Runde bleiben 0,25 l.",
      before:"Mittwoch   ·   1 mm auf 2 m²",after:"Am Ende bleiben wieder 250 ml."}),
    fields:[l("gain","Zulauf am Mittwoch",wed.inlet,"Von zwei Litern kommen drei Viertel an."),
      choice("enough","Für alle fünf Reihen?",{no:"Dafür fehlt Wasser.",yes:"Es reicht für alle."},"yes",
        {wrong:"Vergleiche den Vorrat nach dem Regen mit dem Abendbedarf."}),
      l("rest","Rest am Mittwochabend",wed.end,"Setze beim Rest von Dienstag an, addiere den Zulauf und ziehe eine Abendrunde ab.")],
    hint:"Die letzte Spalte beginnt dort, wo die mittlere aufhört. Den Anfangsvorrat von 4 l erhältst du nur einmal.",
    solution:"Der Zulauf beträgt drei Viertel von 2 l, also 1,5 l. Mit dem Rest sind es 4 l. Nach dem Gießen bleiben 0,25 l. Zur Probe über alle drei Tage kommen zu 4 l insgesamt 7,5 l dazu. Drei Runden verbrauchen 11,25 l. Es bleiben wieder 0,25 l."}
],ending:"In jeder Spalte gilt dieselbe Rechnung. Du beginnst mit dem alten Vorrat, addierst den tatsächlichen Zulauf und ziehst das Gießwasser ab. Hier blieb genug Platz in der Tonne."});
