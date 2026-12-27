import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,box,arrow } from "../../shared/math/view/draw.js";
import { table } from "../../shared/math/view/table.js";
import { valueOfTerm,polynomial } from "../../shared/math/core/expression.js";

const compare=reveal({paper:"night",
 alt:"Erste Gleichung x gleich zwei, zweite Gleichung x mal x gleich zwei mal x. Prüfe jede mit 0 und 2.",
 explain:"Für 0 wird aus der ersten Gleichung 0 gleich 2, aus der zweiten 0 gleich 0. Für 2 stehen 2 gleich 2 und 4 gleich 4.",
 paint({ctx,p,m,model}){
   label(ctx,"x · x = x²",380,45,{size:33,color:p.other,face:"Fraunces"});
   const row=n=>["x","2","x^2","2x"].map(t=>String(valueOfTerm(polynomial(t,"x"),n)));
   const values=[0,2].map(n=>row(n));
   const pair=(i,k)=>model.show?values[i][k]+" = "+values[i][k+1]+" ?":"?";
   table(ctx,p,[["Testwert x",0,2],["x = 2",pair(0,0),pair(1,0)],["x² = 2x",pair(0,2),pair(1,2)]],
    {y:94,h:81,key:215,active:model.show?0:-1,show:(i,j)=>j===0||!model.show?1:m.stagger((j-1)*2+i,.33,.2,.6)});
 }});
const truth=(id,label,yes)=>choice(id,label,{t:"wahr",f:"falsch"},yes?"t":"f",{wrong:
 id==="first0"?"Vergleiche null direkt mit der Zahl rechts.":
 id==="second0"?"Setze null auch im rechten Produkt ein. Was ist zweimal null?":
 "Ersetze jedes x durch 2 und vergleiche die Zahlen auf beiden Seiten."});
exercise({decoration:false,lead:"Wir starten mit x = 2. Beide Seiten werden mit x multipliziert. So entsteht x² = 2x. Dabei ist x² die Abkürzung für x · x.",
 steps:[
  {title:"Vier kleine Proben",tag:"Einsetzen",question:"Ist jede der beiden Aussagen für dieselben Werte wahr? Lege dich zuerst für alle vier Fälle fest.",
   widget:compare,fields:[truth("first0","x = 2 für x = 0",false),truth("second0","x² = 2x für x = 0",true),
    truth("first2","x = 2 für x = 2",true),truth("second2","x² = 2x für x = 2",true)],
   hint:"Rechne beim zweiten Test mit null beide Seiten aus. Auch die rechte Seite enthält ein x.",
   solution:"Für 0 steht einmal 0 = 2, also falsch, dann 0 = 0, also wahr. Für 2 steht 2 = 2 und 4 = 4. Beides stimmt."},
  {title:"Darf der Pfeil zurück?",tag:"Urteil",question:"Welcher Wert kam beim Multiplizieren als Lösung hinzu? Bestimme, wann der umgekehrte Schritt zulässig wäre.",
   paper:"clay",alt:"Ein Pfeil führt von x gleich zwei zu x Quadrat gleich zweimal x. Darüber steht mal x. Der Rückweg ist offen.",
   paint({ctx,p,model}){
     for(const [i,x] of [162,598].entries()){
       box(ctx,x-128,121,256,142,p.paper,21,p.mark);
       label(ctx,i?"x² = 2x":"x = 2",x,193,{size:42,color:p.ink,face:"Fraunces"});
     }
     arrow(ctx,[299,155],[461,155],p.ink,3.8,14);
     label(ctx,"· x",380,110,{size:37,color:p.ink});
     arrow(ctx,[461,231],[299,231],p.mark,3,14,[6,6]);
     label(ctx,model.done?"nur für x ≠ 0":"?",380,309,{size:32,color:p.mark});
   },fields:[number("new","Zusätzliche Lösung",0,{wrong:"Bei welchem Wert ist nur die neue Gleichung erfüllt?"}),
     choice("when","Teilen durch x ist erlaubt …",{all:"für sämtliche Zahlen.",nz:"sobald x ≠ 0 feststeht.",z:"nur für x = 0."},"nz",
      {wrong:"Der Rückweg wäre eine Division. Welche einzige Zahl ist als Divisor ausgeschlossen?"})],
   solution:"0 ist neu. Für jedes x ≠ 0 darfst du in x² = 2x durch x teilen. Dann bleibt nur x = 2. Der Fall x = 0 wurde separat geprüft. Mehr Lösungen gibt es also nicht."}],
 ending:"Aus x = 2 folgt x² = 2x. Umgekehrt gilt es ohne die Einschränkung nicht. Die Probe im Ausgangssatz erkennt die zusätzliche Lösung."});
