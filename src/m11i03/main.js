import { sequence } from "../../shared/math/stage/sequence.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { boards } from "../../shared/math/material/jetty.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { unitBins } from "../../shared/math/models/histogram.js";
import { histScale,histogram } from "../../shared/math/view/histogram.js";
import { deviationSquares } from "../../shared/math/view/moments.js";
import { tableWashes } from "../../shared/math/material/table-washes.js";
import { readRegion } from "../../shared/math/view/reading.js";
import { spread } from "../../shared/math/view/spread.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,sub,parens,root } from "../../shared/math/view/notation.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const tray=seedTray(6),table=boards(760,400,{seed:832}),bits=[0,1,1,0,0,1];
const one=binomialLaw(1,.3);
function indicators({ctx,p,m}){
  table(ctx);
  box(ctx,0,0,760,400,"#271e19a8");
  tray(ctx,380,103,655,bits);
  for(const [i,b] of bits.entries()){
    const x=127+101.5*i;
    group(ctx,{opacity:m.stagger(i,.7,1,1)},()=>{
      label(ctx,b,x,216,{size:35,color:"#ffefb2"});
      notation(ctx,p,sub("I",i+1),x,262,{size:29,ink:"#fffceb"});
    });
  }
  group(ctx,{opacity:m.range(10,14)},()=>notation(ctx,p,["X = ",sub("I",1)," + ",sub("I",2)," + … + ",sub("I",6)," = 3"],380,344,{size:34,ink:"#fff7da"}));
}
function single({ctx,p,m}){
  deviationSquares(ctx,p,one,{grow:m.range(1,6),weight:m.range(7,14),partition:10,contributions:m.t>14});
  group(ctx,{opacity:m.range(17,21)},()=>label(ctx,"0,063 + 0,147 = 0,21",380,375,{size:31,color:p.mark}));
}
const I=i=>sub("I",i),Z=i=>sub("Z",i);
function symbolic({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"E(I) = 0 · (1 − p) + 1 · p = p"],
    [7,["Var(I) = (1 − p) · ",pow(parens("−p"),2)," + p · ",pow(parens("1 − p"),2)]],
    [16,["= p(1 − p) · [ p + (1 − p) ]"]],
    [24,"= p(1 − p)"]],{size:40});
}
function sum({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["X = ",I(1)," + ",I(2)," + … + ",I("n")]],
    [7,["E(X) = E(",I(1),") + … + E(",I("n"),")"]],
    [17,"μ = p + … + p = np"],
    [25,[Z("i")," = ",I("i")," − p"]],
    [32,["X − np = ",Z(1)," + … + ",Z("n")]]],{size:35});
}
function square({ctx,p,m}){
  const n=4,d=69,center=i=>103+i*d,wash=tableWashes(p);
  readRegion(ctx,18,24,325,320);
  const enter=m.range(0,5),diag=m.range(7,11),mixed=m.range(15,21);
  for(let i=0;i<n;i++){
    notation(ctx,p,Z(i+1),center(i),45,{size:25});
    notation(ctx,p,Z(i+1),36,center(i),{size:25});
    for(let j=0;j<n;j++){
      const x=center(i),y=center(j),ink=i===j?p.mark:p.other;
      const phase=i===j?diag:mixed;
      group(ctx,{opacity:enter},()=>{
        box(ctx,x-31,y-31,62,62,wash.cell(ink,phase>.5),6,ink);
        notation(ctx,p,i===j?[Z(i+1),"²"]:[Z(i+1),Z(j+1)],x,y,{size:23,width:54,ink});
      });
    }
  }
  const main=[["(",Z(1)," + … + ",Z(4),")²"],"4 Quadrate","12 gemischte Produkte"];
  for(const [i,row] of main.entries())group(ctx,{opacity:[1,diag,mixed][i]},()=>{
    notation(ctx,p,row,554,97+95*i,{size:31,width:340,ink:[p.ink,p.mark,p.other][i]});
  });
}
function cross({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[I("i"),I("j")," = 1   ⇔   beide treffen"]],
    [9,["E(",I("i"),I("j"),") = p · p = ",pow("p",2)]],
    [18,["E(",Z("i"),Z("j"),") = E((",I("i")," − p)(",I("j")," − p))"]],
    [28,["= E(",I("i"),I("j"),") − pE(",I("i"),") − pE(",I("j"),") + ",pow("p",2)]],
    [36,["= ",pow("p",2)," − ",pow("p",2)," − ",pow("p",2)," + ",pow("p",2)," = 0"]]
  ],{size:35});
}
function finalRule({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["Var(X) = E(",pow(parens("X − np"),2),")"]],
    [7,["= E(",pow(Z(1),2),") + … + E(",pow(Z("n"),2),")"]],
    [14,"= np(1 − p)"],[21,["σ = ",root("np(1 − p)")," = ",root("n")," · ",root("p(1 − p)")]]],{size:40});
}
const cases=[10,20,40].map(n=>binomialLaw(n,.3));
function widths({ctx,p,m}){
  for(const [i,law] of cases.entries()){
    const y=53+i*117;
    const g=histScale(law.n,{max:.3,last:40,view:[75,y,615,64]});
    group(ctx,{opacity:i?m.range(i*6-3,i*6):1},()=>{
      histogram(ctx,p,g,unitBins(law.groups.map(r=>r.mass)),{size:14,dx:5,step:.3,yTitle:""});
      spread(ctx,p,g,law.mean.number(),law.sd,{y:y-11,caption:false});
      label(ctx,"n = "+law.n+"    σ ≈ "+decimal(law.sd,2),684,y+18,{size:25,align:"right",color:p.ink});
    });
  }
}
sequence([
  {paper:"night",paint:indicators,lines:[
    [0,"Für jeden Platz führen wir eine eigene Anzeige I ein. Eins heißt gekeimt, null heißt ungekeimt. Die kleine Nummer sagt, welcher Platz gemeint ist."],
    [9,"Das Beet zeigt sechs Anzeigen. Ihre Summe X zählt die Keimlinge. Hier sind es drei."],
    [16,"Wir untersuchen zuerst eine einzelne Anzeige. Der Buchstabe p steht für ihre Trefferchance."]
  ]},
  {paper:"meadow",paint:single,lines:[
    [23,"Bei p = 0,3 liegt der Mittelwert der Anzeige bei 0,3. Von dort ist die Null um 0,3 entfernt und die Eins um 0,7."],
    [31,"Die Seiten der Quadrate zeigen die Abstände. Für die Varianz zählt jede Fläche nur mit der zugehörigen Wahrscheinlichkeit."],
    [39,"Null tritt mit Chance 0,7 auf. Von der kleinen Fläche 0,09 zählen deshalb sieben Zehntel. Das ergibt 0,063."],
    [46,"Für die Eins zählen drei Zehntel von 0,49. Beide Beiträge ergeben 0,21. Das ist die mittlere quadratische Abweichung.","Var(I) = 0,21"]
  ]},
  {paper:"linen",paint:symbolic,lines:[
    [54,"Jetzt mit beliebigem p. Die Null trägt zum Mittelwert nichts bei, die Eins den Wert p.","E(I) = p"],
    [61,"Der Abstand mit Vorzeichen lautet bei null minus p, bei eins dagegen 1 − p. Quadriere und gewichte jeden Fall mit seiner Chance."],
    [70,"Beide Summanden enthalten p und 1 − p. Wir klammern ihr Produkt aus."],
    [78,"In der Klammer steht zusammen eins. Damit hat jede einzelne Anzeige die Varianz p mal die Gegenchance.","Var(I) = p(1 − p)"]
  ]},
  {paper:"tide",paint:sum,lines:[
    [85,"Die Gesamtzahl ist die Summe von n Anzeigen. Für jede Ergebnisfolge gilt diese Gleichung einzeln."],
    [92,"Beim gewichteten Mittel verteilen sich die Gewichte auf die Summanden. Deshalb dürfen wir ihre Erwartungswerte addieren. Dafür brauchen wir keine Unabhängigkeit."],
    [102,"Jede Anzeige hat Erwartungswert p. Die Summe hat also Mittelwert n mal p.","E(X) = np"],
    [110,"Ziehe nun bei jeder Anzeige den eigenen Mittelwert ab. Diese Abweichung nennen wir Z mit der Nummer des Platzes.","E(Zᵢ) = 0"],
    [117,"Addiere die Abweichungen. Insgesamt haben wir genau n-mal p abgezogen. So entsteht X minus sein Mittelwert."]
  ]},
  {paper:"linen",paint:square,lines:[
    [124,"Quadriere die Summe der vier Abweichungen. Schreibe die vier Terme an die Zeilen und an die Spalten."],
    [131,"Jede Zelle enthält das Produkt ihrer beiden Beschriftungen. Auf der Diagonalen stehen die vier Quadrate."],
    [139,"Die anderen zwölf Zellen mischen jeweils zwei verschiedene Anzeigen. Auch sie gehören zum Quadrat der Summe."],
    [147,"Zum Beispiel treten Z₁Z₂ und Z₂Z₁ beide auf. Warum dürfen wir die gemischten Produkte bei der Varianz am Ende weglassen?"]
  ]},
  {paper:"meadow",paint:cross,lines:[
    [154,"Betrachte zwei verschiedene Plätze i und j. Das Produkt ihrer ursprünglichen Anzeigen ist genau dann eins, wenn beide treffen.","i ≠ j"],
    [163,"Sein Erwartungswert ist also die Wahrscheinlichkeit für zwei Treffer. Hier nutzen wir die Unabhängigkeit und erhalten p²."],
    [172,"Gefragt ist aber das Produkt der Abweichungen. Setze für beide Z jeweils Anzeige minus p ein."],
    [182,"Multipliziere aus und bilde den Erwartungswert. Bei den mittleren Termen dürfen wir die feste Zahl p herausziehen."],
    [190,"Die vier Beiträge heben sich auf. Ein gemischtes Produkt kann im einzelnen Beet groß sein. Sein Erwartungswert ist null.","E(ZᵢZⱼ) = 0"]
  ]},
  {paper:"linen",paint:finalRule,lines:[
    [197,"Die Varianz von X ist der Erwartungswert des ganzen Abweichungsquadrats."],
    [204,"In der Tafel verschwinden im Mittel alle Felder außerhalb der Diagonalen. Bei n Plätzen bleiben genau n Quadrate."],
    [211,"Jedes dieser Quadrate trägt im Mittel p mal 1 − p bei. Das ergibt die Summe der Einzelvarianzen.","Var(X) = np(1 − p)"],
    [218,"Die Standardabweichung ist ihre Wurzel. Bei festem p wächst sie mit der Wurzel aus der Anzahl.","σ = √(np(1 − p))"]
  ]},
  {paper:"tide",paint:widths,lines:[
    [225,"Vergleiche bei p = 0,3 zehn, zwanzig und vierzig Plätze. Die Achsen haben überall denselben Maßstab."],
    [232,"Viermal so viele Plätze machen aus dem Mittelwert drei den Mittelwert zwölf. Die Standardabweichung wächst nur um den Faktor zwei."],
    [240,"Gemessen am Mittelwert ist die Streuung damit nur noch halb so groß.","σ / μ  →  die Hälfte bei vierfachem n"]
  ]}
],{cover:143});
