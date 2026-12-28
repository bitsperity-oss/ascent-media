import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { squareStairs } from "../../shared/math/models/square-sum.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { enclosure } from "../../shared/math/view/enclosure.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,frac,sub,parens } from "../../shared/math/view/notation.js";
import { sumSign } from "../../shared/math/view/sum.js";
import { integral,integralLine } from "../../shared/math/view/integral.js";

const f=schoolPolynomial("x²"),grid=plane([0,2],[0,4],[73,45,344,274]);
const stairs=enclosure(f,[0],grid,{xTitle:"x",dx:.5,dy:1,yTitle:"x²"});
const third=squareStairs(2,4).factor.mul(9);
const chain=proof({tag:"Beweis",title:"Von endlich vielen Streifen zur Fläche",
  question:"Zeige, dass das Integral von x² auf [0, 2] den Wert 8/3 hat. Verwende die eben geprüfte Formel F(n) für die Quadratsumme. Ordne die benötigten Aussagen oder schreibe den Beweis selbst.",
  cards:{
    end:{text:"Die beiden Schranken haben denselben Grenzwert 8/3. Das ist der Wert des Integrals.",needs:["limit","gap"]},
    count:{text:"Für k = 1 bis n ist k² · 8/n³ die Fläche des k-ten oberen Rechtecks. Die Summe ist Oₙ = (8/n³) · F(n).",needs:["top"]},
    wrong:{text:"Jeder einzelne Summand wird klein. Also ist der Grenzwert der Summe null.",error:"Die Anzahl der Summanden wächst mit. Auch n Summanden mit Wert 1/n ergeben stets eins."},
    top:{text:"Auf [0, 2] wächst x². Bei Breite 2/n liegt das Maximum jedes Streifens am rechten Rand 2k/n."},
    gap:{text:"Beim Abziehen der Untersumme fallen die inneren Höhen weg. Oₙ − Uₙ = (2/n)(4 − 0) = 8/n → 0.",needs:["top"]},
    expand:{text:"Einsetzen von F(n) und Teilen durch n³ ergibt Oₙ = (8/6)(1 + 1/n)(2 + 1/n).",needs:["count"]},
    limit:{text:"Die Faktoren in Klammern gehen gegen 1 und 2. Also folgt Oₙ → (8/6) · 1 · 2 = 8/3.",needs:["expand"]},
    exact:{text:"Da die obere Treppe die Kurve berührt, ist Oₙ schon für jedes endliche n das Integral.",error:"Ein Kontakt am rechten Rand gleicht die überschüssige Höhe im Inneren des Streifens nicht aus."}
  },
  hint:"Trenne den Weg zur oberen Summe von der Abschätzung des Abstands zur unteren. Erst am Schluss brauchst du beides.",
  solution:"Die oberen Beiträge sind (2/n)(2k/n)² = 8k²/n³. Oₙ = 8n(n+1)(2n+1)/(6n³) = (8/6)(1+1/n)(2+1/n) → 8/3. Die Differenz zur Untersumme ist 8/n → 0. Wegen der Monotonie liegt der Integralwert zwischen beiden Schranken, also ist das Integral 8/3.",
  criteria:["Ich begründe die rechten Höhen und den Faktor 8/n³ mit der Monotonie und der Breite.",
    "Ich setze die Summenformel ein und bestimme den Grenzwert durch Division durch n³.",
    "Ich belege, weshalb die Untersumme denselben Grenzwert hat und das Integral feststeht."]});
