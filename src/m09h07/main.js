import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { mapping } from "../../shared/math/view/mapping.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { label,dot,group,box,line } from "../../shared/math/view/draw.js";
import { numberLine } from "../../shared/math/view/plot.js";
import { snowfield,paw } from "../../shared/math/material/snow.js";

const snow=snowfield();
const positions=[-3,-2,2,3],at=x=>380+x*69;
const equation=[pow("x",4),"−",13,pow("x",2),"+ 36 = 0"];
function trail(i,y){
  const shift=Math.sign(positions[i]),d=y-199;
  const x=at(positions[i])+shift*d*(i===1||i===2?-.09:.052)+6*Math.sin(d/38+i)*Math.abs(d)/150;
  return x;
}
function forest(ctx,p,v=0){
  snow(ctx);
  for(let i=0;i<4;i++)for(let j=-6;j<=6;j++){
    const y=199+j*32;
    if(j===0||j===1)continue;
    const x=trail(i,y)+(j%2?4:-4);
    group(ctx,{opacity:Math.abs(j)>=5?1:v},()=>paw(ctx,x,y,13,(trail(i,y-8)-trail(i,y+8))/16));
  }
  numberLine(ctx,-4,4,104,199,552,p,{size:23});
  for(const x of positions)dot(ctx,at(x),199,9*v,p.mark,p.ink,3);
}
const set=(key,title,values,wrong)=>solutionSet(key,title,values,{domain:"R",wrong});
exercise({decoration:false,lead:"Rätsel im Winterwald. Der Wind hat Spuren am Messseil verweht. Die Fundstellen sind als Gleichung verschlüsselt. x zählt Meter ab der Mitte, nach links negativ. Trenne mehrere Zahlen mit Strichpunkt.",
 steps:[{tag:"Schlüssel",title:"Was kommt doppelt vor?",question:"Der Code lautet x⁴ − 13x² + 36 = 0. Setze u = x². Schreibe die linke Seite nur mit u und löse die neue Gleichung.",
  paper:"linen",alt:"Vier Spuren im Schnee brechen vor einem Messseil ab. Gesucht sind die Stellen x mit x⁴ − 13x² + 36 = 0.",
  paint({ctx,p}){
    forest(ctx,p);
    box(ctx,140,68,480,88,"#fffaf1e8",17,p.grid);
    notation(ctx,p,equation,380,112,{size:38,width:455});
  },
  fields:[term("formula","Linke Seite in u","u","u²-13u+36",{wrong:"x⁴ ist (x²)². Welchen Exponenten trägt das u deshalb?"}),
    set("roots","Zwischenwerte u",[4,9],"Suche ein Zahlenpaar mit Summe 13 und Produkt 36."),
    choice("range","Welche Bedingung muss u erfüllen?",{any:"u ist beliebig reell.",pos:"u ≥ 0",neg:"u ≤ 0"},"pos",{wrong:"u steht für ein reelles Quadrat."})],
  hint:"x⁴ = u² und −13x² = −13u. Der konstante Term bleibt unverändert. Faktorisiere die quadratische Gleichung.",
  solution:"Die Substitution ergibt u² − 13u + 36 = (u − 4)(u − 9) = 0. Beide Zwischenwerte 4 und 9 können reelle Quadrate sein."},
 {tag:"Rückweg",title:"Wie viele Stellen liefert jedes Quadrat?",question:"Bestimme für jeden Zwischenwert die vollständige Menge der passenden x. Fasse alle Fundstellen zusammen.",
  widget:reveal({paper:"tide",duration:4,alt:"Von u = 4 und u = 9 führt der Rückweg zu x.",
   explain:"Von 4 geht es zu −2 sowie 2 und von 9 zu −3 sowie 3.",
   paint({ctx,p,m,model}){
     if(!model.show){
       notation(ctx,p,[pow("x",2),"=",4],380,119,{size:59});
       notation(ctx,p,[pow("x",2),"=",9],380,280,{size:59});return;
     }
     label(ctx,"u",140,34,{size:30,color:p.other});label(ctx,"x",617,34,{size:30,color:p.ink});
     mapping(ctx,p,{x:140,u:617,top:94,bottom:342,left:["4","9"],right:["−2","2","−3","3"],
       pairs:[[0,0],[0,1],[1,2],[1,3]],accent:[2,3],time:[0,1,2,3].map(i=>m.stagger(i,.8,0,1.3))});
   }}),
  fields:[set("four","Für u = 4",[-2,2],"Gesucht sind alle x mit x² = 4, auch links der Mitte."),
    set("nine","Für u = 9",[-3,3],"Denke an beide Vorzeichen."),
    set("all","Alle Stellen x",positions,"Nimm beide Mengen zusammen. Die Zwischenwerte sind noch keine Fundstellen.")],
  hint:"Auf dem Messseil ergeben gleich große Abstände nach links und rechts dasselbe Quadrat.",
  solution:"x² = 4 führt zu −2 und 2. x² = 9 führt zu −3 und 3. Zusammen ist L = {−3; −2; 2; 3}."},
 {tag:"Probe",title:"Sind alle vier Stellen richtig?",question:"Setze beide Zahlenpaare in den Code ein. Berechne die vierten Potenzen und den Betrag des mittleren Terms. Warum prüft jede Rechnung zwei Spuren?",
  paper:"meadow",alt:"x hoch vier minus 13 mal x² plus 36. Nach der Probe erscheinen vier Spuren im Schnee.",
  paint({ctx,p,model}){
    if(model.done){forest(ctx,p,1);return;}
    notation(ctx,p,equation,380,78,{size:46});
    for(const [i,t] of ["±2","±3"].entries()){
      const y=203+108*i;
      label(ctx,"x = "+t,136,y,{color:p.other,size:32});
      line(ctx,[[245,y-33],[245,y+33]],p.grid,2);
      notation(ctx,p,"? − ? + 36 = 0",480,y,{size:37});
    }
  },
  fields:[number("a","Bei ±2 gilt x⁴ =",16,{wrong:"Quadriere 4."}),number("b","Dazu 13x² =",52,{wrong:"13 mal 4."}),
    number("c","Bei ±3 gilt x⁴ =",81,{wrong:"Quadriere 9."}),number("d","Dazu 13x² =",117,{wrong:"13 mal 9."}),
    choice("why","Begründung",{equal:"Beide Potenzen haben gerade Exponenten. x und −x liefern jeweils dieselben Werte.",positive:"Nur positive Meter zählen.",squares:"Die Zwischenwerte sind bereits die Abstände."},"equal",{wrong:"Tausche in jedem Term x gegen −x aus."})],
  hint:"Setze 4 bzw. 9 für x² ein. Prüfe jeweils, ob die erste Zahl plus 36 der zweiten entspricht.",
  solution:"Für −2 und 2 gilt 16 − 52 + 36 = 0. Für −3 und 3 gilt 81 − 117 + 36 = 0. Da nur gerade Potenzen vorkommen, erfassen die beiden Proben alle vier Spuren."},
 {tag:"Messseil",title:"Welcher Abschnitt bleibt frei?",question:"Wie lang ist der größte Abstand zwischen benachbarten Spuren? Wie lang ist der kleinste Abschnitt, der alle vier Fundstellen einschließt?",
  paper:"linen",alt:"Die vier Treffer auf dem Messseil liegen bei −3, −2, 2 und 3 Metern.",
  paint({ctx,p}){forest(ctx,p,1);},
  fields:[number("gap","Größter Zwischenraum",4,{unit:"m",wrong:"Berechne die Differenz der mittleren beiden Koordinaten."}),
    number("span","Gesamte Spannweite",6,{unit:"m",wrong:"Ziehe die linke äußere Koordinate von der rechten ab."})],
  hint:"Das Vorzeichen kodiert die Richtung vom Nullpunkt. Ein Abstand ist dagegen nie negativ.",
  solution:"Von −2 bis 2 sind es 4 m. Das ist mehr als je 1 m außen. Von −3 bis 3 umfasst der kleinste Abschnitt 6 m."}]});
