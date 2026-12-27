import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { cancellation } from "../../shared/math/view/cancellation.js";
import { notation,pow,parens,frac } from "../../shared/math/view/notation.js";

exercise({decoration:false,lead:"Wir suchen die Steigung von xⁿ an jeder reellen Stelle x. Die Hochzahl n ist eine feste positive ganze Zahl. Beginne mit zwei beliebigen Zahlen a und b.",
steps:[
  {tag:"Werkstatt",title:"Zwei Reihen, zwei Randstücke",question:"Gesucht ist S, sodass (a − b)·S = a⁴ − b⁴ als Identität gilt. Fülle das freie Stück in S = a³ + a²b + □ + b³. Wie viele Summanden hat S?",
    widget:reveal({paper:"linen",duration:5,
      alt:"S hat eine Lücke vor dem letzten Summanden. Die Differenz von a mal S und b mal S soll a hoch vier minus b hoch vier ergeben.",
      explain:"Die untere Reihe rückt eine Spalte nach rechts. Bei der Subtraktion heben sich a³b, a²b² und ab³ auf. Übrig bleiben a⁴ und minus b⁴.",
      paint({ctx,p,m,model}){
        if(!model.show){
          notation(ctx,p,["S =",pow("a",3),"+",pow("a",2),"b + □ +",pow("b",3)],380,111,{size:56,width:695});
          notation(ctx,p,["aS − bS =",pow("a",4),"−",pow("b",4)],380,274,{size:55,width:685,ink:p.mark});
        }else cancellation(ctx,p,["a⁴","a³b","a²b²","ab³","b⁴"],{example:"S = a³ + a²b + ab² + b³",names:["aS","bS"],
          result:"(a − b) · S = a⁴ − b⁴",copy:m.range(0,.7),shift:m.range(.8,2.4),cross:m.range(2.6,4.7)});
      }}),
    fields:[expression("piece","Freies Stück in S","a*b²",{symbols:["a","b"],wrong:"Nach a²b sinkt der Exponent von a um eins und der von b steigt um eins. Der Gesamtgrad bleibt drei."}),
      number("count","Anzahl der Summanden",4,{wrong:"Zähle alle Stücke, einschließlich der beiden Randstücke."})],
    hint:"Multipliziere b mit dem zweiten Stück. Welches Stück muss mit a multipliziert denselben Term ergeben?",
    solution:"b·a²b = a²b². Für den Ausgleich sorgt a·ab². Damit hat S die vier Summanden a³, a²b, ab², b³. Beim Subtrahieren heben sich alle drei inneren Produkte auf. Das Argument braucht keine Division durch a oder b."},
  proof({tag:"Beweis",title:"Vom Randstück zur Ableitung",question:"Beweise für n ≥ 2 die Formel f′(x) = n·xⁿ⁻¹ und behandle n = 1 gesondert. Nutze S aus n Summanden. Im Summanden mit Index j stehen n − 1 − j Faktoren a und j Faktoren b. Wenn eine Anzahl null ist, fehlt einfach dieser Faktor.",
    cards:{
      finish:{text:"Die Summe hat fest n Glieder. Ihr Grenzwert ist daher n·xⁿ⁻¹. Nach Definition ist das f′(x).",needs:["limit"]},
      direct:{text:"Setze h = 0 im ursprünglichen Quotienten ein und kürze dann h.",error:"Bei h = 0 steht im ursprünglichen Quotienten 0/0. Vereinfache zuerst für h ≠ 0."},
      shift:{text:"Für n ≥ 2 haben die Glieder von S die Indizes j = 0 bis n − 1. In aS hat Glied j + 1 dieselben Faktoren wie Glied j in bS, für j = 0 bis n − 2."},
      end:{text:"In aS − bS bleiben nur der Anfang von aS und das negative Ende von bS. Also ist (a − b)·S = aⁿ − bⁿ.",needs:["shift"]},
      base:{text:"Für n = 1 ist ((x + h) − x)/h = 1 für h ≠ 0. Die Ableitung ist überall 1, auch bei x = 0."},
      divide:{text:"Mit a = x + h, b = x ist a − b = h. Für h ≠ 0 folgt ((x + h)ⁿ − xⁿ)/h = S.",needs:["end"]},
      trap:{text:"Jeder Summand nähert sich xⁿ, denn das ursprüngliche Polynom hat Grad n.",error:"In S fehlt der Faktor, der beim Ausmultiplizieren mit a oder b hinzukäme. Zähle die übrigen Faktoren."},
      limit:{text:"Für h → 0 gehen a und b gegen x. Jedes Glied von S ist ein Produkt von n − 1 Faktoren und geht daher gegen xⁿ⁻¹.",needs:["divide"]}
    },
    hint:"Schreibe die beiden Reihen aus der Werkstatt untereinander. Ordne nun die Produkte über ihre Indizes zu. Was macht der Schritt h mit dem gemeinsamen Faktor?",
    solution:"In aS und bS heben sich die inneren Produkte paarweise auf. Es bleiben aⁿ − bⁿ = (a − b)S. Für a = x + h und b = x teilen wir bei h ≠ 0 durch h. Die n Summanden des Quotienten haben alle n − 1 Faktoren, die einzeln gegen x gehen. Für n ≥ 2 liefert die endliche Summe n·xⁿ⁻¹. Für n = 1 gibt der Quotient direkt 1. Dafür brauchen wir keinen Zahlenwert für 0⁰.",
    criteria:["Ich sichere n = 1 an jeder Stelle ab.","Ich ordne die inneren Produkte allgemein zu und begründe die zwei Randterme.","Ich kürze nur bei h ≠ 0.","Ich zähle n Summanden mit je n − 1 Faktoren und begründe den Grenzwert."]}),
  {tag:"Belastungsprobe",title:"Trägt der Beweis am Ursprung?",question:"Bestimme für g(x) = −2x⁵ den Ableitungsterm und die Steigung bei null. Wie kann man diese eine Steigung ohne die fertige Regel kontrollieren?",
    paper:"meadow",alt:"Differenzenquotient für g an der Stelle null mit dem Schritt h ungleich null.",
    paint({ctx,p}){
      notation(ctx,p,[frac(["g",parens("0 + h"),"− g(0)"],"h"),"=",frac(["−2",pow("h",5)],"h")],380,168,{size:60,width:677});
      notation(ctx,p,"h ≠ 0",380,316,{size:42,ink:p.mark});
    },
    fields:[term("rate","g′(x)","x","-10x^4",{wrong:"Der Faktor −2 bleibt erhalten. Fünf gleiche Grenzwerte mit je vier Faktoren x kommen dazu."}),
      number("zero","g′(0)",0,{wrong:"Jeder der vier Faktoren x ist am Ursprung null."}),
      choice("test","Direkte Kontrolle",{zero:"Bei h = 0 kann ich 0/0 als null lesen.",divide:"Für h ≠ 0 bleibt −2h⁴. Der Grenzwert ist null.",gone:"Der Quotient hat die Lücke h = 0. Daher fehlt die Ableitung."},"divide",{wrong:"Unterscheide den Wert eines Quotienten von seinem Grenzwert."})],
    hint:"Setze x = 0 schon vor der Entwicklung ein. Die Differenz im Zähler besteht dann nur aus dem Term −2h⁵.",
    solution:"g′(x) = −10x⁴, also g′(0) = 0. Direkt an der Stelle null geht −2h⁴ von beiden Seiten gegen null. Eine waagerechte Tangente ist hier kein Hoch- oder Tiefpunkt. Der Graph wechselt am Ursprung das Vorzeichen."}
]});
