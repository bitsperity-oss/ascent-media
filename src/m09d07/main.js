import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { segment } from "../../shared/math/tasks/segment.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { interval } from "../../shared/math/models/interval.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { line,box,dot,group,label } from "../../shared/math/view/draw.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { decimal } from "../../shared/math/view/plot.js";

const field=seedbed(10,10,i=>i%7===0?"pearl":i%13===3?"poppy":"green",{side:27});
const A=quadratic(-1,12,0),range=A.extrema(2,10);
const sketch=plane([0,12],[0,40],[431,69,277,256]);
const x0=57,y0=332,u=27;
const length=v=>decimal(v)+" m";
const describe=({width})=>"Das Beet misst "+length(width/2)+" mal "+length(12-width/2)+".";
function fence({ctx,p,model}){
  const n=model.positions.width/2,h=12-n,y=y0-u*h;
  group(ctx,{x:x0,y},()=>{
    box(ctx,0,0,n*u,h*u,p.soft);ctx.clip();field.draw(ctx);
  });
  const a=[x0,y0],b=[x0+u*n,y0],c=[b[0],y],d=[x0,y];
  for(const [color,width] of [["#5a341e",12],["#d59148",8],["#edc789",3]])line(ctx,[a,b,c,d,a],color,width);
  for(const q of [a,b,c,d])dot(ctx,...q,7,"#ffdd9c","#482a19",2);
  dot(ctx,...c,15,p.mark,p.paper,3);
  label(ctx,length(n),x0+n*u*.5,y0+31,{size:25,color:p.ink});
  label(ctx,length(h),c[0]+17,(y+y0)/2,{size:23,color:p.ink,align:"left"});
  chart(ctx,p,sketch,{dx:2,dy:10,xTitle:"x in m",yTitle:"A in m²",size:19});
  parabola(ctx,p,sketch,A,{ink:p.other,dash:[7,6],width:2.5});
  parabola(ctx,p,sketch,A,{left:2,right:10});
  for(const x of [2,10])dot(ctx,...sketch.point(x,20),5,p.ink);
  dot(ctx,...sketch.point(n,A.value(n)),8,p.glow,p.ink,2);
}
const widget=handles({paper:"meadow",paint:fence,describe,axes:"x",alt:"Ein Beet und die zugehörige Parabel für A gegen Breite x. Der gültige Teil ist durchgezogen.",
 controls:[{key:"width",label:"Breite x",min:4,max:20,start:8,format:v=>length(v/2)}],
 points:({width})=>[{at:[x0+u*width/2,y0-u*(12-width/2)],pick:x=>({width:2*(x-x0)/u})}]});

const bounds=segment({min:0,max:12,from:1,to:11,y:242,expected:interval(2,10),unit:"m",
 labelLeft:"Kleinste Breite",labelRight:"Größte Breite",paper:"linen",alt:"Zwei Grenzen A und B auf einer Zahlengeraden von null bis zwölf Metern.",
 paint({ctx,p}){
   label(ctx,"2x + 2y = 24",380,68,{size:43,color:p.ink,face:"Fraunces"});
   label(ctx,"x ≥ 2     und     y ≥ 2",380,135,{size:35,color:p.other});
 },
 wrongLeft:"Die Breite x muss mindestens zwei Meter betragen. Wie weit nach links darf A?",
 wrongRight:"Für die andere Seite müssen noch mindestens zwei Meter übrig bleiben. Löse 12 − x ≥ 2.",
 leftHint:"Genau zwei Meter sind erlaubt.",rightHint:"Prüfe am rechten Rand die Länge der zweiten Seite. Genau zwei Meter sind erlaubt."});
