import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { halvingLog,neededHalvings } from "../../shared/math/models/halving-log.js";
import { bracketLadder } from "../../shared/math/view/bracket-ladder.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,sub } from "../../shared/math/view/notation.js";

const sequence=halvingLog(schoolPolynomial("2−x²").exact,1,2,4);
const target=neededHalvings(5,"1/64");
exercise({decoration:false,lead:"f sei auf [a₀, b₀] stetig, mit entgegengesetzten Vorzeichen an den beiden Rändern. Die Anfangsbreite L = b₀ − a₀ ist positiv. Wir zählen ab n = 0.",
  steps:[
    {tag:"Vorzeichen",title:"Darf die linke Seite positiv sein?",question:"In der Skizze fällt die Funktion durch null. Beurteile die beiden möglichen Vereinfachungen vor dem allgemeinen Beweis.",
      paint({ctx,p}){bracketLadder(ctx,p,sequence.brackets,{center:true,showBound:true});},paper:"meadow",
      alt:"Verschachtelte Intervalle mit positivem Funktionswert am linken Rand und negativem am rechten. In jeder Zeile ist die Mitte markiert.",
      fields:[choice("flip","Falls f(a₀) > 0 und f(b₀) < 0 gilt, …",{exchange:"schreibe ich die Randwerte in umgekehrter Reihenfolge an, die Eingaben bleiben an ihrem Platz.",negate:"betrachte ich −f. Nullstellen und die Hälfte mit dem Wechsel bleiben dieselben.",none:"kann die Halbierung nicht funktionieren."},"negate",
        {wrong:"Gesucht ist eine Änderung beider Vorzeichen, die alle Eingaben an ihrem Ort lässt."}),
        choice("hit","Wenn eine getestete Mitte bereits null liefert, …",{keep:"brauche ich immer noch entgegengesetzte Vorzeichen.",stop:"ist der Fehler dieser Mitte null. Für die Garantie darf ich den Treffer fortan beibehalten.",unique:"ist bewiesen, dass es keine weitere Nullstelle gibt."},"stop",
          {wrong:"Ein genauer Treffer beantwortet die Suche nach einer Nullstelle. Was weißt du über andere Stellen?"})],
      hint:"Die Gleichungen f(x) = 0 und −f(x) = 0 haben die gleiche Lösungsmenge.",
      solution:"Durch −f dürfen wir für den Beweis f(a₀) < 0 < f(b₀) annehmen. Bei einem Treffer ist die Suche beendet. Ein unverändert wiederholter Treffer hat Fehler null und erfüllt jede positive Fehlerschranke."},
    proof({tag:"Schachtelung",title:"Wo wird Stetigkeit gebraucht?",question:"Nimm ohne Einschränkung f(a₀) < 0 < f(b₀) an. Keine getestete Mitte trifft genau. Zeige, dass die Mitten gegen eine Nullstelle ξ konvergieren und dass |mₙ − ξ| ≤ L / 2ⁿ⁺¹ gilt.",
      cards:{
        continuous:{text:"Stetigkeit liefert f(aₙ) → f(ξ) und f(bₙ) → f(ξ). Aus den Vorzeichen folgt f(ξ) ≤ 0 und f(ξ) ≥ 0, also f(ξ) = 0.",needs:["limit"]},
        width:{text:"Jeder Schritt halbiert die Breite. Durch Induktion gilt bₙ − aₙ = L / 2ⁿ. Diese Breiten gehen gegen null.",needs:["keep"]},
        wrong:{text:"Die Randwerte haben verschiedene Vorzeichen. Daher muss genau eine Nullstelle im gesamten Anfangsintervall liegen.",error:"Der Vorzeichenwechsel sichert mit Stetigkeit mindestens eine Nullstelle. Für die Eindeutigkeit im Anfangsintervall fehlt eine weitere Annahme."},
        midpoint:{text:"Jeder Punkt im Intervall ist höchstens die halbe Breite von mₙ = (aₙ + bₙ)/2 entfernt. Für ξ folgt |mₙ − ξ| ≤ L / 2ⁿ⁺¹.",needs:["limit"]},
        keep:{text:"Genau ein Randwert hat das Vorzeichen von f(mₙ). Ersetze den zugehörigen Rand durch die Mitte mₙ. Damit gilt stets f(aₙ) < 0 < f(bₙ) und jedes abgeschlossene Intervall liegt im vorigen."},
        squeeze:{text:"Die Fehlerschranke geht gegen null. Also konvergiert mₙ gegen die gefundene Nullstelle ξ.",needs:["midpoint","continuous"]},
        monotone:{text:"Die linke Randfolge steigt oder bleibt gleich, die rechte fällt oder bleibt gleich. Beide sind durch die Anfangsränder beschränkt und konvergieren in ℝ.",needs:["keep"]},
        strict:{text:"Beim Grenzübergang bleiben beide strengen Ungleichungen streng. Also kann es keinen gemeinsamen Grenzwert geben.",error:"Die Folge 1/n ist stets positiv und geht doch gegen 0. Im Grenzwert erhältst du zunächst nur eine schwache Ungleichung."},
        limit:{text:"Wegen der verschwindenden Differenz haben die Randfolgen denselben Grenzwert ξ. Für jedes feste n liegen alle späteren Ränder in [aₙ, bₙ]. Das abgeschlossene Intervall enthält daher auch ξ.",needs:["width","monotone"]}
      },
      hint:"Die Vollständigkeit von ℝ sichert Grenzwerte monotoner beschränkter Folgen. Erst danach muss der Funktionswert am gemeinsamen Grenzwert untersucht werden.",
      solution:"Das Beibehalten des Wechsels schachtelt die abgeschlossenen Intervalle. Die beschränkten monotonen Randfolgen konvergieren. Weil bₙ − aₙ = L/2ⁿ gegen null geht, haben sie denselben Grenzwert ξ in jedem Intervall. Stetigkeit überträgt beide einseitigen Vorzeichen als f(ξ) ≤ 0 ≤ f(ξ). Folglich ist ξ eine Nullstelle. Ihr Abstand zur Mitte beträgt höchstens die halbe Breite L/2ⁿ⁺¹. Diese geht gegen null.",
      criteria:["Ich sichere Wechsel und Schachtelung in jedem Schritt.","Ich begründe die Existenz eines gemeinsamen Punkts aller Intervalle mit der Vollständigkeit von ℝ.","Ich zeige mithilfe der Stetigkeit, dass dieser Punkt eine Nullstelle ist.","Ich beweise die Schranke für die Mitte und daraus die Konvergenz."]}),
    {tag:"Genauigkeit",title:"Wann ist das Versprechen erfüllt?",question:"Sei L = 5. Der garantierte Fehler soll höchstens 1/64 sein. Gib die kleinste Schrittzahl an, die allein aus der Breite dafür reicht. Begründe, weshalb der vorige Schritt die Garantie verfehlt.",
      paint({ctx,p,m}){mathLines(ctx,p,m,[[0,[sub("L","n"),"=",frac(5,pow(2,"n"))]],
        [0,["|",sub("m","n"),"− ξ | ≤",frac(sub("L","n"),2)]]],{size:44})},paper:"tide",
      alt:"Nach n Schritten beträgt die Breite fünf geteilt durch zwei hoch n. Der Fehler ist höchstens die halbe Breite.",
      fields:[number("n","Erste sichere Schrittzahl",target.n,{wrong:"Löse 2^(n+1) ≥ 5 · 64 und kontrolliere auch den Vorgänger."}),
        number("before","Fehlerschranke im vorigen Schritt",target.previous,{wrong:"Setze n − 1 statt n in die Schranke für den Fehler ein."}),
        number("after","Fehlerschranke im ersten sicheren Schritt",target.error,{wrong:"Halbiere die vorige Schranke. Du kannst einen Bruch eingeben."}),
        choice("claim","Was wäre schon früher möglich?",{never:"Vor der garantierten Schrittzahl kann die Mitte niemals nah genug sein.",possible:"Sie kann längst nah genug sein. Die Breite allein beweist das vorher noch nicht.",all:"Alle Nullstellen des ursprünglichen Intervalls müssen nahe der neuen Mitte liegen."},"possible",
          {wrong:"Eine obere Grenze darf größer sein als der wirkliche Fehler. Außerdem verwirft die Suche Teile des ursprünglichen Intervalls."})],
      hint:"Vergleiche 256 und 512 mit 320. Beachte die zusätzliche Zwei im Nenner.",
      solution:"Es muss 2ⁿ⁺¹ ≥ 320 gelten. Für n = 7 ist 5/256 größer als 1/64. Für n = 8 ist 5/512 kleiner als 1/64. Der tatsächliche Fehler kann schon früher kleiner sein. Die Schranke gilt für die in der Schachtelung behaltene Nullstelle."}
  ],ending:"Die Intervalle bestimmen genau einen Grenzpunkt. Die Funktion darf im ersten Intervall trotzdem mehrere Nullstellen haben."});
