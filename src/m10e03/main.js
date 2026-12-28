import { exercise } from "../../shared/math/tasks/exercise.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { integerPower } from "../../shared/math/models/integer-power.js";
import { powerPlot } from "../../shared/math/view/integer-power.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";

const types={a:"Pol mit Vorzeichenwechsel",b:"Pol ohne Vorzeichenwechsel",c:"Behebbare Lücke"};
function classify(key,wrong){return choice("case","Welche Lücke?",types,key,{wrong});}
function approach(n){
  const gap=n?0:1;
  const f=n?integerPower(n):{value:x=>x+1};
  const term=n?frac(1,n===-1?"x":pow("x",2)):frac([pow("x",2),"− 1"],"x − 1");
  return reveal({paper:n===-1?"tide":n?"dusk":"linen",duration:4,
    alt:"Die getrennten Seiten von x = "+gap+". Berechne die Werte vor der Annäherung.",
    explain:n?"Zwei Äste nähern sich der senkrechten Achse. Die Wertetafel vergleicht links und rechts.":"Beide Abschnitte einer Geraden laufen zum selben offenen Kreis bei (1 | 2).",
    paint({ctx,p,m,model}){
      const g=plane([-2,3],n?[-10,10]:[-2,4],[62,47,322,297]);
      coordinateWindow(ctx,p,g,{dy:n?5:1,size:22});
      const a=gap;
      line(ctx,[g.point(a,g.y0),g.point(a,g.y1)],p.mark,3,[4,6]);
      notation(ctx,p,["f(x)","=",term],575,79,{size:35,width:284});
      if(!model.show){
        for(const s of [-1,1]){
          const x=g.x(a+s*1.35);
          label(ctx,s<0?"von links":"von rechts",x,g.y(0)-35,{size:24,color:p.ink,max:119,halo:p.paper});
          label(ctx,"?",x,g.y(0)+39,{size:33,color:p.ink,halo:p.paper});
        }
        label(ctx,"x ≠ "+gap,575,252,{size:38,color:p.mark});
        return;
      }
      if(n)powerPlot(ctx,p,g,f,{ink:p.ink});
      else{
        curve(ctx,g,f.value,p.ink,{exclude:[1],width:4});
        dot(ctx,...g.point(1,2),9,p.paper,p.ink,3.8);
      }
      label(ctx,"x",499,182,{size:25,color:p.ink});
      label(ctx,"f(x)",644,182,{size:25,color:p.ink});
      const d=[1,.5,.25,.1,.01,.001][Math.min(5,Math.floor(m.range(0,4)*6))];
      for(const [i,s] of [-1,1].entries()){
        const x=Number((a+s*d).toFixed(4)),y=f.value(x),color=i?p.mark:p.other;
        const cy=Math.sign(y)*Math.min(Math.abs(y),g.y1);
        line(ctx,[g.point(x,0),g.point(x,cy)],color,2.4,[4,4]);
        if(cy===y&&(n||d>.17))dot(ctx,...g.point(x,y),8,p.glow,color,3);
        label(ctx,decimal(x),499,245+68*i,{size:28,color});
        label(ctx,decimal(y),644,245+68*i,{size:28,color,max:143});
      }
    }});
}
exercise({
 lead:"Ein Pol lässt die Beträge an der Lücke über jede Grenze hinaus wachsen. Eine behebbare Lücke schließt du mit genau einer passenden Höhe. Untersuche beide Seiten.",
 steps:[
   {tag:"Kehrwert",title:"Der Kehrwert",question:"Was passiert bei x = 0 mit f(x) = 1/x? Belege deine Entscheidung mit zwei Werten.",
    widget:approach(-1),fields:[
      number("left","f(−0,01)",-100,{wrong:"Wie oft passt ein Hundertstel in eins? Beachte das Vorzeichen."}),
      number("right","f(0,01)",100,{wrong:"Teilen durch 1/100 ist Malnehmen mit 100."}),
      classify("a","Der Zähler bleibt positiv. Der Nenner wechselt sein Vorzeichen und wird dem Betrag nach beliebig klein.")],
    hint:"Schreibe die beiden Eingaben als −1/100 und 1/100. Ersetze anschließend die Hundert durch eine beliebig große positive Zahl.",
    solution:"Für jedes positive N gilt f(−1/N) = −N und f(1/N) = N. Von links fällt f ohne Schranke, von rechts steigt f ohne Schranke. Das ist ein Pol mit Vorzeichenwechsel."},
   {tag:"Quadrat",title:"Das Quadrat im Nenner",question:"Vergleiche bei x = 0 die beiden Äste von f(x) = 1/x². Wie ändert der gerade Exponent deine Diagnose?",
    widget:approach(-2),fields:[
      number("left","f(−0,1)",100,{wrong:"Quadriere die gesamte Eingabe einschließlich ihres Vorzeichens."}),
      number("right","f(0,1)",100,{wrong:"(1/10)² ist 1/100."}),
      classify("b","Auf beiden Seiten wird durch positive, beliebig kleine Zahlen geteilt.")],
    hint:"Setze ±1/N ein. Welcher Faktor steht nach dem Quadrieren im Nenner des Nenners?",
    solution:"Für jedes positive N gilt f(±1/N) = N². Für x nahe null ist x² auf beiden Seiten positiv und beliebig klein. Die Höhen wachsen beidseitig gegen plus unendlich. Es gibt keinen Vorzeichenwechsel."},
   {tag:"Faktor",title:"Der versteckte Faktor",question:"f(x) = (x² − 1)/(x − 1) ist bei x = 1 gesperrt. Was lässt sich trotzdem über die Höhe in der Nähe sagen?",
    widget:approach(0),fields:[
      choice("rule","Für x ≠ 1 bleibt nach dem Kürzen",{a:"x − 1",b:"x + 1",c:"x²"},"b",{wrong:"Nutze x² − 1 = (x − 1)(x + 1)."}),
      classify("c","Der Faktor x − 1 kommt oben und unten vor. Für alle erlaubten Eingaben bleibt eine Gerade."),
      number("y","Fehlende Höhe bei x = 1",2,{wrong:"Setze eins in den vereinfachten Term ein. Im ursprünglichen Bruch bleibt eins verboten."}),
      choice("domain","Enthält der ursprüngliche Graph den Punkt?",{a:"Ja",b:"Nein"},"b",{wrong:"Nur die ergänzte Funktion hat bei x = 1 einen Wert."})],
    hint:"Kürzen ist Teilen. Teile durch x − 1 nur dort, wo x − 1 ungleich null ist. Untersuche dann den einfacheren Term.",
    solution:"Für x ≠ 1 liegt der Graph auf y = x + 1. Bei x = 1 − d und 1 + d mit d > 0 erreicht er die Höhen 2 − d und 2 + d. Nur die Ergänzung (1 | 2) schließt das Loch ohne Sprung."}
 ],
 ending:"Der Nenner verrät die gesperrte Stelle. Die Art der Lücke erkennen wir erst am Verhalten in ihrer Umgebung."
});
