import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,multi,number,writing } from "../../shared/math/tasks/answer.js";
import { primeProduct,whole } from "../../shared/math/tasks/natural.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { shortSides,twoBranches,trialRectangle } from "../../shared/math/scenes/factors.js";

const stock=s=>whole(s,4,60);
function witness({ctx,p,model}){
  const n=stock(model.values.n)??13,d=whole(model.values.d,2,n-1);
  trialRectangle(ctx,p,n,d);
}

exercise({decoration:false,steps:[
  {title:"Alle Rechtecke mit zwölf Plätzen",tag:"Teiler",
    question:"Wähle alle Rechtecke aus, die genau zwölf Bohnen aufnehmen. Ein Platz für jede Bohne, keine Lücke. Gedrehte Rechtecke zählen wir nur einmal.",
    fields:[multi("pairs","Welche Seitenlängen passen?",{a:"1 und 12",b:"2 und 6",c:"3 und 5",d:"3 und 4",e:"4 und 4"},["a","b","d"],
      {wrong:"Bilde für jedes Paar das Produkt. Es muss genau zwölf ergeben."})],
    widget:reveal(shortSides(12)),hint:"Probiere zuerst kurze Seiten der Länge 1, dann 2 und 3. Schon 4 · 4 wäre größer als zwölf.",
    solution:"1 · 12, 2 · 6 und 3 · 4 sind alle Möglichkeiten. Beide Seitenlängen sind Teiler von 12. Damit sind 1, 2, 3, 4, 6 und 12 alle positiven Teiler."},
  {title:"Warum reicht das Probieren hier?",tag:"Primzahl",
    question:"Eine natürliche Zahl mit genau zwei verschiedenen positiven Teilern heißt Primzahl. Mit 13 Bohnen bleibt bei zwei und bei drei Reihen jeweils eine übrig. Was beweist, dass 13 prim ist? Wie passt die 1 dazu?",
    fields:[choice("prime","Begründung für 13",{odd:"Die letzte Ziffer ist ungerade.",tested:"Ab vier auf der kurzen Seite bräuchte ich mindestens 16 Plätze.",few:"Ich habe kein anderes Rechteck gefunden."},"tested",{wrong:"Nenne eine Grenze. Wie groß wäre das kleinste Rechteck mit beiden Seiten mindestens vier?"}),
      choice("one","Was gilt für 1?",{prime:"1 ist prim, denn 1 · 1 passt.",single:"1 hat nur einen positiven Teiler.",none:"1 hat keinen Teiler."},"single",{wrong:"Schreibe die beiden Seitenlängen zu 1 · 1 auf. Sind die Zahlen verschieden?"})],
    widget:reveal(shortSides(13)),hint:"Für 13 passt 1 · 13. Die Seiten 2 und 3 hast du geprüft. Danach sind beide Seiten mindestens 4.",
    solution:"Nur 1 · 13 passt. Damit sind 1 und 13 die einzigen positiven Teiler. Bei 1 · 1 gibt es nur einen einzigen verschiedenen Teiler. 1 ist weder prim noch zusammengesetzt."},
  {title:"Bis zu den letzten Zweigen",tag:"Faktoren",
    question:"Wir zerlegen 60 zuerst in 6 · 10. Spalte beide Faktoren so lange, bis nur Primzahlen stehen. Schreibe dein ganzes Produkt auf. Du darfst gleiche Faktoren als Potenz schreiben.",
    fields:[primeProduct("factor","Primfaktorzerlegung von 60",60)],
    widget:reveal(twoBranches(6,10)),hint:"6 ist durch 2 teilbar. Auch 10 hat die 2 als Teiler. Achte darauf, wie oft eine Primzahl am Ende vorkommt.",
    solution:"6 = 2 · 3 und 10 = 2 · 5. Also 60 = 2 · 2 · 3 · 5 = 2² · 3 · 5. Auch über 4 · 15 kommst du nach dem Umordnen zu denselben Primfaktoren."},
  {title:"Eine Regel auf dem Prüfstand",tag:"Gegenfall",
    question:"„Jede Zahl größer als drei, die weder durch zwei noch durch drei teilbar ist, ist prim.“ Widerlege das. Wähle eine passende Zahl bis 60 und zeige mit einem Teiler, wie du sie als Rechteck aus mehreren Reihen und Spalten legen kannst.",
    fields:[number("n","Dein Beispiel",49,{keypad:"numeric",check:s=>{
      const n=stock(s);
      if(!n)return "Nimm eine ganze Zahl von 4 bis 60.";
      return n%2&&n%3?true:"Diese Zahl ist durch 2 oder 3 teilbar. Über sie sagt die Regel nichts.";
    }}),number("d","Teiler zwischen 1 und deiner Zahl",7,{keypad:"numeric",check:(s,v)=>{
      const n=stock(v.n),d=n&&whole(s,2,n-1);
      if(!d)return "Wir brauchen auf beiden Seiten mindestens zwei Plätze.";
      return n%d===0||"Diese Länge lässt einen Rest. Prüfe einen anderen Teiler oder eine andere Zahl.";
    }}),writing("why","Warum widerlegt dein Beispiel die Regel?")],
    paint:witness,paper:"meadow",alt:record=>{
      const n=stock(record.values.n)??13,d=whole(record.values.d,2,n-1);
      return d&&n%d===0?"Das Rechteck hat die Seiten "+d+" und "+n/d+".":n+" Bohnen. Wähle einen passenden Teiler.";
    },
    hint:"Versuche ein Quadrat mit einer ungeraden Seitenlänge ab fünf. Prüfe auch die Quersumme.",
    solution:"Zum Beispiel 25. Die Zahl ist ungerade, die Quersumme 7 ist kein Vielfaches von drei, aber 25 = 5 · 5. Eine Behauptung über jede solche Zahl scheitert an einem einzigen passenden Gegenbeispiel.",
    criteria:["Ich prüfe, dass meine Zahl weder durch 2 noch durch 3 teilbar ist.","Ich zeige ein Rechteck mit beiden Seiten größer als eins.","Ich erkläre, weshalb die Regel gerade für diese Zahl etwas Falsches vorhersagt."]}
],ending:"Ein Beispiel kann eine Regel widerlegen. Um keine Möglichkeit zu übersehen, brauchst du ein Argument wie die Grenze für die kurze Seite."});
