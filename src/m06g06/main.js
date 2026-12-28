import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { pumpComparison } from "../../shared/math/scenes/equal-pumps.js";

const frames=pumpComparison();
const litres=(id,title,answer,wrong)=>number(id,title,answer,{unit:"l",wrong});
const time=(id,title,answer,wrong)=>number(id,title,answer,{unit:"min",wrong});
exercise({decoration:false,steps:[
  {title:"Gleiche Zeit",tag:"Menge",
    question:"Links läuft eine Pumpe, rechts laufen zwei. Jede fördert gleichmäßig 3 Liter pro Minute. Alle starten zusammen und laufen drei Minuten. Wie viel Wasser landet in jedem leeren Fass?",
    widget:reveal(frames({minutes:3,alt:"Zwei leere Fässer für je 24 Liter. Links ein Rohr, rechts zwei.",
      explain:"Die Fässer werden drei Minuten lang gefüllt. Links sind es neun Liter, rechts achtzehn."})),
    fields:[litres("left","Mit einer Pumpe",9,"Jede der drei Minuten kommen drei Liter dazu."),
      litres("right","Mit zwei Pumpen",18,"Beide Pumpen laufen je drei Minuten. Addiere ihre Beiträge."),
      choice("rule","Bei gleicher Laufzeit ist die geförderte Menge zur Pumpenzahl …",{
        direct:"direkt proportional",inv:"umgekehrt proportional",none:"weder noch"},"direct",
        {wrong:"Vergleiche bei doppelter Pumpenzahl die neu hinzugekommene Menge."})],
    hint:"Wie viel fördert eine einzelne Pumpe in den drei Minuten? Auch die zweite Pumpe läuft so lange.",
    solution:"Eine Pumpe fördert 3 · 3 l = 9 l. Zwei fördern je 9 l, zusammen 18 l. Gleiche Zeit und gleiche Leistung pro Pumpe bedeuten hier doppelt so viel Wasser."},
  {title:"Gleiches Ziel",tag:"Zeit",
    question:"Dieselben Pumpen füllen jetzt leere Fässer bis zur Marke für 24 Liter. Jede Pumpe fördert weiter 3 Liter pro Minute. Wie lange braucht jede Seite, wenn wir sie beim Erreichen der Marke stoppen?",
    widget:reveal(frames({alt:"Beide Fässer sind leer. In jedes passen genau 24 Liter.",
      explain:"Bei zwei Pumpen stoppt der Zufluss nach vier Minuten. Nach acht Minuten ist auch das linke Fass voll."})),
    fields:[time("one","Mit einer Pumpe",8,"Wie oft passen drei Liter in 24 Liter?"),
      time("two","Mit zwei Pumpen",4,"Rechts kommen pro Minute sechs Liter an."),
      choice("why","Was bleibt gleich?",{time:"Die Laufzeit beider Seiten",ratio:"Minuten geteilt durch Pumpenzahl",product:"Pumpenzahl mal Minuten"},"product",
        {wrong:"Links arbeitet eine Pumpe die ganze Zeit. Rechts teilen sich zwei Pumpen dieselbe Arbeit."})],
    hint:"Vergleiche nur diese beiden Befüllungen. Wenn pro Minute doppelt so viel ankommt, was bedeutet das für die Zeit bis zur selben Marke?",
    solution:"Links dauert es 24 : 3 = 8 Minuten, rechts 24 : 6 = 4 Minuten. Die Zeit ist zur Pumpenzahl umgekehrt proportional. 1 · 8 = 2 · 4. Rechts ist die Arbeit nach der Hälfte der Zeit getan."},
  {title:"Vor dem Start schon sechs Liter",tag:"Vorrat",
    question:"In jedem Fass stehen bereits 6 Liter. Wieder laufen alle Pumpen drei Minuten mit je 3 Litern pro Minute. Alia sagt, rechts sei dann doppelt so viel im Fass wie links. Hat sie recht?",
    widget:reveal(frames({initial:6,minutes:3,alt:"An beiden Fässern markiert ein goldener Strich den Anfangsstand von sechs Litern.",
      explain:"Beide beginnen mit sechs Litern. Links kommen neun hinzu, rechts achtzehn. Die Endstände sind fünfzehn und vierundzwanzig Liter."})),
    fields:[litres("first","Links insgesamt",15,"Addiere zum Anfangsstand den Zufluss einer Pumpe in drei Minuten."),
      litres("other","Rechts insgesamt",24,"Rechts stehen am Anfang ebenfalls sechs Liter. Dazu kommen die Beiträge beider Pumpen."),
      choice("claim","Was verdoppelt sich?",{all:"Der gesamte Inhalt",add:"Nur die neu geförderte Menge",start:"Auch der Startvorrat"},"add",
        {wrong:"Den gelb markierten Startvorrat gibt es in jedem Fass nur einmal."})],
    hint:"Ziehe eine Linie zwischen dem Wasser, das schon vorher da war, und dem neuen Wasser.",
    solution:"Links sind es 6 + 9 = 15 Liter, rechts 6 + 18 = 24 Liter. Doppelt so viel wären 30 Liter. Die zusätzlichen Pumpen verdoppeln nur den Zufluss. Der Anfangsbestand ist auf beiden Seiten gleich."},
  {title:"Ein gemeinsamer Schlauch",tag:"Grenze",
    question:"Eine Pumpe allein schafft weiterhin 3 Liter pro Minute. Rechts liefert der gemeinsame Schlauch bei zwei Pumpen aber insgesamt nur 4 Liter pro Minute. Wie lange brauchen beide zusammen für 24 Liter ausgehend von null?",
    widget:reveal(frames({second:2,alt:"Wieder zwei leere Fässer mit dem Ziel 24 Liter. Beide Pumpen rechts teilen sich den verfügbaren Zufluss.",
      explain:"Das rechte Fass ist erst nach sechs Minuten voll, das linke nach acht."})),
    fields:[time("slow","Laufzeit rechts",6,"Hier kommen zusammen nur vier Liter je Minute an. Teile 24 durch diese gemeinsame Menge."),
      choice("assumption","Welche Voraussetzung ist weggefallen?",{size:"Die Fässer haben dasselbe Ziel.",
        fixed:"Jede Pumpe liefert im gemeinsamen Betrieb so viel wie allein.",empty:"Beide Fässer sind anfangs leer."},"fixed",
        {wrong:"Vergleiche die Leistung von zwei Pumpen mit der doppelten Einzelleistung."})],
    hint:"Der Schlauch begrenzt die Fördermenge. Rechne mit der tatsächlichen Menge pro Minute.",
    solution:"24 : 4 = 6 Minuten. Die Fördermenge ist von 3 auf 4 Liter je Minute gestiegen. Für die Halbierung der Zeit müsste sie von 3 auf 6 steigen."}
],ending:"Bevor du den Dreisatz verwendest, frage, was feststeht. Vergleiche dieselbe Zeit oder dieselbe Menge. Prüfe außerdem, ob die einzelne Pumpe ihre Leistung behält."});
