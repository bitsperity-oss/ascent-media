import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { waveFit } from "../../shared/math/tasks/wave-fit.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { wave,piLabel } from "../../shared/math/models/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { waveWindow,wavePlot } from "../../shared/math/view/wave.js";
import { line,label,dot,arrow } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const pi=Math.PI,f=wave(-2,3,pi/6,1);
const fit=waveFit({
 target:f,grid:plane([0,2*pi],[-5,5],[67,61,622,252]),axes:{dy:2,dx:pi/3},
 alt:"Deine durchgezogene Kurve mit gestrichelter Mittellinie. Zu Beginn ist der unveränderte Sinus eingestellt.",paper:"linen",
 controls:[
   {key:"a",label:"Faktor a",min:-3,max:3,start:1},
   {key:"b",label:"Faktor b",min:1,max:4,start:1},
   {key:"h",label:"Versatz h",min:-6,max:6,step:pi/6,format:n=>piLabel(n*pi/6)},
   {key:"d",label:"Höhe d",min:-2,max:2}],
 caption:({a,b,h,d})=>decimal(a)+" · sin("+b+" · (x "+(h<0?"+ ":"− ")+piLabel(Math.abs(h))+")) "+(d<0?"− ":"+ ")+Math.abs(d)
});
const g=plane([0,pi],[-2,5],[92,55,591,242]),dx=pi/12;
const grip=(at,pick)=>({at,pick});
const controls=[{key:"mid",label:"Mitte",min:-2,max:2},{key:"amp",label:"Amplitude",min:1,max:3,start:1},
 {key:"length",label:"Periode",min:1,max:12,start:6,format:n=>piLabel(n*dx)},
 {key:"first",label:"Querung",min:0,max:12,start:5,format:n=>piLabel(n*dx)}];
const markers=handles({paper:"tide",controls,alt:"Markiere am Zielgraphen die Lage der Mitte, ihre Entfernung zum Hochpunkt, die Periodenlänge von null aus und die erste fallende Querung.",
 describe:({mid,amp,length,first})=>"Mitte "+mid+", Amplitude "+amp+", Periode "+piLabel(length*dx)+", Querung "+piLabel(first*dx),
 points:({mid,amp,length,first})=>[
   grip([31,g.y(mid)],(x,y)=>({mid:g.model(x,y)[1]})),
   grip([709,g.y(mid+amp)],(x,y,v)=>({amp:g.model(x,y)[1]-v.mid})),
   grip([g.x(length*dx),356],(x,y)=>({length:g.model(x,y)[0]/dx})),
   grip(g.point(first*dx,f.value(first*dx)),(x,y)=>({first:g.model(x,y)[0]/dx}))],
 paint({ctx,p,model}){
   const {mid,amp,length,first}=model.positions;
   waveWindow(ctx,p,g,{dx:pi/6,xTitle:"",size:21});
   wavePlot(ctx,p,g,f);
   const v=g.y(mid),u=g.y(mid+amp),z=g.x(length*dx),q=first*dx;
   line(ctx,[[31,v],[709,v]],p.other,3.8,[7,6]);
   arrow(ctx,[709,v],[709,u],p.ink,4,13);
   line(ctx,[[g.x(0),356],[z,356]],p.other,5);
   line(ctx,[g.point(q,f.value(q)),[g.x(q),g.y(-2)]],p.ink,2,[5,6]);
   for(const [a,b,t] of [[31,v,"M"],[709,u,"A"],[z,356,"T"],[...g.point(q,f.value(q)),"Q"]]){
     dot(ctx,a,b,18,p.glow,p.ink,2.4);label(ctx,t,a,b,{color:p.ink,size:21,weight:600});
   }
   label(ctx,"T ab x = 0",595,26,{color:p.other,size:23});
 }});
