import { sequence } from "../../shared/math/stage/sequence.js";
import { harvest } from "../../shared/math/view/harvest.js";
import { deviations,deviationSquares } from "../../shared/math/view/moments.js";
import { distribution } from "../../shared/math/models/distribution.js";
import { sumSign } from "../../shared/math/view/sum.js";
import { notation,pow,root,parens } from "../../shared/math/view/notation.js";
import { label,box,group } from "../../shared/math/view/draw.js";

const law=distribution([0,1,2],[.2,.4,.4]),scale=harvest("autumn");
function balance({ctx,m,index}){
  const center=1+.2*m.range(18,23);
  scale(ctx,[1,2,2],{show:index>=2,center,read:false,caption:["5 Gewichte","20 % je Stück","Gleichgewicht","Mitte bei 1,2"][index]});
}
function calc({ctx,p,m,index}){
  const terms=["0 · 0,2","1 · 0,4","2 · 0,4"];
  for(const [i,t] of terms.entries()){
    const x=150+230*i;
    box(ctx,x-103,43,206,75,p.soft,12);
    label(ctx,t,x,80,{size:35,color:p.ink});
    group(ctx,{opacity:m.stagger(i,2.1,1,1.9)},()=>{
      label(ctx,["0","0,4","0,8"][i],x,159,{color:p.mark,size:36});
      if(i<2)label(ctx,"+",x+115,159,{color:p.ink,size:30});
    });
  }
  if(index<2)notation(ctx,p,["E(X) = μ =", "1,2"],380,290,{size:53});
  else sumSign(ctx,p,"x = 0",2,"x · P(X = x) = 1,2",380,295,{size:41});
}
function distances({ctx,p,m,index}){
  deviations(ctx,p,law,{spread:m.range(0,4),active:index<2?index:-1,products:index>=3});
}
function squares({ctx,p,m,index}){
  deviationSquares(ctx,p,law,{grow:m.range(1,6),weight:m.range(21,27),contributions:index>=3,partition:index>=2?5:0});
  if(index>=4)label(ctx,"Var(X) = 0,56",380,376,{size:29,color:p.ink});
}
function back({ctx,p,index,m}){
  sumSign(ctx,p,"x = 0",2,[pow(parens("x − μ"),2),"· P(X = x)"],380,89,{size:36});
  notation(ctx,p,["Var(X) =",pow("σ",2),"= 0,56"],380,204,{size:45});
  group(ctx,{opacity:m.range(8,12)},()=>{
    notation(ctx,p,["σ =",root("0,56"),"≈ 0,748"],380,303,{size:45,ink:p.mark});
  });
  if(index>=2)label(ctx,"Früchte pro Pflanze",380,367,{size:26,color:p.ink});
}
sequence([
  {paint:balance,lines:[
    [0,"X zählt die Früchte einer Pflanze. Die Schalen stehen für null, eine oder zwei Früchte. Jede Holzfigur ist ein gleich schweres Gewicht."],
    [9,"Fünf Gewichte vertreten das ganze Modell. Eins links, zwei in der Mitte, zwei rechts. Ein Gewicht entspricht einem Fünftel der Wahrscheinlichkeit.","P(X = 0) = 0,2     P(X = 1) = P(X = 2) = 0,4"],
    [18,"Die Auflage sucht die Balance. Im Gleichgewicht heben sich die Drehwirkungen aus Masse mal gerichtetem Hebelarm auf.","Σ Gewicht · (Ort − Mitte) = 0"],
    [28,"Nenne die Mitte μ. Verschiebe beim Ausmultiplizieren alle Terme mit μ auf eine Seite. Teile durch das Gesamtgewicht.","μ = (1 · 0 + 2 · 1 + 2 · 2) / 5"]
  ]},
  {paper:"linen",paint:calc,lines:[
    [39,"Teile die Gewichte einzeln durch fünf. Das sind die Wahrscheinlichkeiten. Jeder Ort zählt mit seinem Anteil.","0 · ⅕ + 1 · ⅖ + 2 · ⅖"],
    [49,"Die Schale bei null trägt nichts zur Summe bei. Ihr Gewicht steckt trotzdem im Nenner. Weglassen würde die Mitte verschieben.","μ = 0 + 0,4 + 0,8 = 1,2"],
    [59,"Das Summenzeichen durchläuft alle möglichen Werte. Diesen gewichteten Mittelwert nennen wir Erwartungswert der Zufallsgröße X.","E(X) = μ = Σ x · P(X = x)"],
    [70,"Bei vielen unabhängigen Wiederholungen mit derselben Verteilung liegt der beobachtete Durchschnitt mit hoher Wahrscheinlichkeit nahe bei μ.","Langfristige Mitte im Modell"],
    [81,"Eine einzelne Pflanze kann nie 1,2 Früchte tragen. Die Mitte allein verrät auch nicht, wie breit die Werte um sie liegen.","Wie groß ist die Streuung?"]
  ]},
  {paper:"tide",paint:distances,lines:[
    [91,"Ziehe die Mitte von jedem Wert ab. Der erste Pfeil geht von 1,2 nach null. Seine Richtung macht das Vorzeichen negativ.","0 − 1,2 = −1,2"],
    [100,"Auch der Wert eins liegt links von der Mitte. Der zugehörige Pfeil ist viel kürzer.","1 − 1,2 = −0,2"],
    [109,"Nur der Wert zwei liegt rechts. Wie groß wäre die durchschnittliche gerichtete Abweichung?","2 − 1,2 = +0,8"],
    [118,"Gewichte jeden Pfeil mit seiner Wahrscheinlichkeit. Die Summe verschwindet. Genau so war die Mitte bestimmt.","−0,24 − 0,08 + 0,32 = 0"],
    [129,"Das passiert bei jeder solchen Verteilung. Für ein Streumaß wollen wir die Beiträge beider Seiten behalten.","Σ (x − μ) · P(X = x) = 0"]
  ]},
  {paper:"meadow",paint:squares,lines:[
    [140,"Eine Möglichkeit ist, jeden Abstand zur Seite eines Quadrats zu machen. Seine Fläche ist immer nichtnegativ.","(−1,2)² = 1,44"],
    [150,"Der erste Abstand ist sechsmal so groß wie der zweite. Seine Fläche ist deshalb 36-mal so groß. Große Abstände fallen besonders ins Gewicht.","1,44 / 0,04 = 36"],
    [161,"Färbe von jedem Quadrat genau den Anteil, den seine Wahrscheinlichkeit angibt. Ein Fünftel links, je zwei Fünftel sonst.","P(X = x) · (x − μ)²"],
    [171,"Jetzt haben wir die gewichteten quadratischen Abweichungen. Die kleine mittlere Fläche zählt ebenfalls.","0,2 · 1,44     0,4 · 0,04     0,4 · 0,64"],
    [182,"Addiere die gefärbten Flächen. Diese mittlere quadratische Abweichung heißt Varianz.","0,288 + 0,016 + 0,256 = 0,56"],
    [193,"Wenn das ganze Gewicht auf einem einzigen Wert liegt, ist jeder Beitrag null. Sobald zwei verschiedene Werte positive Gewichte haben, bleibt Fläche übrig.","Var(X) ≥ 0"]
  ]},
  {paper:"clay",paint:back,lines:[
    [204,"Die Varianz trägt eine quadrierte Einheit. Für einen Vergleich mit der Ernte selbst ziehen wir die nichtnegative Wurzel.","σ² = Var(X)"],
    [212,"Das ist die Standardabweichung. Runde erst nach dem Wurzelziehen.","σ = √Var(X)"],
    [220,"Die typische Streuung beträgt rund 0,748 Früchte. Sie ist die Wurzel aus dem Mittel der Quadrate. Ein einfacher Mittelwert der Beträge wäre etwas anderes.","Einheit wie bei X"],
    [230,"Die Auflage zeigt die Mitte. Die Quadrate zeigen, wie stark die Verteilung um diese Mitte streut.","μ = 1,2     σ ≈ 0,748"]
  ]}
],{cover:32});
