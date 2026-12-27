import { exercise } from "../../shared/math/tasks/exercise.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { mapping } from "../../shared/math/view/mapping.js";
import { label } from "../../shared/math/view/draw.js";
import { pow,notation } from "../../shared/math/view/notation.js";

const values=["−2","0","2"];
const set=(key,text,answer,wrong)=>solutionSet(key,text,answer,{domain:"R",wrong});
exercise({decoration:false,lead:"Wir suchen alle reellen Lösungen. Schreibe mehrere Werte mit Strichpunkt getrennt. Falls es keine Lösung gibt, schreibe „leer“.",
 steps:[{tag:"Vergleich",title:"Drei Gleichungen, drei verschiedene Anzahlen",question:"Gib zu jeder Gleichung die vollständige Lösungsmenge an. Überlege vor dem Wurzelziehen, was die Potenz mit einem Minuszeichen tut.",
   widget:reveal({paper:"linen",duration:4.7,alt:"Gesucht sind die Lösungen von x⁴ = 16, x³ = −8 und x⁴ = −16.",
    explain:"Bei der vierten Potenz landen −2 und 2 auf 16, null bleibt null. Ein negativer Wert wird nie erreicht.",
    paint({ctx,p,m,model}){
      if(!model.show){
        for(const [i,[ex,v]] of [[4,16],[3,"−8"],[4,"−16"]].entries())notation(ctx,p,[pow("x",ex),"=",v],380,79+i*122,{size:56,ink:i===1?p.other:p.ink});
        return;
      }
      label(ctx,"vierte Potenz",380,39,{color:p.ink,size:30});
      mapping(ctx,p,{left:values,right:["16","0","−16"],pairs:[[0,0],[1,1],[2,0]],time:[m.range(2,4.2),m.range(1,2),m.range(0,1.9)],accent:[0,2],top:100,bottom:336});
    }}),
   fields:[set("pos","x⁴ = 16",[-2,2],"Sowohl 2 als auch seine Gegenzahl haben dasselbe Quadrat. Quadriere es noch einmal."),
    set("odd","x³ = −8",[-2],"Drei negative Faktoren ergeben ein negatives Produkt. Prüfe das Vorzeichen."),
    set("neg","x⁴ = −16",[],"Eine vierte Potenz ist das Quadrat eines Quadrats. Ist ein negatives Ergebnis möglich?")],
   hint:"Schreibe die vierte Potenz als (x²)² und die dritte als x · x².",
   solution:"(−2)⁴ = 2⁴ = 16, also {−2; 2}. Nur −2 ergibt in der dritten Potenz −8. Weil (x²)² ≥ 0 gilt, bleibt die dritte Menge leer."},
 {tag:"Regel",title:"Wie oft kann ein Wert vorkommen?",question:"Vergleiche die Potenzen bei −3 und 3. Wähle eine Regel, die auch für x = 0 stimmt.",
   paper:"meadow",alt:"Beispiele der dritten Potenz für −2, 0 und 2.",
   paint({ctx,p}){
     label(ctx,"dritte Potenz",380,39,{color:p.ink,size:30});
     mapping(ctx,p,{left:values,right:["−8","0","8"],pairs:[[0,0],[1,1],[2,2]],accent:[0],top:100,bottom:336});
   },
   fields:[number("cube","(−3)³",-27,{wrong:"Multipliziere das positive Quadrat 9 noch einmal mit −3."}),
     number("fourth","(−3)⁴",81,{wrong:"Zwei Paare aus je zwei negativen Faktoren ergeben zwei positive Faktoren."}),
     choice("rule","Für positive ganze Exponenten gilt …",{two:"Bei geradem Exponenten gibt es immer zwei Lösungen.",sign:"Bei ungeradem Exponenten bleibt das Vorzeichen erhalten. Bei geradem sind negative Ergebnisse unmöglich.",abs:"Bei ungeradem Exponenten ergeben Gegenzahlen denselben Wert."},"sign",{wrong:"Prüfe 0 und ein Paar von null verschiedener Gegenzahlen."}),
     number("zero","Anzahl der Lösungen von x⁴ = 0",1,{wrong:"0 und −0 bezeichnen dieselbe Zahl."})],
   hint:"Ein negatives Vorzeichen bleibt übrig, wenn du die Faktoren nicht vollständig paarweise zusammenfassen kannst.",
   solution:"Bei 3 und −3 ergeben sich die Kuben 27 und −27, aber jeweils die vierte Potenz 81. Für gerade positive Exponenten gibt es beim Zielwert null nur die Lösung 0. Für ein positives Ziel gibt es zwei, für ein negatives keines."}]});
