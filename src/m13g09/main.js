import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { binomialTable } from "../../shared/math/tasks/binomial-table.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { fromShare } from "../../shared/math/models/binomial-test.js";
import { errorPair } from "../../shared/math/view/error-pair.js";
import { percent } from "../../shared/math/view/rejection.js";
import { table } from "../../shared/math/view/table.js";
import { sowingBowl } from "../../shared/math/material/sowing-bowl.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label } from "../../shared/math/view/draw.js";

function trial(n){
  const rule=fromShare(n,.6);
  const laws=[.5,.7].map(p=>binomialLaw(n,p));
  const graph=errorPair(rule,...laws,{dx:n===100?10:2});
  const power=rule.exact(laws[1]).reject;
  return {n,r:rule.right,laws,graph,power,alpha:graph.alpha,beta:graph.beta};
}
const small=trial(20),large=trial(100),more=trial(21);
const pots=[small,large].map(d=>({pot:sowingBowl(d.n),bits:Array(d.n).fill(0)}));
const pct=(id,label,risk,wrong)=>rounded(id,label,decimal(100*risk.number(),2),{unit:"%",wrong});
function lookup(q,paper){
  const draw=reveal({paper,duration:1.9,
    alt:"Zwei Verteilungen der Keimzahl für n = "+q.n+". Oben gilt die Keimchance 0,5 und unten 0,7. Die Trennlinie liegt vor "+q.r+".",
    explain:"Fehlalarm oben ab "+q.r+" Treffern. Unten übersehen wir die Verbesserung bei höchstens "+(q.r-1)+" Treffern.",
    paint({ctx,p,m,model}){q.graph.paint(ctx,p,{numbers:model.show,progress:model.show?m.range(0,1.9):0});}});
  return binomialTable(draw,q.laws);
}
function answers(q){
  return [pct("alpha","Fehler 1. Art · α",q.alpha,"Unter p = 0,5 zählt die rechte Summe ab der Grenze, einschließlich der Grenze."),
    pct("beta","Fehler 2. Art · β",q.beta,"Wechsle zu p = 0,7. Zähle links nur bis zur Zahl unmittelbar vor der Grenze.")];
}
exercise({decoration:false,lead:"Wir vergleichen zwei feste Modelle. H₀ hat die Keimchance 0,5 und H₁ die Keimchance 0,7. Die Samen keimen unabhängig. Ab einem Anteil von 60 % verwerfen wir H₀. X zählt die Keimlinge.",
  steps:[{tag:"Regel",title:"Dieselbe Schwelle für zwei Versuche",
    question:"Geplant sind entweder 20 oder 100 Samen. Ab welcher ganzen Trefferzahl r gilt jeweils X/n ≥ 0,6? Welche Ereignisse stehen für die Fehler erster und zweiter Art?",
    paper:"night",alt:"Zwei Schalen mit 20 und 100 Samen vor der Aussaat.",
    paint({ctx,p}){
      for(const [i,t] of pots.entries()){
        const x=205+350*i;
        t.pot(ctx,x,173,149,t.bits);
        label(ctx,t.bits.length+" Samen",x,353,{size:31,color:p.ink,weight:600});
      }
    },
    fields:[number("first","Grenze bei n = 20",small.r,{wrong:"Multipliziere 0,6 mit 20. Schon Gleichheit führt zum Verwerfen."}),
      number("next","Grenze bei n = 100",large.r,{wrong:"Wie viele von 100 entsprechen 60 %?"}),
      choice("errors","Fehlerereignisse",{wrong:"α zählt X ≥ r bei 0,7. β zählt X < r bei 0,5.",
        inclusive:"α zählt X ≥ r bei 0,5. β zählt X ≤ r bei 0,7.",
        right:"α zählt X ≥ r bei 0,5. β zählt X ≤ r − 1 bei 0,7."},"right",
        {wrong:"X = r löst die Verwerfung aus. Kann derselbe Wert gleichzeitig zur Entscheidung gegen die Verbesserung gehören?"})],
    hint:"Verwerfen bei wahrer Nullhypothese ist ein Fehlalarm. Nichtverwerfen bei wahrer Alternative übersieht die Verbesserung.",
    solution:"Für 20 ist r = 12, für 100 ist r = 60. Bei p = 0,5 wäre X ≥ r ein Fehler erster Art. Bei p = 0,7 wäre X < r ein Fehler zweiter Art. Die letzte Zahl im zweiten Fall ist r − 1."},
  {tag:"20 Samen",title:"Wie riskant ist die kleine Saat?",
    question:"Nutze für n = 20 die Binomialtabelle unter der Abbildung. Wähle jeweils Modell und Trefferzahl k. Lies die passende Summe ab und gib beide Risiken in Prozent auf zwei Nachkommastellen an. Hält die Regel ein 5-%-Niveau ein?",
    widget:lookup(small,"linen"),fields:[...answers(small),
      choice("level","5-%-Niveau",{yes:"Ja, weil 60 % über dem Erwartungswert von 50 % liegen.",
        no:"Nein, das Risiko erster Art liegt über 5 %.",
        add:"Nein, man muss beide Risiken addieren und mit 5 % vergleichen."},"no",
        {wrong:"Das Niveau begrenzt das Risiko unter H₀ allein. Welche der beiden Rechnungen verwendet p = 0,5?"})],
    hint:"Für α stelle p = 0,5 und k = 12 ein. Lies P(X ≥ 12). Für β wechsle auf 0,7 und nutze k = 11 mit dem Zeichen ≤.",
    solution:"Unter H₀ ergibt P(X ≥ 12) ≈ 25,17 %. Unter H₁ ergibt P(X ≤ 11) ≈ 11,33 %. Die Regel verfehlt das 5-%-Niveau deutlich. Ein Anteil über dem Erwartungswert allein begrenzt das Risiko nicht ausreichend."},
  {tag:"100 Samen",title:"Bleibt die Verbesserung unentdeckt?",
    question:"Berechne für n = 100 beide Fehlerrisiken und zusätzlich die Güte bei p = 0,7. Runde die Prozentwerte am Schluss auf zwei Nachkommastellen.",
    widget:lookup(large,"meadow"),fields:[...answers(large),
      pct("power","Güte bei p = 0,7",large.power,"Die Güte ist die rechte Summe ab 60 unter p = 0,7. Sie ergänzt β zu 100 %.")],
    hint:"Wechsle das Modell und die Grenze. Bei 59 endet der linke Bereich. Die Güte verwendet das Modell der Alternative.",
    solution:"α = P₀(X ≥ 60) ≈ 2,84 %. β = P₁(X ≤ 59) ≈ 1,25 %. Die Güte 1 − β beträgt rund 98,75 %. Beide Fehler sind bei 100 Samen kleiner als bei 20."},
  {tag:"Gegenprobe",title:"Ist jeder zusätzliche Samen besser?",
    question:"Eine Kollegin folgert, jeder einzelne zusätzliche Samen müsse beide Risiken verkleinern. Prüfe n = 21. Finde die kleinste ganze Trefferzahl ab 60 % und berechne β in Prozent auf zwei Nachkommastellen. Bei n = 20 war β etwa 11,33 %.",
    widget:binomialTable(null,more.laws),fields:[
      number("r","Grenze bei 21",more.r,{wrong:"0,6 · 21 ist nicht ganzzahlig. Welche ganze Anzahl erreicht mindestens diesen Wert?"}),
      pct("beta","β bei 21",more.beta,"Verwende p = 0,7 und zähle bis genau eine Stelle unter der neuen Grenze."),
      choice("claim","Schluss",{less:"Beide müssen fallen. Die Streuung allein beweist das.",jump:"Die Grenze springt von 12 auf 13. β steigt hier trotz der zusätzlichen Beobachtung.",
        wrong:"Man darf 12,6 auf 12 abrunden und die bisherige Grenze behalten."},"jump",
        {wrong:"Vergleiche 12/21 tatsächlich mit 0,6. Welche Quote muss der 21er-Versuch zum Verwerfen erreichen?"})],
    hint:"Die Regel verwirft bei X ≥ 12,6, aber es gibt keine 12,6 Keimlinge. Vergleiche P₀,₇(X ≤ 12) bei 21 Samen mit P₀,₇(X ≤ 11) bei 20.",
    solution:"Bei 21 brauchen wir mindestens 13 Keimlinge. β = P₁(X ≤ 12) ≈ 14,77 % steigt. Genau zwölf Erfolge genügten vorher. Ein weiterer Fehlschlag würde nun das Verwerfen verhindern. Der langfristige Vorteil größerer Stichproben bedeutet keinen Rückgang beider Fehler bei jedem Einzelschritt."},
  {tag:"Empfehlung",title:"Was soll die Gärtnerei tun?",
    question:"Das Labor kann entweder 20 oder 100 Samen unterbringen. α darf höchstens 5 %, β bei p = 0,7 höchstens 2 % betragen. Gib eine Empfehlung. Erkläre an der Streuung des Anteils, warum die größere Saat hilft, und nenne eine Grenze des Modells.",
    paper:"linen",alt:"20 Samen mit α rund 25,17 % und β rund 11,33 %. 100 Samen mit α rund 2,84 % und β rund 1,25 %.",
    paint({ctx,p}){
      const data=[small,large];
      table(ctx,p,[["n",20,100],["ab",12,60],["α",...data.map(d=>percent(d.alpha,2))],
        ["β",...data.map(d=>percent(d.beta,2))]],{y:44,h:76,size:31});
    },
    fields:[writing("advice","Deine Empfehlung mit Rechnung")],
    criteria:["Ich prüfe beide geforderten Schranken an der gewählten Anzahl und vergleiche die andere Variante.",
      "Ich verwende √(p(1 − p)/n) und beschreibe den Abstand von 0,6 zu beiden Modellwerten in Einheiten des Standardfehlers.",
      "Ich nenne eine konkrete Gefahr für die Unabhängigkeit oder die gemeinsame Keimchance und eine passende Konsequenz für die Untersuchung."],
    hint:"Der Abstand von 0,6 zu jedem der beiden Modellwerte ist 0,1. Was passiert mit dem Verhältnis Abstand zu Standardfehler, wenn n von 20 auf 100 steigt?",
    solution:"Ich empfehle 100 Samen. 2,84 % liegen unter 5 %, 1,25 % unter 2 %. Mit 20 verfehlen wir beides. Bei festem p sinkt der Standardfehler √(p(1−p)/n) um den Faktor √5. Der Abstand 0,1 zur Schwelle misst dann √5-mal so viele Standardfehler. Eine gemeinsame Pilzinfektion kann die Samen abhängig machen. Deshalb würde ich getrennte, vergleichbare Anzuchtplätze nutzen und die Unabhängigkeit prüfen."}
  ]});
