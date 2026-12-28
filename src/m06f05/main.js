import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { markedTerm } from "../../shared/math/scenes/marked-term.js";

function inspect(spec){
  return reveal({...markedTerm(spec),requireAnswer:true});
}

exercise({decoration:false,steps:[
  {title:"Welcher Strich gehört zur Drei?",tag:"Vorzeichen",
    question:"Im Term 4 − (−3) stehen zwei Minuszeichen. Lies von links nach rechts. Welches verlangt eine Subtraktion? Welche Zahl wird von der Vier abgezogen?",
    widget:inspect({parts:["4","−","(","−","3",")"],marks:[[1,1,"abziehen"],[3,4,"negative Zahl"]],
      start:"4 − (?)",finish:"4 − (−3) = 4 + 3 = 7",
      alt:"Vier minus Klammer auf minus drei Klammer zu.",explain:"Der erste Strich bedeutet abziehen. Der zweite gehört als Vorzeichen zur Drei."}),
    fields:[choice("op","Subtraktion",{one:"Der erste Strich",two:"Der zweite Strich",both:"Beide Striche"},"one",
      {wrong:"Suche das Minus zwischen der Vier und der eingeklammerten Zahl."}),
      number("value","Abgezogene Zahl",-3,{wrong:"Lies die vollständige Zahl innerhalb der Klammer."}),
      number("end","Ergebnis",7,{wrong:"Kehre eine Änderung von minus drei um. In welche Richtung musst du von der Vier aus gehen?"})],
    hint:"Die Zahl in der Klammer ist eine negative Änderung. Beim Abziehen läufst du ihren Pfeil rückwärts.",
    solution:"Das erste Minus steht zwischen zwei Zahlen. Es verlangt die Subtraktion. Das zweite gehört zu −3. Eine negative Drei abzuziehen wirkt wie drei Schritte nach rechts. 4 − (−3) = 7."},
  {title:"Das Minus vor der Tür",tag:"Klammer",
    question:"Jetzt steht dort −(4 − 3). Das Minus ganz links hat keinen linken Nachbarn. Von welcher Zahl sollst du die Gegenzahl bilden?",
    widget:inspect({parts:["−","(","4","−","3",")"],marks:[[0,0,"Gegenzahl"],[1,5,"Klammerwert"]],
      start:"−(4 − 3) = ?",finish:"−(4 − 3) = −(1) = −1",
      alt:"Minus vor der gesamten Klammer vier minus drei.",explain:"Erst vier minus drei berechnen, dann die Gegenzahl von eins bilden."}),
    fields:[choice("scope","Reichweite des vorderen Minuszeichens",{
      four:"Nur die Vier",three:"Nur die Drei",all:"Der Wert der ganzen Klammer"},"all",
      {wrong:"Lies die Klammer wie ein verschlossenes Päckchen. Wo endet es?"}),
      number("inside","Wert in der Klammer",1,{wrong:"Lass den äußeren Strich zunächst weg."}),
      number("back","Ergebnis mit dem äußeren Minus",-1,{wrong:"Spiegle den Wert der Klammer an der Null."})],
    hint:"Du kannst dir vorne auch 0 − (4 − 3) denken.",
    solution:"Innen steht die Subtraktion 4 − 3 = 1. Das äußere Minus verlangt die Gegenzahl dieses ganzen Wertes. Die Gegenzahl von 1 ist −1. Das gilt auch für das Vorzeichen in −3. Es macht aus 3 die Gegenzahl."},
  {title:"Kann ein Minus vorne positiv enden?",tag:"Gegenprobe",
    question:"Nia behauptet, jeder Term mit einem Minus ganz vorn habe einen negativen Wert. Tausche in der letzten Klammer die Vier und die Drei. Was zeigt −(3 − 4)?",
    widget:inspect({parts:["−","(","3","−","4",")"],marks:[[0,0,"Gegenzahl"],[1,5,"Wert −1"]],
      start:"−(3 − 4) = ?",finish:"−(3 − 4) = −(−1) = 1",
      alt:"Gegenzahl von der Differenz drei minus vier.",explain:"Die Differenz ist negativ. Ihre Gegenzahl liegt rechts von null."}),
    fields:[number("in","Klammerwert",-1,{wrong:"Von drei aus vier Schritte nach links."}),
      number("out","Wert des Terms",1,{wrong:"Spiegle den Klammerwert an der Null."}),
      choice("test","Was entscheidet über das Ergebnis?",{
        left:"Das erste Minus legt bereits ein negatives Ergebnis fest.",
        sign:"Das äußere Minus kehrt den Wert der Klammer um. Aus einem negativen Wert wird ein positiver.",
        count:"Zwei Minuszeichen im Term ergeben immer einen positiven Wert."},"sign",
        {wrong:"Vergleiche mit −(4 − 3). Anzahl und Orte der Minuszeichen sind gleich geblieben."})],
    hint:"Es kommt darauf an, auf welcher Seite der Null die Zahl in der Klammer liegt.",
    solution:"3 − 4 = −1, also gilt −(3 − 4) = −(−1) = 1. Das widerlegt Nias Satz. Und −(3 − 3) ergibt sogar null. Wer nur Striche zählt, übersieht, worauf sie wirken."}
],ending:"Lies zuerst die Klammern. Zwischen Zahlen bedeutet das Minus „abziehen“. Vor einer Zahl oder einem ganzen Ausdruck fordert es die Gegenzahl."});
