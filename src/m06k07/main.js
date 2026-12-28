import { sequence } from "../../shared/math/stage/sequence.js";
import { shower } from "../../shared/math/models/rain.js";
import { rainfall } from "../../shared/math/material/rain.js";
import { meanTransfer } from "../../shared/math/models/mean-transfer.js";
import { rainCups } from "../../shared/math/scenes/rain-cups.js";
import { rankPaths } from "../../shared/math/core/lanes.js";
import { group,dot,box,line } from "../../shared/math/view/draw.js";

const days=["Mo","Di","Mi","Do","Fr"],values=[2,0,4,2,17];
const {scene,stage,word,note,mid,row}=rainCups();
const rain=shower({seconds:8,edges:[[273,130],[482,92]],seed:42});
const route=rankPaths(values),week=meanTransfer(values);
const cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64",ink="#123b36";
function intro({ctx,m}){
  scene(ctx);
  rainfall(ctx,rain,638,m.reduced?5.71:m.t,{half:62,y:286});
  box(ctx,47,218,429,120,"#0f3531e8",15,cream);
  word(ctx,"Wie nass war",259,253,cream,37,396);
  word(ctx,"ein typischer Tag?",259,301,gold,39,396);
}
function profile({ctx,index}){
  row(ctx,values,days,{focus:[[],[1],[1,4],[1,4]][index]});
  note(ctx,["Fünf Tage   ·   eine Messstelle","0 mm   ·   gemessen und trocken",
    "Minimum 0 mm   ·   Maximum 17 mm","Spannweite   ·   17 mm − 0 mm = 17 mm"][index]);
}
function order({ctx,m,index}){
  stage(ctx);
  const t=m.range(.41,7.23);
  word(ctx,"Regenhöhe in Millimetern",380,39,gold,35);
  for(const [i,v] of values.entries()){
    const [position,rise]=route(i,t),x=mid(position),y=185+135*rise;
    const mark=index===1?v===2:index>1?position===2:false;
    dot(ctx,x+3,y+6,53,"#0e201f77");
    dot(ctx,x,y,53,ink,mark?gold:cream,mark?6:2);
    word(ctx,String(v),x,y-18,mark?gold:cream,42);
    word(ctx,days[i],x,y+23,mint,30);
  }
  if(index>=2){
    for(const x of [mid(0),mid(3)])line(ctx,[[x-47,265],[x-47,279],[x+182,279],[x+182,265]],mint,3.8);
    word(ctx,"2 links",mid(.5),309,mint,30);
    word(ctx,"2 rechts",mid(3.5),309,mint,30);
  }
  note(ctx,["Vom kleinsten zum größten Wert","Am häufigsten   ·   2 mm","Mittlerer Platz   ·   2 mm",
    "Die Mitte der geordneten Reihe"][index]);
}
function balance({ctx,index,m}){
  const u=[17.38,21.21,25.24,28.54].reduce((s,t,i)=>s+m.range(t,t+[3.41,3.67,2.77,3.61][i]),0);
  const {levels,active}=week.at(u),moving=u%1>0?active:null;
  row(ctx,levels,days,{reference:index>0?week.mean:null,move:moving,progress:u%1,
    focus:moving?[moving.from,moving.to]:[]});
  const message=["Zusammen 25 mm in fünf Tagen","Ziel   ·   5 mm in jedem Glas",
    "Montag fehlen 3 mm, Dienstag 5 mm","Mittwoch fehlt 1 mm, Donnerstag 3 mm","Ausgeglichen   ·   5 mm pro Tag"];
  note(ctx,message[index]);
}
function compare({ctx,index}){
  const data=index===0?values:[2,0,4,2,7];
  const q=meanTransfer(data);
  row(ctx,data,days,{focus:[4],reference:q.mean});
  note(ctx,"Median  "+q.median+" mm    ·    Mittelwert  "+q.mean+" mm");
}
function close({ctx,m}){
  stage(ctx);
  for(const [i,[what,value]] of [["Häufigster Wert","2 mm"],["Mittlerer Platz","2 mm"],
    ["Gleich verteilt","5 mm"],["Spannweite","17 mm"]].entries()){
    group(ctx,{opacity:m.stagger(i,.7,.1,.79)},()=>{
      const y=61+i*78;
      box(ctx,71,y-33,618,67,ink,11,cream);
      word(ctx,what,291,y,cream,34,411);
      word(ctx,value,595,y,gold,36,163);
    });
  }
  note(ctx,"Für den gemessenen Regen von Mo bis Fr");
}
sequence([
  {paint:intro,paper:"night",lines:[
    [0,"Fünf Tage lang messen wir am selben Ort den Regen. Immer nach 24 Stunden lesen wir die Höhe ab und leeren das Gefäß."]
  ]},
  {paint:profile,paper:"night",lines:[
    [8,"Wir stellen die Ergebnisse in fünf gleichen Gläsern dar. Von Montag bis Freitag sind es zwei, null, vier, zwei und siebzehn Millimeter."],
    [17,"Am Dienstag steht eine Null. Es wurde gemessen und der Tag war trocken. Wir behalten ihn in unserer Reihe."],
    [25,"Die kleinste Regenhöhe, das Minimum, ist null. Die größte, das Maximum, ist siebzehn Millimeter."],
    [33,"Den Abstand vom Minimum zum Maximum nennen wir Spannweite. Hier sind das siebzehn Millimeter."]
  ]},
  {paint:order,paper:"night",lines:[
    [41,"Wir sortieren von klein nach groß. Die Tage ziehen mit ihren Messwerten um. Beide Zweien bleiben erhalten."],
    [49,"Zwei Millimeter kommen zweimal vor. Jeder andere Wert nur einmal. Der häufigste Wert heißt Modalwert."],
    [57,"In der geordneten Reihe ist der dritte Platz die Mitte. Zwei Messungen stehen links, zwei rechts. Der mittlere Wert heißt Median."],
    [65,"Auch der Median beträgt hier zwei Millimeter. Das liegt am mittleren Platz. Der Modalwert beantwortet eine andere Frage."]
  ]},
  {paint:balance,paper:"night",lines:[
    [73,"Zurück zu den Gläsern. Wenn wir alle Regenhöhen addieren, erhalten wir die gesamte Höhe über fünf Tage.","2 + 0 + 4 + 2 + 17 = 25"],
    [82,"Wie hoch stünde das Wasser, wenn jedes Glas gleich viel enthielte? Teile die 25 Millimeter durch alle fünf Tage.","25 mm : 5 = 5 mm"],
    [90,"Vom Freitag nehmen wir erst drei Millimeter für Montag und dann fünf für Dienstag. Das geht, weil die Gläser gleich breit sind."],
    [98,"Noch ein Millimeter für Mittwoch und drei für Donnerstag. Der Freitag gibt insgesamt zwölf ab. Die Wassermenge bleibt gleich."],
    [106,"In allen Gläsern stehen jetzt fünf Millimeter. Diese gleich verteilte Höhe ist das arithmetische Mittel, kurz der Mittelwert."]
  ]},
  {paint:compare,paper:"night",lines:[
    [115,"An keinem Tag haben wir genau fünf Millimeter gemessen. Die Linie zeigt, wie stark der Freitag den Mittelwert anhebt."],
    [123,"Nur zum Vergleich nehmen wir für Freitag sieben statt siebzehn Millimeter an. Zehn weniger, verteilt auf fünf Tage."],
    [131,"Der Mittelwert sinkt um zwei auf drei Millimeter. Der Freitag bleibt der größte Wert. Am mittleren Platz steht weiter eine Zwei.","15 mm : 5 = 3 mm"]
  ]},
  {paint:close,paper:"night",lines:[
    [139,"Für unsere wirklichen Messungen haben wir mehrere Antworten. Entscheide zuerst, was du über den Regen wissen willst."]
  ]}
],{cover:101});
