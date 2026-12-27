import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { cancellation } from "../../shared/math/view/cancellation.js";
import { geometric } from "../../shared/math/models/series.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { notation,pow,frac,sub } from "../../shared/math/view/notation.js";

const half=geometric(1,new Q(1,2));
const terms=Array.from({length:5},(_,i)=>String(half.term(i)));
const chain=proof({tag:"Allgemein",title:"Welche Glieder verschwinden?",
  question:"Sei n ≥ 0 ganz und q ≠ 1 reell. Beweise Sₙ = (1 − qⁿ⁺¹)/(1 − q) durch Subtraktion. Der erste Summand ist immer 1, auch für q = 0.",
  cards:{
    middle:{text:"In Sₙ − qSₙ heben sich die Potenzen mit Exponenten 1 bis n paarweise auf.",needs:["copy"],early:"Stelle zuerst beide Summen untereinander."},
    same:{text:"Sₙ und qSₙ haben gleich viele Glieder, also ist ihre Differenz null.",error:"Gleiche Anzahl garantiert keine gleichen Werte. Vergleiche die beiden äußeren Glieder."},
    divide:{text:"Wegen q ≠ 1 ist 1 − q ≠ 0. Division ergibt Sₙ = (1 − qⁿ⁺¹)/(1 − q).",needs:["factor"]},
    start:{text:"Sₙ enthält die Potenzen der Exponenten 0 bis n, beginnend mit 1. Das sind n + 1 Glieder."},
    loss:{text:"Die beiden Randglieder ergeben 1 − qⁿ.",error:"qⁿ wird beim Multiplizieren der zweiten Zeile noch einmal mit q multipliziert."},
    edge:{text:"Übrig bleiben die 1 aus der ersten und −qⁿ⁺¹ aus der abgezogenen Zeile.",needs:["middle"]},
    factor:{text:"Klammere links Sₙ aus. Es gilt (1 − q)Sₙ = 1 − qⁿ⁺¹.",needs:["edge"]},
    copy:{text:"Multipliziere jeden Summanden mit q. In qSₙ stehen die Potenzen mit Exponenten 1 bis n + 1.",needs:["start"]}
  },
  hint:"Schreibe bei n = 3 die Potenzen von q bis q⁴ aus. Setze das Minus vor die gesamte zweite Zeile.",
  solution:"Die Exponenten 0 bis n verschieben sich zu 1 bis n + 1. Subtrahieren lässt 1 − qⁿ⁺¹ übrig. Für n = 0 gibt es keine mittleren Glieder. Links gilt Sₙ − qSₙ = (1 − q)Sₙ. Division durch 1 − q ist genau für q ≠ 1 erlaubt. Die Summe ist endlich, also brauchen wir keine Annahme über |q|.",
  criteria:["Ich nenne den Anfang mit 1, die Anzahl und beide Exponentenbereiche.","Ich erkläre die paarweise Aufhebung und das Minus vor dem letzten Glied.","Ich klammere aus und begründe die Division. Mein Argument gilt auch für n = 0."]});
exercise({decoration:false,
  lead:"Ein Streifen trägt jeweils einen Summanden. Die Breite ist nur Platz zum Schreiben. Sₙ beginnt mit 1, dann wird jeder weitere Summand mit demselben Faktor q gebildet.",
  steps:[{tag:"Verschiebung",title:"Eine Reihe halbieren",question:"Hier ist q = ½. Bestimme die Summe der oberen Zeile, das letzte Glied der halbierten Zeile und die Differenz der Zeilensummen.",
    widget:reveal({paper:"dusk",duration:5,
      alt:"S₃ ist 1 + 1/2 + 1/4 + 1/8.",
      explain:"Die untere Zeile 1/2, 1/4, 1/8, 1/16 rückt nach rechts. Bei der Subtraktion bleibt 1 − 1/16.",
      paint({ctx,p,m}){
        cancellation(ctx,p,terms,{names:["S₃","½ S₃"],example:"q = ½     ·     n = 3",
          copy:m.range(0,1.3),shift:m.range(1.3,2.7),cross:m.range(3,5),result:"S₃ − ½ S₃ = 1 − 1/16"});
      }}),
    fields:[
      number("sum","Summe S₃",half.sum(4),{wrong:"Schreibe die vier Glieder in Achteln. S₃ beginnt schon bei der 1."}),
      number("last","Letztes Glied von ½ S₃",half.term(4),{wrong:"Halbiere auch den letzten Summanden der oberen Zeile."}),
      number("difference","S₃ − ½ S₃",half.sum(4).mul(half.ratio),{wrong:"Ziehe die ganze zweite Zeile ab. Welche Summanden sind in beiden Zeilen enthalten?"})],
    hint:"Rücke die halbierte Zeile um einen Platz nach rechts. Gleiche Summanden stehen nun untereinander.",
    solution:"Oben stehen 15/8, unten 15/16 als Zeilensummen. Nach Subtraktion bleiben nur die äußeren Glieder mit ihren Vorzeichen. 1 − 1/16 = 15/16."},
    chain,
    {tag:"Reichweite",title:"Darf der Faktor negativ sein?",question:"Prüfe die endliche Formel für q = −2 und n = 3. Behandle anschließend q = 1 und n = 9 direkt.",
      alt:"Die Formel für q ungleich eins mit Exponent n plus eins im Zähler.",paper:"linen",
      paint({ctx,p}){
        notation(ctx,p,[sub("S","n"),"=",frac(["1 −",pow("q","n + 1")],"1 − q")],380,156,{size:60});
        notation(ctx,p,["q ≠ 1"],380,302,{ink:p.other,size:39});
      },
      fields:[
        number("neg","S₃ für q = −2",geometric(1,-2).sum(4),{wrong:"Die vierte Potenz ist positiv. Prüfe 1 − 2 + 4 − 8."}),
        choice("defect","Bei q = 1 scheitert …",{multiply:"das Multiplizieren mit q.",subtract:"die Subtraktion gleicher Potenzen.",divide:"die Division durch 1 − q."},"divide",{wrong:"Setze q = 1 in (1 − q)Sₙ = 1 − qⁿ⁺¹ ein. Was steht vor der Summe?"}),
        number("ones","S₉ für q = 1",10,{wrong:"Zähle alle Summanden ab dem Exponenten 0."})],
      hint:"Die Summe ist bei q = 1 weiterhin definiert. Nur die Bruchformel hat eine Lücke.",
      solution:"(1 − 16)/(1 + 2) = −5. Auch bei |q| > 1 bleibt die endliche Rechnung gültig. Für q = 1 entsteht 0 · Sₙ = 0, was Sₙ nicht bestimmt. Direkt ergeben n + 1 Einsen den Wert n + 1, hier 10."}
  ]
});