exercise({decoration:false,lead:"Ziel ist f(x) = −2 sin(3(x − π/6)) + 1. Wir messen x im Bogenmaß. Die vier Regler gehören zu a · sin(b · (x − h)) + d.",
 steps:[
 {tag:"Bauen",title:"Aus einer Welle werden drei",question:"Verwandle die Grundkurve in die Zielkurve. Jede Einstellung mit genau demselben Graphen gilt. Wie viele vollständige Wellen siehst du von 0 bis 2π? Was bewirkt das Minus vor der 2 bei unveränderten b, h und d?",
  ...fit,fields:[number("cycles","Vollständige Wellen",3,{wrong:"Eine Runde der inneren Phase entspricht 2π. Welchen Weg legt sie zurück, wenn x von 0 bis 2π wächst?"}),
   choice("sign","Wirkung des Minuszeichens",{x:"Die Kurve wird an der x-Achse gespiegelt, auch wenn d = 1 ist.",mid:"Die Abstände zur Mittellinie wechseln ihr Vorzeichen. Hochpunkte werden Tiefpunkte.",speed:"Die Periode halbiert sich."},"mid",
    {wrong:"Vergleiche f(x) − 1 mit dem Sinusterm, wenn du nur das äußere Vorzeichen änderst."})],
  hint:"Beginne mit b = 3. Stelle die Verschiebung nach rechts um π/6 ein, spiegle und verdopple mit a und verschiebe zuletzt um 1 nach oben.",
  solution:"Eine passende Einstellung ist a = −2, b = 3, h = π/6, d = 1. Der innere Faktor erzeugt drei Perioden auf [0, 2π]. Das Minus spiegelt an der Mittellinie y = 1. Auch a = 2 und h = −π/6 liefern mit b = 3 und d = 1 dieselbe Kurve."},
 {tag:"Markieren",title:"Vier Marken auf dem Graphen",question:"Setze M auf die Mitte zwischen Hoch und Tief. Ziehe A bis zur Höhe eines Hochpunkts. T misst eine ganze Periode vom linken Hochpunkt aus. Schiebe Q auf die erste fallende Querung der Mitte ab x = 0. Die Regler bewegen dieselben Marken.",
  widget:markers,fields:[],validate:v=>{
    if((v.mid??0)!==1)return "M liegt genau auf halber Höhe zwischen y = 3 und y = −1.";
    if((v.amp??1)!==2)return "Miss mit A den Abstand von der Mitte zu einem Hochpunkt, nicht die gesamte Höhe.";
    if((v.length??6)!==8)return "Die Periode reicht bis zum nächsten Hochpunkt rechts von null. Die Achse ist in Sechsteln von π beschriftet.";
    if((v.first??5)!==2)return "Beim ersten Durchgang fällt die Kurve von oben nach unten durch die Höhe 1. Suche diesen Punkt links vom ersten Tiefpunkt.";
  },
  hint:"Der Abstand zweier Hochpunkte ist 2π/3. Ein Viertel dieser Strecke vom Hochpunkt entfernt liegt eine Querung.",
  solution:"M steht bei 1. Die Amplitude 2 reicht von 1 bis 3. Die Periode 2π/3 reicht von 0 bis zum nächsten Hochpunkt. Bei π/6 ist der innere Winkel null. Wegen des negativen Vorfaktors läuft die Kurve fallend durch die Mitte."},
 {tag:"Übertragen",title:"Die nächste Querung nach oben",question:"Wie weit ist es von der ersten fallenden Querung bis zur nächsten steigenden? Gib auch die x-Koordinate der steigenden Querung an. Schreibe π oder pi.",
  paper:"linen",alt:"Zwei benachbarte Schnitte mit der Mittellinie haben entgegengesetzte Durchgangsrichtungen.",
  paint({ctx,p,model}){
    waveWindow(ctx,p,g,{dx:pi/6});
    wavePlot(ctx,p,g,f,{mid:true,marks:model.done?[pi/6,pi/2]:[pi/6]});
    label(ctx,"Abstand in x-Richtung",380,370,{size:25,color:p.ink});
  },
  fields:[piTerm("half","Abstand","π/3",{wrong:"Nach einer ganzen Periode würde die Welle wieder fallen. Wie weit kommst du in einer halben Periode?"}),
   piTerm("x","x bei der steigenden Querung","π/2",{wrong:"Beginne bei π/6 und addiere eine halbe Periode."})],
  hint:"Die innere Phase läuft von 0 bis π. Für x ist das wegen des Faktors 3 ein Drittel von π.",
  solution:"T/2 = π/3. Die steigende Querung liegt bei π/6 + π/3 = π/2. Die nächste fallende läge erst bei 5π/6."}
 ]});
