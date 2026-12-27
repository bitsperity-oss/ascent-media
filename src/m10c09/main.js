import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { wave } from "../../shared/math/models/wave.js";
import { waveWindow,wavePlot } from "../../shared/math/view/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { decimal } from "../../shared/math/view/plot.js";
import { line,arrow,label } from "../../shared/math/view/draw.js";

function range(min,max,period,startsLow){
  const d=(max+min)/2,a=(max-min)/2;
  const g=plane([0,2*period],[min-2,max+2],[78,80,596,221]);
  return {
    alt:"Die waagerechten Grenzen sind "+min+" und "+max+". Eine Periode dauert "+period+" Zeiteinheiten. Nach der Lösung erscheint "+(startsLow?"die Welle mit dem Tiefstand bei null.":"ein Vergleich zweier möglicher Wellen."),
    paper:startsLow?"tide":"linen",
    paint({ctx,p,model}){
      waveWindow(ctx,p,g,{dx:period/4,dy:2,xLabel:x=>decimal(x),xTitle:"Zeit"});
      for(const y of [max,min])line(ctx,[g.point(0,y),g.point(period*2,y)],p.other,3.8,[9,8]);
      arrow(ctx,[g.x(0),38],[g.x(period),38],p.ink,3.1,13);
      label(ctx,"T = "+period,543,37,{color:p.ink,size:30});
      if(!model.done)return;
      line(ctx,[g.point(0,d),g.point(period*2,d)],p.ink,2.5);
      wavePlot(ctx,p,g,wave(a,2*Math.PI/period,startsLow?period/4:0,d));
      if(!startsLow)wavePlot(ctx,p,g,wave(a,2*Math.PI/period,-period/4,d),{ink:p.other,dash:[12,7]});
    },
    fields:[number("middle","Mittellage",d,{wrong:"Addiere beide Extremwerte mit ihren Vorzeichen. Halbiere die Summe."}),
     number("amp","Amplitude",a,{wrong:"Die ganze Spannweite reicht vom Minimum bis zum Maximum. Halbiere sie."}),
     piTerm("freq","Positive Kreisfrequenz",period===12?"π/6":"π/4",{unit:"rad/ZE",wrong:"Teile 2π durch die Periodendauer. Das Ergebnis misst den Winkelzuwachs je Zeiteinheit."})]
  };
}
const one=range(8,16,12,false),two=range(-6,2,8,true);
shortTest({decoration:false,lead:"Wir verwenden das Bogenmaß. ZE bedeutet Zeiteinheit. Schreibe π oder pi, wenn du die Kreisfrequenz angibst.",
 steps:[{...one,title:"Reichen die drei Angaben für eine eindeutige Welle?",question:"Ein sinusförmiges Signal schwankt zwischen 8 und 16. Seine kleinste Periode beträgt 12 Zeiteinheiten. Bestimme Mittellage, Amplitude und positive Kreisfrequenz. Lässt sich der Wert bei t = 0 aus den Angaben bestimmen?",
   fields:[...one.fields,choice("start","Anfangswert",{mid:"Er ist immer gleich der Mittellage.",no:"Die Phase fehlt. Die Welle könnte bei einem Hochpunkt beginnen oder durch die Mitte steigen.",max:"Er ist stets 16, weil die obere Grenze zuerst festliegt."},"no",{wrong:"Verschiebe die Welle entlang der Zeitachse. Was passiert mit den drei gegebenen Zahlen?"})],
   hint:"Bestimme die halbe Summe und die halbe Differenz der Extremwerte. Welche Winkeländerung gehört zu einer ganzen Periode?",
   solution:"Die Mitte ist 12, die Amplitude 4 und die Kreisfrequenz 2π/12 = π/6 je ZE. Eine Verschiebung in der Zeit ändert keine dieser Größen. Beispielsweise passen sowohl 12 + 4 sin(πt/6) als auch 12 + 4 cos(πt/6). Bei null liefern sie 12 und 16."}]},
 {...two,title:"Die Uhr startet beim Tiefpunkt",question:"Ein neues sinusförmiges Signal reicht von −6 bis 2. Die kleinste Periode beträgt 8 Zeiteinheiten (ZE). Bei t = 0 liegt das Signal ganz unten. Bestimme die drei Kenngrößen und den Zeitpunkt des ersten Hochpunkts danach. Nutze π oder pi.",
  fields:[...two.fields,number("high","Erster Hochpunkt nach",4,{unit:"ZE",wrong:"Vom Minimum bis zum Maximum liegt eine halbe Periode."})],
  hint:"Der Abstand von −6 bis 2 beträgt acht. Die Mitte liegt unter null. Eine volle Umdrehung entspricht 2π.",
  solution:"Die Mitte ist (−6 + 2)/2 = −2, die Amplitude 4. Die Kreisfrequenz ist 2π/8 = π/4 je ZE. Das Signal −2 − 4 cos(πt/4) beginnt bei −6 und erreicht nach vier Zeiteinheiten erstmals den Wert 2."});