exercise({decoration:false,lead:"Wir verwenden alle 24 m Zaun für ein rechteckiges Beet. Die Breite x und die Länge y müssen jeweils mindestens 2 m betragen. Rechne in Metern.",
 steps:[
 {tag:"Grenzen",title:"Welche Breiten sind erlaubt?",question:"Stelle y als Term in x dar. Setze die Grenzen A und B des Intervalls aller möglichen Breiten und entscheide, ob die Randwerte erlaubt sind.",
  ...bounds,fields:[term("other","y in Abhängigkeit von x","x","12-x",{wrong:"Jede Seite kommt zweimal im Umfang vor. Teile die gesamte Gleichung durch zwei."}),...bounds.fields],
  hint:"x + y = 12. Übertrage auch die Forderung y ≥ 2 auf die Breite x.",
  solution:"y = 12 − x. Neben x ≥ 2 gilt 12 − x ≥ 2, also x ≤ 10. Das gesamte Intervall [2, 10] ist erlaubt."},
 {tag:"Maximum",title:"Der größte Garten",question:"Ziehe die Ecke waagerecht bis zur größten Fläche. Die Zeichnung rastet alle 50 cm ein. Deine Begründung soll für jede zulässige Breite gelten.",
  widget,validate:({width=8})=>range.max.locations.includes(width/2)?null:"Übertrage die Breite des Scheitels auf das Beet.",
  fields:[number("area","Größte Fläche",range.max.value,{unit:"m²",wrong:"Multipliziere Breite und Länge. Verwende x(12 − x)."}),
    choice("why","Was begründet den Höchstwert?",{limit:"Der Zaun ist 24 m lang. Deshalb kann die Fläche höchstens 24 m² sein.",square:"Von 36 wird (x − 6)² abgezogen. Null ist das kleinste mögliche Quadrat und x = 6 ist erlaubt.",plot:"Keine der angezeigten halben Meterstufen liefert einen größeren Wert."},"square",{wrong:"Der Regler prüft nur ausgewählte Breiten. Suche ein Argument für jeden Punkt im Intervall."})],
  hint:"Die Parabel A(x) = 36 − (x − 6)² erreicht die Höhe 36 genau bei x = 6.",
  solution:"Die größte Fläche ist 36 m². Bei 6 m × 6 m wird das abgezogene Quadrat null."},
 {tag:"Minimum",title:"Die kleinste Fläche hat zwei Lagen",question:"Stelle eine der schmalsten oder längsten erlaubten Formen ein. Gib alle Breiten mit kleinster Fläche an, getrennt durch ein Semikolon. Begründe den Tiefstwert.",
  widget,validate:({width=8})=>range.min.locations.includes(width/2)?null:"Wo auf dem erlaubten Abschnitt ist der Abstand zur Mitte am größten? Stelle einen dieser Ränder ein.",
  fields:[solutionSet("all","Alle Breiten in m",range.min.locations,{domain:"R",wrong:"Wenn du Länge und Breite vertauschst, bleiben der Zaun und die Fläche gleich."}),
    number("min","Kleinste Fläche",range.min.value,{unit:"m²",wrong:"Die Randwerte 0 und 12 sind ausgeschlossen. Die kleinere Seite misst mindestens zwei Meter."}),
    choice("why","Warum geht es nicht kleiner?",{zero:"An jeder Nullstelle liegt ein erlaubtes Minimum.",distance:"Der Abstand von x zu 6 beträgt höchstens 4. Daher wird von 36 höchstens 16 abgezogen.",one:"Nur der linke Rand zählt, weil dort x kleiner ist."},"distance",{wrong:"Beide Grenzen gehören zum Intervall. Vergleiche die Abstände der Grenzen zu 6."})],
  hint:"Für 2 ≤ x ≤ 10 gilt −4 ≤ x − 6 ≤ 4. Quadriere den größtmöglichen Abstand.",
  solution:"Bei x = 2 oder x = 10 erhalten wir 36 − 4² = 20 m². Das Beet misst 2 m × 10 m oder 10 m × 2 m."}],
 ending:"Die Nullstellen gehören zur vollständigen Parabel. Die Mindestlänge schneidet beide ab. Erst der erlaubte Bereich entscheidet, wo die kleinste Fläche liegt."});
