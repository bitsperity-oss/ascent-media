import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { filling } from "../../shared/math/view/fill-plot.js";
import { storage } from "../../shared/math/models/storage.js";
import { basin } from "../../shared/math/models/basin.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { elevation,sectionView } from "../../shared/math/view/basin.js";
import { staff } from "../../shared/math/material/staff.js";
import { notation,parens,frac,pow } from "../../shared/math/view/notation.js";
import { line,label,group,box } from "../../shared/math/view/draw.js";
import { linear } from "../../shared/math/core/motion.js";
import { chart,series,crosshair } from "../../shared/math/view/chart.js";
import { plane } from "../../shared/math/models/plane.js";

const capacity=64,rate=2,H=8;
const tank=storage({capacity,rate});
const cup=basin("cone",Math.sqrt(3*capacity/(Math.PI*H)),H);
const goal=new Fraction(3,4),stock=cup.share(goal,capacity),at=tank.when(stock);
const view=elevation(cup,{x:153,y:328,height:252});
const plot=filling({capacity,rate,H,dx:4,dh:20});
const end=tank.at(60);
exercise({decoration:false,lead:"Im Tal regnet es noch 60 Minuten. Die Rinne liefert gleichmäßig 2 l pro Minute. Ein leerer, gerader Kegel mit Spitze unten fasst 64 l und ist 80 cm hoch. Es gibt keinen Abfluss.",
 steps:[{tag:"Pegel",title:"Die Kerbe liegt bei 60 cm",question:"Bei drei Vierteln Höhe willst du den Zufluss umleiten. Welcher Anteil des Volumens und wie viele Liter sind dann erreicht? Begründe die Umrechnung.",
   widget:reveal({paper:"linen",duration:4.7,alt:"Eine Eichenlatte markiert die Zielhöhe 60 cm an einem 80 cm hohen Kegel.",
    explain:"Das Wasser füllt bei der Marke einen ähnlichen Kegel mit dem Längenfaktor drei Viertel. Sein Inhaltsanteil ist 27/64.",
    paint({ctx,p,m,model}){
      const s=sectionView(ctx,p,view,goal.number()*m.range(0,3.8),{ratio:m.range(3.2,4.4)});
      const mark=view.cut(goal.number());
      staff(ctx,{x:330,y:328,height:252,w:55,ticks:Array.from({length:9},(_,i)=>[i*31.5,i%2?null:i*10]),notch:189});
      line(ctx,[mark.left,[303,mark.Y]],p.mark,3,[7,6]);
      label(ctx,"64 l",154,39,{size:31,color:p.ink});
      label(ctx,"60 von 80 cm",553,97,{size:32,color:p.ink});
      if(!model.show)label(ctx,"? l",551,232,{size:53,color:p.mark});
      group(ctx,{opacity:m.range(2,4.4)},()=>{
        notation(ctx,p,[pow(parens(frac(3,4)),3),"=",frac(27,64)],552,235,{size:49,width:344});
        line(ctx,[s.left,s.right],p.mark,3.4);
      });
    }}),
   fields:[number("share","Volumenanteil als Bruch",String(cup.share(goal)),{wrong:"3/4 ist ein Längenanteil. Wie viele Längenfaktoren stecken im Produkt aus Fläche und Höhe?"}),
    number("stock","Wasser bei der Kerbe",String(stock),{unit:"l",wrong:"Multipliziere den Inhaltsanteil mit der vollen Kapazität von 64 l."}),
    choice("power","Warum gerade dieser Anteil?",{one:"Die Litermenge wächst gleichmäßig. Dann wächst auch der Pegel gleichmäßig.",two:"Entscheidend ist nur die Wasserscheibe. Ihr Anteil ist 9/16.",three:"Der Querschnitt hat den Anteil 9/16. Für den ähnlichen Kegel kommt der Höhenanteil 3/4 hinzu."},"three",
      {wrong:"Vergleiche das Produkt aus Querschnitt und Höhe für den kleinen und den großen Kegel."})],
   hint:"Der Radius wächst wie die Höhe. Quadriere den Radiusanteil und multipliziere noch einmal mit dem Höhenanteil.",
   solution:"60/80 = 3/4. Die Ähnlichkeit liefert (3/4)³ = 27/64 des Inhalts. Weil der Kegel 64 l fasst, sind das 27 l."},
 {tag:"Uhr",title:"Wann musst du zurück sein?",question:"Berechne ab Beginn die Zeit bis zur Kerbe, danach ohne Umleitung die Zeit bis zum vollen Kegel. Wie viel Zeit bleibt zwischen diesen beiden Ereignissen?",
  widget:reveal({paper:"tide",duration:6.8,alt:"Ein leerer Kegel neben einer Uhrskala in Minuten und einer Höhenskala in Zentimetern.",
   explain:"Die Höhenkurve durchläuft bei 13,5 Minuten die 60 cm und erreicht bei 32 Minuten den Rand bei 80 cm.",
   paint({ctx,p,m,model}){
     const t=at.number()*m.range(0,2.4,linear)+(tank.limit.sub(at).number())*m.range(4,6.6,linear);
     plot(ctx,p,t,{marks:[at.number(),+tank.limit],link:model.show,legend:model.show,point:model.show});
   }}),
  fields:[number("time","Kerbe erreicht nach",String(at),{unit:"min",wrong:"Teile 27 Liter durch die Rate in Litern pro Minute."}),
    number("full","Rand erreicht nach",String(tank.limit),{unit:"min",wrong:"Für den Rand zählen alle 64 l. Miss ab dem Start."}),
    number("gap","Zeit zwischen Kerbe und Rand",String(tank.limit.sub(at)),{unit:"min",wrong:"Ziehe die kleinere Zeit von der größeren ab. Eine halbe Minute sind 30 Sekunden."})],
  hint:"Ein Liter braucht eine halbe Minute. Die Literzahl wächst proportional zur Zeit.",
  solution:"Nach 27 : 2 = 13,5 min, also nach 13 min 30 s, steht das Wasser bei 60 cm. Der Rand ist nach 64 : 2 = 32 min erreicht. Dazwischen liegen 18,5 min."},
 {tag:"Bilanz",title:"Falls niemand die Rinne umlegt",question:"Das Wasser läuft die ganze Stunde in den Kegel. Ein leeres Fass sammelt jeden Tropfen, der über den Rand läuft. Wie viel liefert die Rinne insgesamt? Wie groß muss das Fass mindestens sein? Begründe den Knick in der Vorratskurve.",
  paper:"meadow",alt:"Zeitachse bis 60 Minuten und Literachse bis 120 Liter. Die Rinne liefert durchgehend gleich viel pro Minute.",
  paint({ctx,p,model}){
    const g=plane([0,60],[0,120],[82,61,408,265]);
    chart(ctx,p,g,{dx:10,dy:20,xTitle:"Zeit in min",yTitle:"Volumen in l",size:21});
    series(ctx,p,g,[[0,0],[60,120]],{ink:p.other,dash:[8,7],r:0});
    label(ctx,"Zulauf",626,73,{size:28,color:p.other});
    line(ctx,[[559,103],[693,103]],p.other,4,[8,7]);
    label(ctx,"Vorrat",626,169,{size:28,color:p.mark});
    line(ctx,[[559,197],[693,197]],p.mark,4);
    if(model.done){
      series(ctx,p,g,tank.knots(60).map(a=>[+a.t,+a.stock]),{ink:p.mark});
      crosshair(ctx,p,g,32,64);
      box(ctx,532,244,189,90,p.ink,14);
      label(ctx,"im Fass",626,268,{color:p.paper,size:24});
      label(ctx,end.spill+" l",626,307,{color:p.paper,size:33});
    }
  },
  fields:[number("total","Zulauf in einer Stunde",String(end.stock.add(end.spill)),{unit:"l",wrong:"60 Minuten lang kommen je 2 l an."}),
   number("catch","Kleinste Fassgröße",String(end.spill),{unit:"l",wrong:"Ab Minute 32 geht jeder weitere Liter ins Fass. Wie viele Minuten bleiben?"}),
   choice("corner","Vorrat im Kegel nach 32 Minuten",{slope:"Der Pegel steigt langsamer, dadurch sinkt auch die Zahl der Liter.",stop:"Die Menge bleibt bei 64 l. Zufluss und Überlauf sind ab dann gleich groß.",more:"Die Rinne liefert weiter, deshalb steigt der Vorrat bis auf 120 l."},"stop",
     {wrong:"Unterscheide die gesamte zugelaufene Menge vom Vorrat im begrenzten Gefäß."})],
  hint:"Rechne auf zwei Wegen. Ziehe die Kapazität vom gesamten Zulauf ab oder multipliziere die Restzeit mit der Rate.",
  solution:"Die Rinne bringt 2 · 60 = 120 l. Der Kegel hält 64 l. Die fehlenden 56 l müssen ins Fass. Probe mit der Überlaufzeit ergibt 2 · (60 − 32) = 56 l. Die Gerade für den Vorrat knickt am Rand in eine waagerechte Strecke ab."}],
 ending:"Mit Ähnlichkeit hast du eine Längenmarke in Liter übersetzt. Die konstante Rate übersetzt Liter in Zeit. Erst die Grenze des Gefäßes trennt Zulauf und Vorrat."});