exercise({decoration:false,lead:"Wir suchen die Fläche unter y = x² von 0 bis 2. Die n gleich breiten Intervalle sind von links nach rechts mit k = 1, …, n nummeriert.",
  steps:[{tag:"Faktoren",title:"Woher kommt die dritte Zwei?",
    question:"Die Zeichnung zeigt n = 4. Berechne die Höhe und Fläche des dritten oberen Rechtecks. Schreibe dann den allgemeinen Beitrag als c·k²/nᵈ. Welche Zahlen sind c und d?",
    paper:"meadow",alt:"Vier obere Rechtecke auf [0, 2]. Der dritte Streifen reicht von 1 bis 1,5. Seine rechte Ecke berührt die Parabel.",
    paint({ctx,p}){
      stairs.paint(ctx,p,4,{lower:0,focus:2});
      notation(ctx,p,["Δx =",frac(2,"n")],580,96,{size:35});
      notation(ctx,p,[sub("x","k"),"=",frac("2k","n")],580,201,{size:35});
      notation(ctx,p,["Δx ·",pow(parens(sub("x","k")),2)],580,302,{size:38});
    },
    fields:[number("height","Dritte Höhe","9/4",{wrong:"Setze k = 3 und n = 4 ein. Quadriere den rechten Rand."}),
      number("tile","Dritte Fläche",String(third),{wrong:"Die Höhe gehört zu einem Streifen der Breite 2/4."}),
      number("c","Zählerfaktor c",8,{wrong:"Zwei Zweien aus dem Quadrat und eine weitere aus der Breite."}),
      number("d","Nennerexponent d",3,{wrong:"Wie oft wird durch n geteilt, wenn du Höhe und Breite multiplizierst?"})],
    hint:"Die Höhe ist (2k/n)². Die zusätzliche Breite 2/n steht außerhalb des Quadrats.",
    solution:"Bei k = 3 und n = 4 ist x₃ = 3/2. Das Quadrat ist 9/4, mit Breite 1/2 ergibt das 9/8. Allgemein folgt (2/n) · (2k/n)² = 8k²/n³."},
  {tag:"Quadratsumme",title:"Die Formel selbst prüfen",
    question:"Setze F(k) = k(k+1)(2k+1)/6. Aus F(k) − F(k−1) ist unten k/6 ausgeklammert. Vereinfache den Klammerinhalt und bestimme die ganze Differenz. Warum ist F(n) die Summe der ersten n Quadratzahlen?",
    paper:"linen",alt:"Die Differenz ist k/6 mal der Klammer aus (k+1)(2k+1) minus (k−1)(2k−1).",
    paint({ctx,p,m}){
      mathLines(ctx,p,m,[[0,["F(k) =",frac("k(k + 1)(2k + 1)",6)]],[0,"F(k) − F(k − 1)"],
        [0,["=",frac("k",6),"· [(k + 1)(2k + 1) − (k − 1)(2k − 1)]"]]],{size:39});
    },
    fields:[term("inner","Klammerinhalt in k","k","6k",{wrong:"Ziehe das gesamte zweite Produkt ab. Die beiden Quadrate und die beiden Einsen heben sich auf."}),
      term("changes","F(k) − F(k−1)","k","k²",{wrong:"Multipliziere die Klammer wieder mit k/6."}),
      choice("argument","Schluss",{one:"Weil die Formel bei 1 stimmt.",cancel:"F(0) = 0. Addiert man die Differenzen für k = 1 bis n, bleibt F(n).",zero:"F(0) = 0 genügt bereits."},"cancel",{wrong:"Welche Werte treten beim Addieren einmal mit Plus und einmal mit Minus auf?"})],
    hint:"(k + 1)(2k + 1) = 2k² + 3k + 1. Im zweiten Produkt wechselt das Vorzeichen des linearen Terms.",
    solution:"Die Klammer ist 6k. Somit F(k) − F(k−1) = k². Die Summe von k = 1 bis n ist F(n) − F(0) = F(n). Das beweist die verwendete Summenformel für jedes positive ganze n."},
  illustrated(chain,{paper:"tide",height:235,alt:"Verwende die Summe der Quadrate von k gleich eins bis n und ersetze sie durch n(n+1)(2n+1)/6.",
    paint({ctx,p}){sumSign(ctx,p,"k = 1","n",pow("k",2),380,117,{size:48,result:frac("n(n + 1)(2n + 1)",6)});}}),
  {tag:"Reichweite",title:"Ein Intervall wächst",question:"Kehre erst zu [0, 1] zurück. Verdreifache danach die Intervalllänge auf [0, 3]. Welche beiden Integrale folgen aus der Rechnung? Gib für eine beliebige rechte Grenze b > 0 den Term in b an.",
    paper:"meadow",alt:"Integral von x² zwischen null und b, wobei b positiv ist.",
    paint({ctx,p,model}){
      integralLine(ctx,p,[integral(0,"b",pow("x",2)),"=",model.done?frac(pow("b",3),3):"?"],380,200,{size:66});
    },
    fields:[number("unit","Integral von 0 bis 1",String(squareStairs(1,1).limit),{wrong:"Beim Halbieren der Intervalllänge halbiert sich die Breite und die Höhe sinkt auf ein Viertel."}),
      number("three","Integral von 0 bis 3",String(squareStairs(3,1).limit),{wrong:"Verdreifachen der Breite verneunfacht zugleich alle Höhen."}),
      term("rule","Integral von 0 bis b","b","b^3/3",{wrong:"Die allgemeine Breite ist b/n, die obere Höhe (bk/n)². Welcher Faktor ersetzt die 8?"})],
    hint:"Beim Strecken der x-Werte mit b werden die Quadratwerte mit b² multipliziert. Damit skaliert jede Rechteckfläche mit b³.",
    solution:"Aus b/n · (bk/n)² folgt der neue Faktor b³/n³. Der Grenzwert ist b³/3. Bei b = 1 ergibt das 1/3, bei b = 3 genau 9. Die Flächen wachsen mit der dritten Potenz der Breite."}]});
