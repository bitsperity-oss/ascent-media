import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { rootRule } from "../../shared/math/tasks/root-rule.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { reflectGraph } from "../../shared/math/view/inverse.js";
import { testLine } from "../../shared/math/view/test-line.js";
import { notation,pow,parens,root } from "../../shared/math/view/notation.js";
import { label,group,line } from "../../shared/math/view/draw.js";

const f=vertexForm(1,2,1);
const g=plane([-2,6],[-2,6],[54,48,302,302],true);
const path=Array.from({length:151},(_,i)=>{
  const x=2-Math.sqrt(5)*i/150;
  return g.point(x,f.value(x));
});
const expr=[pow(parens("x − 2"),2),"+ 1"];
exercise({decoration:false,
 lead:"Ein Schieber läuft bis zum Anschlag bei x = 2. Seine Anzeige folgt y = (x − 2)² + 1. Du siehst nur die Anzeige. Aus ihr sollst du die Position x ≤ 2 bestimmen.",
 steps:[
 {tag:"Anschlag",title:"Ein Anschlag, zwei rechnerische Lösungen",question:"Wie klein kann die Anzeige werden? Bestimme bei der Anzeige 5 die zulässige Position und die zweite, mechanisch ausgeschlossene Position.",
  paper:"linen",alt:"Die Parabel hat den Scheitel (2 | 1). Der Bereich rechts von x = 2 ist gestrichelt.",
  paint({ctx,p,model}){
    coordinateWindow(ctx,p,g,{size:21});
    parabola(ctx,p,g,f,{right:2,vertex:true});
    parabola(ctx,p,g,f,{left:2,ink:p.other,dash:[7,9]});
    if(model.done)testLine(ctx,p,g,5,[0,4],{ink:p.ink});
    notation(ctx,p,["y","=",expr],568,89,{size:35,width:313});
    label(ctx,"x ≤ 2",568,195,{size:41,color:p.mark});
    line(ctx,[[434,256],[700,256]],p.grid,2);
    label(ctx,model.done?"0 erlaubt · 4 gesperrt":"y = 5",568,320,{size:32,color:p.ink,max:316});
  },
  fields:[number("min","Kleinste Anzeige",1,{wrong:"Das Quadrat kann null werden. Welcher Summand bleibt dann übrig?"}),
    number("valid","Erlaubtes x für y = 5",0,{wrong:"Suche die Position zwei Einheiten links vom Anschlag."}),
    number("other","Ausgeschlossenes x für y = 5",4,{wrong:"Die zweite Lösung liegt ebenso weit rechts von zwei."})],
  hint:"Ziehe eins ab. Ein Quadrat ist vier, wenn seine Basis zwei oder minus zwei ist.",
  solution:"Das Minimum 1 entsteht bei x = 2. Bei der Anzeige 5 ist (x − 2)² = 4. Also x = 0 oder x = 4. Nur null ist höchstens zwei. Bei noch weiter links liegenden Positionen wächst die Anzeige ohne Grenze."},
 {tag:"Umkehrung",title:"Schreibe die Umkehrfunktion",question:"Für welche Anzeigen y funktioniert der Rückweg? Gib x als Term in y ein. Verwende √(…) oder sqrt(…). Begründe das Vorzeichen.",
  widget:reveal({paper:"tide",duration:4,alt:"Der linke Ast mit der Marke (0 | 5) wartet an der Diagonalen y = x.",
    explain:"Durch die Spiegelung kommt (0 | 5) nach (5 | 0). Der Wurzelgraph beginnt bei (1 | 2) und fällt nach rechts.",
    paint({ctx,p,m,model}){
      coordinateWindow(ctx,p,g,{size:21});
      const phase=m.range(.1,3.8);
      reflectGraph(ctx,p,g,path,[0,5],{phase,ink:phase?p.other:p.mark});
      notation(ctx,p,["y − 1","=",pow(parens("x − 2"),2)],569,89,{size:32,width:335});
      notation(ctx,p,"x − 2 ≤ 0",569,191,{size:34,ink:p.mark});
      if(!model.show)notation(ctx,p,"x = ?",569,311,{size:40});
      group(ctx,{opacity:m.range(1.7,3.5)},()=>notation(ctx,p,["x = 2 −",root("y − 1")],569,311,{size:35,width:314,ink:p.other}));
    }}),
  fields:[
    choice("d","Definitionsmenge der Umkehrung",{a:"y ≤ 2",b:"y ≥ 1",c:"y > 1"},"b",{wrong:"Prüfe auch die Anzeige am Anschlag."}),
    rootRule("rule","Position x =","y","2-sqrt(y-1)"),
    choice("why","Begründung",{a:"x − 2 ist nie positiv. Daher ist es das Negative der nichtnegativen Wurzel.",b:"Die Quadratwurzel liefert immer die kleinere der beiden Lösungen.",c:"Zu y > 1 sind beide Vorzeichen erlaubt."},"a",{wrong:"Die Wurzel selbst ist nichtnegativ. Entscheidend ist das Vorzeichen von x − 2."})],
  hint:"Aus (x − 2)² = y − 1 folgt |x − 2| = √(y − 1). Wie löst du den Betrag für x ≤ 2 auf?",
  solution:"Auf der linken Seite gilt x − 2 ≤ 0. Darum ist 2 − x = √(y − 1). Also x = 2 − √(y − 1) für y ≥ 1. Die Umkehrung hat die Wertemenge (−∞, 2]. Bei y = 5 erhältst du wieder x = 0."},
 {tag:"Probe",title:"Prüfe beide Richtungen",question:"Bezeichne die Rückrechnung mit r. Welche Vereinfachung gilt für alle x ≤ 2? Warum kommt auch jede Anzeige y ≥ 1 zurück? Gib zum Schluss den Punkt des Graphen von r für die Anzeige 10 an.",
  paper:"dusk",alt:"Die Rückrechnung nach dem Messen ergibt 2 minus Wurzel aus (x − 2)². Die Messung nach der Rückrechnung ergibt (−√(y − 1))² + 1.",
  paint({ctx,p,model}){
    const rows=[["r(f(x))","=","2 −",root(pow(parens("x − 2"),2))],["f(r(y))","=",pow(parens(["−",root("y − 1")]),2),"+ 1"]];
    for(const [i,t] of rows.entries()){
      notation(ctx,p,t,380,74+i*198,{size:41,width:665,height:105});
      if(model.done)notation(ctx,p,i?"= y − 1 + 1 = y":"= 2 − (2 − x) = x",380,158+i*198,{size:32,ink:p.other});
    }
  },
  fields:[
    choice("abs","√((x − 2)²) ist hier",{a:"x − 2",b:"2 − x",c:"x + 2"},"b",{wrong:"Die Wurzel des Quadrats ist der Betrag. Teste mit x = −1."}),
    choice("reverse","Warum gilt f(r(y)) = y?",{yes:"Quadrat und Wurzel heben sich für y − 1 ≥ 0 auf. Das Minus verschwindet beim Quadrieren.",no:"Eine Quadratwurzel kann auch negative reelle Zahlen rückgängig machen."},"yes",{wrong:"Zuerst muss die Wurzel reell definiert sein."}),
    point("test","Punkt (y | r(y))",[10,-1],{wrong:"Die Eingabe von r ist die Anzeige. 10 − 1 ist neun. Prüfe, welche Seite der Parabel gewählt ist."})],
  hint:"Teste zuerst x = 0. Die Wurzel aus dem Quadrat muss zwei sein. Setze danach die Position aus der Rückrechnung in die Messformel ein.",
  solution:"Für x ≤ 2 ist |x − 2| = 2 − x, also r(f(x)) = 2 − (2 − x) = x. Für y ≥ 1 ergibt f(r(y)) = (−√(y − 1))² + 1 = y. Der neue Punkt (10 | −1) spiegelt (−1 | 10)."}
 ]});
