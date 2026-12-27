import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { waveFit } from "../../shared/math/tasks/wave-fit.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { wave,piLabel } from "../../shared/math/models/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { waterline } from "../../shared/math/scenes/waterline.js";
import { line,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { wavePlot,waveWindow } from "../../shared/math/view/wave.js";
import { linear } from "../../shared/math/core/motion.js";

const gauge=waterline({light:"night"}),f=wave(2,Math.PI/6,0,3);
const grid=plane([0,24],[-2,8],[66,67,619,240]);
const axes={dx:3,dy:2,xLabel:t=>String(t),xTitle:"Stunden"};
const fit=waveFit({target:f,grid,axes,paper:"tide",
  alt:"Pegel in Metern von null bis 24 Uhr. Die Marken bei 3 Uhr und 15 Uhr zeigen den Hochstand. Die waagerechten Hilfslinien liegen bei 1 und 5 Metern.",
  controls:[{key:"a",label:"Faktor a",start:1,min:-3,max:3},
    {key:"b",label:"b in rad/h",start:1,min:1,max:4,step:Math.PI/12,format:i=>piLabel(i*Math.PI/12)},
    {key:"h",label:"Versatz h",start:3,min:-6,max:6,format:v=>v+" h"},
    {key:"d",label:"Mitte d",start:1,min:1,max:5,format:v=>v+" m"}],
  caption:({a,b,h,d})=>"H(t) = "+d+" + ("+decimal(a)+") · sin(("+piLabel(b)+") · (t "+(h<0?"+ ":"− ")+Math.abs(h)+"))",
  points(ctx,p,g){
    for(const y of [1,5])line(ctx,[g.point(0,y),g.point(24,y)],p.ink,1.9,[5,6]);
    for(const t of [3,15])dot(ctx,...g.point(t,5),7.6,p.glow,p.ink,2.4);
  }});
exercise({decoration:false,lead:"Ein idealisierter Pegel schwankt sinusförmig zwischen 1 m und 5 m. Zwei aufeinanderfolgende Hochstände liegen zwölf Stunden auseinander. Um 3 Uhr ist der Stand maximal. Die Zeit t zählt Stunden seit Mitternacht.",
 steps:[
 {tag:"Maße",title:"Was weißt du vor dem Zeichnen?",question:"Finde Mittellage d, Amplitude und positive Kreisfrequenz b. Gib b als exakten Ausdruck mit π oder pi an.",
  paper:"night",alt:"Der hölzerne Messstab zeigt um drei Uhr fünf Meter.",
  paint:({ctx})=>gauge(ctx,5,0,{title:"03 Uhr"}),
  fields:[number("middle","Mittellage d",3,{unit:"m",wrong:"Die Mitte ist der Durchschnitt der beiden Extremwerte."}),
    number("amp","Amplitude",2,{unit:"m",wrong:"Miss den Abstand von der Mitte zum Hochstand."}),
    piTerm("speed","Kreisfrequenz b","π/6",{unit:"rad/h",wrong:"In zwölf Stunden wächst der Innenwinkel um 2π. Welcher Zuwachs entfällt auf eine Stunde?"})],
  hint:"Addiere 5 und 1 und halbiere für die Mitte. Halbiere die Differenz für die Amplitude. Es gilt b · 12 = 2π.",
  solution:"Die Mitte liegt bei 3 m, die Amplitude beträgt 2 m. b = 2π/12 = π/6 Radiant je Stunde. Pro Stunde entspricht das einer Drehung um 30°."},
 {tag:"Anpassen",title:"Bringe die Hochpunkte auf die Marken",question:"Stelle H(t) = d + a · sin(b · (t − h)) ein. H wird in Metern gemessen. Die gestrichelten Grenzen sind die Extremwerte. Welche Bewegung ist um Mitternacht im Gang?",
  ...fit,fields:[choice("direction","Um 0 Uhr …",{down:"sinkt der Pegel durch die Mittellage.",up:"steigt der Pegel durch die Mittellage.",top:"ist der Pegel ganz oben."},"up",{wrong:"Der erste Hochstand folgt drei Stunden später. Das ist genau eine Viertelperiode."})],
  hint:"Der Sinus hat bei einem Innenwinkel von π/2 einen Hochpunkt. Setze t = 3 und b = π/6 ein. Welcher Versatz passt bei positivem a?",
  solution:"Mit d = 3, a = 2, b = π/6 und h = 0 folgt H(t) = 3 + 2 sin(πt/6). Um Mitternacht liegt der Pegel auf der Mittellinie und steigt. Ein negatives a und ein um sechs Stunden versetzter Start ergeben denselben Verlauf."},
 {tag:"Messprobe",title:"Was steht um neun am Stab?",question:"Bestimme für H(t) = 3 + 2 sin(πt/6) den Innenwinkel bei t = 9 und den Pegelstand. Gib auch die Uhrzeit des nächsten Hochstands nach 9 Uhr an.",
  widget:reveal({paper:"night",duration:5.5,alt:"Der Hochstand um 3 Uhr vor der Messprobe.",explain:"Der Stab zeigt sechs Stunden nach dem Hochstand einen Meter. Das Wasser ist auf den Tiefstand gesunken.",
   paint({ctx,m}){
     const t=3+6*m.range(0,5,linear);
     const minutes=Math.round(t*60);
     const time=String(Math.floor(minutes/60)).padStart(2,"0")+":"+String(minutes%60).padStart(2,"0");
     gauge(ctx,f.value(t),m.t,{title:time+" Uhr"});
   }}),
  fields:[piTerm("inside","Innenwinkel","3π/2",{unit:"rad",wrong:"Kürze 9π/6. Der Winkel soll direkt aus dem Argument der gegebenen Funktion stammen."}),
    number("water","H(9)",1,{unit:"m",wrong:"Die Hälfte der Periode nach dem Hochstand liegt der Tiefstand."}),
    number("next","Nächster Hochstand",15,{unit:"Uhr",wrong:"Gehe vom ersten Hochstand zwölf Stunden vorwärts."})],
  hint:"Drei Viertel eines Umlaufs ergeben am Einheitskreis die Höhe −1.",
  solution:"9π/6 = 3π/2. Der Sinus ist −1. Damit ist H(9) = 3 − 2 = 1 m. Das nächste Hoch erreicht der Pegel um 15 Uhr."},
 {tag:"Zwei Zeiten",title:"Ein Wert auf dem Hinweg und dem Rückweg",question:"Wann liegt der Pegel zwischen 0 und 12 Uhr genau bei 4 m? Gib die erste und die zweite Uhrzeit in ganzen Stunden an. Nutze sin(π/6) = 1/2.",
  paper:"linen",alt:"Eine Sinuskurve und die waagerechte Linie für vier Meter auf einem Zwölfstundenfenster.",
  paint({ctx,p,model}){
    const g=plane([0,12],[0,6],[66,68,617,236]);
    waveWindow(ctx,p,g,{...axes,dx:1,dy:1,yTitle:"Pegel in m"});
    wavePlot(ctx,p,g,f,{marks:model.done?[1,5]:[]});
    line(ctx,[g.point(0,4),g.point(12,4)],p.other,3,[9,6]);
  },fields:[number("first","Steigend um",1,{unit:"Uhr",wrong:"Bringe 3 auf die andere Seite und teile durch 2. Der kleinere Winkel ist π/6."}),
    number("second","Fallend um",5,{unit:"Uhr",wrong:"Der zweite Zeitpunkt liegt genauso weit hinter 3 Uhr wie der erste davor."})],
  hint:"Auch 5π/6 hat als Sinus den Wert 1/2. Welchen Weg legt der innere Winkel in einer Stunde zurück?",
  solution:"Für 4 m muss der Sinus 1/2 betragen. Die Winkel π/6 und 5π/6 entsprechen 1 Uhr und 5 Uhr. Eine einzelne Höhenmessung kann die Richtung nicht bestimmen. Alle Ergebnisse beziehen sich auf das vereinfachte Modell."}
 ]});
