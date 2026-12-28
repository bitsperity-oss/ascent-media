import { exercise } from "../../shared/math/tasks/exercise.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { commonUnit } from "../../shared/math/tasks/common-unit.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { alignedGrid } from "../../shared/math/models/aligned-grid.js";
import { gauge } from "../../shared/math/scenes/aligned-grid.js";
import { polynomial } from "../../shared/math/core/expression.js";

const draw=gauge();
const read=({n=6})=>alignedGrid(4,6,n);
const many=({n})=>{
  const g=read({n});
  return g.n+" Abschnitte. "+[g.first,g.second].map(r=>r.all?
    "Alle Marken der "+r.d+"er-Einteilung passen.":
    "Die erste Marke der "+r.d+"er-Einteilung fehlt.").join(" ");
};
const steps=(key,k,name)=>number(key,"Abschnitte pro "+name,0,{check:(s,v)=>{
  const g=read(v);
  if(g.n%k)return "Die erste Marke für ein "+name+" wird verfehlt. Ändere die Einteilung am Lineal.";
  return polynomial(s)[0].equals(g.n/k)||"Die ganze Leiste hat "+g.n+" Abschnitte. Teile diese Anzahl durch "+k+".";
}});
const overlay=(a,b,n,explain)=>reveal({duration:3.2,
  alt:"Oben "+a+" und unten "+b+" gleich große Teile der gleichen Länge. Die Einteilung des Lineals ist noch verdeckt.",
  explain,paint({ctx,p,m,model}){draw(ctx,p,a,b,n,{reveal:model.show?m.range(0,2):0});}});
exercise({decoration:false,steps:[
  {title:"Kein Strich darf fehlen",tag:"Anlegen",
    question:"Stelle das Lineal so ein, dass jede Marke beider Bänder auf einen Strich trifft. Volle Punkte zeigen Treffer, leere Rauten zeigen Lücken. Wie viele Abschnitte deines Lineals bilden je ein Viertel und ein Sechstel?",
    widget:adjust({paper:"linen",alt:"Zwei gleich lange Bänder über und unter einem Lineal.",describe:many,
      controls:[{key:"n",min:2,max:30,start:6,label:"Abschnitte am Lineal",format:n=>String(n)}],
      paint({ctx,p,model}){draw(ctx,p,4,6,model.positions.n);}}),
    fields:[steps("four",4,"Viertel"),steps("six",6,"Sechstel")],
    hint:"Wenn die Leiste 8 Abschnitte hat, passen alle Viertel. Probiere weitere Vielfache von 4, bis auch alle Sechstel passen.",
    solution:"Die Einteilung muss sich ohne Rest in vier und auch in sechs Gruppen zerlegen lassen. Bei 12 Strichen nach dem Start sind es 3 Schritte pro Viertel und 2 pro Sechstel. Auch 24 Abschnitte passen, dann sind es 6 und 4."},
  {title:"Die gröbste passende Einteilung",tag:"Begründen",
    question:"Aus der Werkstatt kommen fünf Lineale mit gleich langen Abschnitten. Welche passen zu beiden Bändern? Gib auch die kleinste passende positive Anzahl an und begründe sie.",
    widget:overlay(4,6,12,"Von den Vielfachen 4, 8, 12 ist erst 12 auch durch 6 teilbar. Alle Marken treffen Striche."),
    fields:[multi("all","Alle passenden Anzahlen",{a:"6",b:"12",c:"18",d:"24",e:"36"},["b","d","e"],
      {wrong:"Für jedes Lineal müssen beide Divisionen durch 4 und durch 6 ohne Rest aufgehen."}),
      number("least","Kleinste passende Anzahl",alignedGrid(4,6,6).least,{wrong:"Teste nacheinander 4, 8 und 12. Wann geht auch das Teilen durch 6 auf?"}),
      choice("why","Warum gibt es kein gröberes passendes Lineal?",{first:"6 ist größer als 4.",second:"Erst das dritte positive Vielfache von 4 lässt sich auch durch 6 teilen.",third:"4 · 6 ist immer die kleinste Möglichkeit."},"second",
        {wrong:"Ein gemeinsames Vielfaches kann kleiner als das Produkt sein. Prüfe, welche Vielfachen unter deiner Lösung fehlen."})],
    hint:"Zähle in Viererschritten. Welche dieser Zahlen hörst du auch, wenn du in Sechserschritten zählst?",
    solution:"12, 24 und 36 sind gemeinsame Vielfache von 4 und 6. Unter 12 gibt es nur die positiven Vierervielfachen 4 und 8. Beide passen nicht zur Sechserteilung. Daher ist das kleinste gemeinsame Vielfache, kurz kgV, gleich 12."},
  {title:"Zwei neue Bänder",tag:"Umbauen",
    question:"Schreibe 3/8 und 5/6 mit demselben Nenner. Wähle selbst einen passenden Nenner bis 72. Die kleinste gemeinsame Möglichkeit für die gegebenen Nenner heißt Hauptnenner.",
    widget:overlay(8,6,24,"Das kleinste passende Lineal hat 24 Felder. Drei Achtel reichen bis Feld neun, fünf Sechstel bis Feld zwanzig."),
    fields:commonUnit([3,8],[5,6],{max:72}),
    hint:"Suche ein Vielfaches von acht, das auch ein Vielfaches von sechs ist. Verändere anschließend jeden Zähler passend zu seinem Nenner.",
    solution:"Zum Beispiel 24. Erweitere 3/8 mit 3 und 5/6 mit 4. Das ergibt 9/24 und 20/24. Auch 48 oder 72 passen. Der Hauptnenner 24 ist das kgV, weil weder 8 noch 16 ein Vielfaches von 6 ist."}
],ending:"Ein gemeinsamer Nenner gibt beiden Brüchen dieselbe Zähleinheit. Der Hauptnenner kommt dabei mit den wenigsten Abschnitten aus."});
