import { sequence } from "../../shared/math/stage/sequence.js";
import { die } from "../../shared/math/material/die.js";
import { boards } from "../../shared/math/material/jetty.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { trayColumns } from "../../shared/math/scenes/tray-columns.js";
import { mix } from "../../shared/math/core/numbers.js";
import { urn } from "../../shared/math/models/urn.js";
import { chanceTree } from "../../shared/math/view/chance-tree.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,parens } from "../../shared/math/view/notation.js";
import { box,line,group,dot,label } from "../../shared/math/view/draw.js";

const table=boards(760,400,{planks:4,seed:991}),tray=seedTray(4),rows=trayColumns(4,{tray,y:335});
function sides({ctx,m}){
  table(ctx);
  box(ctx,0,0,760,400,"#34221463");
  const shrink=m.range(0,5),k=m.range(8,16);
  for(let i=5;i>=0;i--){
    const x=mix(380,mix(97+113*i,i===5?641:78+99*i,k),shrink);
    group(ctx,{opacity:i===5?1:shrink},()=>{
      die(ctx,i+1,x,mix(191,i===5?90:249,k),mix(119,43,shrink),{tone:i===5&&k>.6?"blue":"ivory",angle:m.reduced?0:.24*(1-k)*Math.sin(i-.43*m.t)});
    });
  }
  group(ctx,{opacity:m.range(16,19)},()=>{
    for(const [x,y,t] of [[225,85,"Sechs"],[649,249,"keine Sechs"]]){
      box(ctx,x-100,y-29,200,58,"#123533e8",17);
      label(ctx,t,x,y,{size:31,color:"#fff2d6",face:"Fraunces"});
    }
  });
}
function coin({ctx,p,m}){
  const k=m.range(4,9),u=m.range(12,17);
  for(const [i,t] of ["Treffer  ·  1","Niete  ·  0"].entries()){
    const x=184+391*i,ink=i?p.other:p.mark;
    label(ctx,t,x,70,{size:31,color:ink,face:"Fraunces"});
    for(let j=0;j<(i?5:1);j++)die(ctx,i?j+1:6,x+(i?(j-2)*65:0),151,i?27:38,{tone:i?"ivory":"blue"});
    group(ctx,{opacity:i?u:k},()=>label(ctx,i?"1 − p = 5/6":"p = 1/6",x,238,{size:32,color:ink}));
  }
  for(let i=0;i<6;i++)group(ctx,{opacity:i?u:k},()=>{
    box(ctx,80+i*100,310,99,49,i?p.other:p.mark,4);
  });
}
const dice=urn({T:1,N:5},2,{replace:true}),seeds=urn({T:1,N:1},2,{replace:false});
function tree({ctx,p,m},source,focus){
  chanceTree(ctx,p,source,{first:m.range(0,4),second:m.range(6,11),totals:m.range(16,20),unit:44,
    focus,token(c,p,q,node){
      const letter=node.path.at(-1),col=letter==="T"?p.mark:p.other;
      dot(c,...q,22,col,p.paper,2.4);
      label(c,letter,...q,{size:27,color:p.paper,weight:600});
    }});
}
function rolls(frame){
  tree(frame,dice,frame.m.t>23?node=>node.path.join("")==="N"||node.path.join("")==="NT":null);
}
function without(frame){
  tree(frame,seeds);
}
function sequenceOfThree({ctx,p,m}){
  for(const [i,n] of [6,4,6].entries()){
    const t=m.range(5*i,5*i+2);
    group(ctx,{opacity:t,y:22*(t-1)},()=>{
      die(ctx,n,168+212*i,87,53,{tone:n===6?"blue":"ivory"});
      label(ctx,n===6?"1":"0",168+212*i,186,{size:37,color:n===6?p.mark:p.other});
    });
  }
  mathLines(ctx,p,m,[[13,["P(TNT) = ",frac(1,6)," · ",frac(5,6)," · ",frac(1,6)]],
    [23,["= ",pow(parens(frac(1,6)),2)," · ",frac(5,6)," = ",frac(5,216)]]],{y:205,h:186,size:31});
}
function returnToBed({ctx,p,m}){
  const k=m.range(2,7);
  const focus=m.t>15?2:null;
  if(m.t<6)group(ctx,{opacity:1-k},()=>{
    tray(ctx,380,177,427,[1,0,0,1]);
    label(ctx,"p      1 − p      1 − p      p",380,298,{size:29,color:p.ink});
  });
  group(ctx,{opacity:k},()=>rows.draw(ctx,p,{focus,counts:m.t>11}));
}
sequence([
  {paper:"night",paint:sides,lines:[
    [0,"Ein Wurf mit einem fairen Würfel hat sechs gleich wahrscheinliche Ergebnisse."],
    [7,"Jetzt steht vor dem Wurf nur eine Frage fest. Zeigt die Oberseite eine Sechs?"],
    [15,"Unsere Aufzeichnung hat zwei Ausgänge. Die Sechs bekommt eine Eins. Alle anderen Seiten bekommen eine Null."],
    [22,"Die Null verrät nicht mehr, welche der fünf übrigen Seiten oben lag. Sie sagt nur, dass die Antwort auf unsere Frage nein war."]
  ]},
  {paper:"linen",paint:coin,lines:[
    [30,"Diese Einteilung heißt Bernoulli-Versuch. Die Eins nennen wir Treffer, die Null Niete. Auch ein unerwünschtes Ereignis könnte als Treffer zählen."],
    [37,"Wir nennen die Trefferwahrscheinlichkeit p. Hier trifft genau eine der sechs Seiten.","P(T) = p = 1/6"],
    [44,"Das Gegenereignis erhält den ganzen Rest. Die zwei Antworten schließen sich aus und decken alle Fälle ab.","P(N) = 1 − p = 5/6"],
    [53,"Zwei Ausgänge bedeuten also keineswegs gleiche Chancen. Bei welcher anderen Frage an diesen Würfel wäre p genau ein Halb?"],
    [61,"„Ist die Augenzahl gerade?“ erfasst zwei, vier und sechs. Das wären drei der sechs gleich wahrscheinlichen Seiten."]
  ]},
  {paper:"meadow",paint:rolls,lines:[
    [70,"Wir bleiben bei der Frage nach der Sechs und planen zwei unabhängige Würfe. Im Baum steht T für Treffer und N für Niete."],
    [78,"Nach jeder möglichen Vorgeschichte bleibt beim nächsten Wurf die Trefferchance ein Sechstel. Die Zahlen an der zweiten Gabelung sind bedingte Wahrscheinlichkeiten."],
    [87,"Die Breite eines Zweiges zeigt das Gewicht des ganzen Wegs bis dorthin. Seine Wahrscheinlichkeit ist das Produkt der Zweigchancen."],
    [94,"Erst keine Sechs, dann eine Sechs. Fünf Sechstel der Masse erreichen den unteren Knoten. Davon nimmt ein Sechstel den Weg zum Treffer.","P(NT) = 5/6 · 1/6 = 5/36"],
    [102,"Das ist genauso wahrscheinlich wie ein Treffer mit anschließender Niete. Die zwei Folgen bleiben verschiedene Ergebnisse."]
  ]},
  {paper:"tide",paint:sequenceOfThree,lines:[
    [110,"Jetzt legen wir drei Versuche fest. Auch die zweite Wiederholung soll von der ganzen bisherigen Folge unabhängig sein."],
    [118,"Eine Bernoulli-Kette hat eine feste Länge n, unabhängige Versuche und bei jedem Versuch dieselbe Trefferchance p."],
    [126,"Hier sehen wir Treffer, Niete, Treffer. Multipliziere für genau diese Reihenfolge einmal je Platz den passenden Faktor.","TNT"],
    [134,"Gleiche Faktoren lassen sich als Potenz schreiben. Jede andere Reihenfolge mit zwei Treffern hat dasselbe Gewicht.","P(TNT) = 5/216"],
    [142,"Die Trefferzahl X ist binomialverteilt, kurz X ∼ B(n, p). Zu X = 2 gehören auch TTN und NTT. Addiere die drei disjunkten Wege.","P(X = 2) = 15/216"]
  ]},
  {paper:"linen",paint:without,lines:[
    [150,"Was bricht ohne Unabhängigkeit zusammen? In einem Beutel liegen nur ein Stein T und ein Stein N. Wir ziehen beide blind, ohne Zurücklegen."],
    [159,"Nach T bleibt nur N übrig. Nach N ist T sicher. Die Trefferchance hängt jetzt vom ersten Zug ab."],
    [168,"Trotzdem hat jeder der beiden Plätze für sich die Trefferchance ein Halb. Die zwei Folgen TN und NT sind gleich wahrscheinlich."],
    [176,"Gleiche Einzelchancen allein reichen also nicht. Umgekehrt wären unabhängige Würfe auf verschiedenen Würfeln mit verschiedenen Trefferchancen ebenfalls keine solche Kette."]
  ]},
  {paper:"meadow",paint:returnToBed,lines:[
    [186,"Zurück zu den vier Saatplätzen. Wir nehmen für dieses Modell an, dass alle unabhängig mit derselben Chance p keimen."],
    [194,"Falls p ein Halb ist, liefert jeder Platz in jedem Muster den Faktor ein Halb. Erst jetzt sind alle sechzehn Muster gleich wahrscheinlich.","(1/2)⁴ = 1/16"],
    [202,"Bei anderem p bekommt jedes Muster mit zwei Keimlingen zwei Faktoren p und zwei Faktoren 1 − p. Die sechs Gewichte bleiben untereinander gleich."],
    [212,"Zwei Aufgaben gehören zusammen. Zähle die passenden Muster und bestimme ihr Gewicht. Ob das Modell zum Beet passt, entscheiden die Bedingungen vor Ort.","P(X = 2) = 6 · p² · (1 − p)²"]
  ]}
],{cover:20});
