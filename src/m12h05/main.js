import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { normalField,planeEquation,readPlane } from "../../shared/math/tasks/plane-equation.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { inner,float3,crossProduct,translate,readTriple } from "../../shared/math/models/triple.js";
import { spannedPlane } from "../../shared/math/models/space-plane.js";
import { normalPatch } from "../../shared/math/view/normal-patch.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { interceptFrame } from "../../shared/math/view/intercepts.js";
import { spot3 } from "../../shared/math/view/space.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { label,line } from "../../shared/math/view/draw.js";
import { notation } from "../../shared/math/view/notation.js";

const A=[2,0,0],u=[-2,3,0],v=[-2,0,6],N=[3,2,1],E=spannedPlane(A,u,v);
const c=spaceFrame({target:A,center:[193,269],yaw:1.55,pitch:.6,unit:31});
const page=interceptFrame(),box=[[0,5],[0,6],[0,7]];
const roof={s:[-.12,1.08],t:[-.1,1.04]};
function direction({ctx,p,model}){
  let n;
  try{
    const q=float3(readTriple(model.values.n)),len=Math.hypot(...q);
    if(len&&Number.isFinite(len))n=q.map(x=>x/len*3.25);
  }catch{}
  normalPatch(ctx,p,c,A,u,v,n??N,{net:roof,normal:n?1:0,showMarks:model.done});
  arrayMath(ctx,p,[col(u,{ink:p.mark}),"×",col(v,{ink:p.other})],534,108,{height:168,width:300});
  if(n)label(ctx,"Richtung deiner Eingabe",524,270,{size:23,color:p.ink});
}
function layers({ctx,p,model}){
  let row;
  try{row=readPlane(model.values.eq??"").row.map(x=>x.number());}catch{}
  const visible=row?.every(Number.isFinite)&&Math.hypot(...row.slice(0,3))>0;
  page.paint(ctx,p,[2,3,6],{grid:null,after(){
    if(visible)glassPlanes(ctx,page.c,[{row,box,ink:p.other,alpha:.4,dash:[8,5],stroke:3.5}]);
  }});
  label(ctx,"Dach ABC",599,88,{size:25,color:p.mark});
  label(ctx,"Deine Ebene",599,143,{size:25,color:p.other});
  line(ctx,[[508,176],[690,176]],p.other,3.8,[8,5]);
}
exercise({decoration:false,lead:"Eine Dachfläche liegt in der Ebene X = (2 | 0 | 0) + s (−2 | 3 | 0) + t (−2 | 0 | 6). Der Start ist A. Die beiden Richtungen heißen u und v. Die Ebene setzt sich über alle Dachkanten hinaus fort.",
  steps:[
    {tag:"Richtung",title:"Finde eine Normale",question:"Bilde zuerst u × v. Gib dann eine beliebige Normale n an. Der gezeichnete Pfeil zeigt ihre Richtung mit einheitlicher Länge.",
      paint:direction,alt:"Schräges Netz mit den Kanten u und v ab A. Bei vollständiger Eingabe erscheint ein Pfeil deiner Richtung.",
      fields:[tripleField("product","u × v",crossProduct(u,v),{wrong:"Hier zählt auch die Länge. Beim mittleren Eintrag ziehst du (−2) · 6 von 0 ab."}),
        normalField("n","Eine Normale n",E)],
      hint:"Die drei Komponenten des Kreuzprodukts sind 3 · 6, 0 − (−2) · 6 und 0 − 3 · (−2). Für die zweite Eingabe darfst du alle drei Zahlen durch denselben Wert ungleich null teilen.",
      solution:"u × v = (18 | 12 | 6). Durch sechs geteilt ergibt das (3 | 2 | 1). Jedes von null verschiedene Vielfache ist ebenfalls eine Normale."},
    {tag:"Lotproben",title:"Befestige das Lot am richtigen Ort",question:"Arbeite ab jetzt mit n = (3 | 2 | 1). Prüfe beide Skalarprodukte. Wähle anschließend die zugehörige Normalenform.",
      paper:"tide",alt:"Ein Pfeil n ist am Stützpunkt A befestigt. Die beiden Kanten gehen ebenfalls von A aus.",
      paint({ctx,p,model}){
        normalPatch(ctx,p,c,A,u,v,N,{net:roof,showMarks:model.done});
        arrayMath(ctx,p,["n =",col(N)],520,116,{height:147});
        arrayMath(ctx,p,["A =",col(A)],520,290,{height:147});
      },fields:[number("u","n · u",String(inner(N,u)),{wrong:"Für u findest du −6 und +6. Der z-Anteil entfällt."}),
        number("v","n · v",String(inner(N,v)),{wrong:"Der erste Beitrag ist −6, der letzte +6."}),
        choice("form","Welche Gleichung gilt für alle Dachpunkte X?",{origin:"n · X = 0",start:"n · (X − A) = 0",edge:"u · (X − A) = 0"},"start",
          {wrong:"Der Prüfpfeil führt von A nach X. Er steht senkrecht zur Normalen. Prüfe die Gleichung auch an A und A + u."})],
      hint:"Eine Bedingung muss den Ort festhalten. Der Ursprung liegt unter diesem Dach. Bei X = A muss die Gleichung erfüllt sein.",
      solution:"n · u = −6 + 6 + 0 = 0 und n · v = −6 + 0 + 6 = 0. Somit verschwindet n · (s u + t v) für alle s und t. Das ist genau n · (X − A) = 0."},
    {tag:"Koordinaten",title:"Von der Differenz zur Gleichung",question:"Berechne n · A. Schreibe die Gleichung in x, y und z. Im Bild erscheint der sichtbare Teil deiner Ebene im ersten Oktanten, also für nichtnegative Koordinaten.",
      paper:"meadow",paint:layers,alt:"Dreieck ABC mit A auf x, B auf y und C auf z. Der gestrichelte Umriss zeigt den Ausschnitt der eingegebenen Ebene.",
      fields:[number("d","n · A",String(inner(N,A)),{wrong:"Setze A = (2 | 0 | 0) ein. Nur die erste Koordinate liefert einen Beitrag."}),
        planeEquation("eq","Gleichung des Dachs",E,{level:"Die Richtung stimmt. Deine Ebene verfehlt A(2 | 0 | 0). Prüfe, wie du die rechte Seite skaliert hast."})],
      hint:"Multipliziere n skalar mit (x−2 | y | z). Bringe dann die Konstante auf die andere Seite.",
      solution:"3(x − 2) + 2y + z = 0 ergibt 3x + 2y + z = 6. Für A, B(0 | 3 | 0) und C(0 | 0 | 6) entsteht jeweils sechs. Jede äquivalente Umstellung beschreibt dieselbe Ebene."},
    {tag:"Dachprobe",title:"Ein Punkt auf der Verlängerung",question:"Leite die Höhe z als Term in x und y her. Prüfe P(1 | 1 | 1) und Q(−2 | 3 | 6). Beide erfüllen die Ebenengleichung. Welche Punkte liegen auf dem dreieckigen Dachstück ABC? Bestimme dazu s und t für Q.",
      paper:"night",alt:"A, B und C begrenzen ein Dreieck innerhalb des ganzen Netzes. Über seine Kanten hinaus läuft die Ebene weiter.",
      paint({ctx,p,model}){
        page.paint(ctx,p,[2,3,6],{grid:null});
        if(model.done){
          for(const [name,q] of [["P",[1,1,1]],["Q",float3(translate(translate(A,u),v))]])spot3(ctx,p,page.c,q,{name,offset:[21,-17]});
        }else notation(ctx,p,"3x + 2y + z = 6",559,116,{size:34});
      },fields:[expression("z","z in x und y","6-3x-2y",{symbols:["x","y"],subject:"z",wrong:"Lass z links stehen. Ziehe 3x und 2y auf beiden Seiten ab."}),
        number("s","s für Q",1,{wrong:"Die y-Koordinate von Q ist 3s."}),number("t","t für Q",1,{wrong:"Die Höhe von Q ist 6t."}),
        choice("surface","Auf dem begrenzten Dreieck liegen …",{q:"nur Q.",both:"beide Punkte.",p:"nur P.",none:"keiner der beiden Punkte."},"p",
          {wrong:"Auf dem Dreieck sind s und t nichtnegativ und ihre Summe höchstens eins. Q hat eine negative x-Koordinate."})],
      hint:"Auf der Kante BC ist s + t = 1. Im Inneren ist die Summe kleiner. Lies s immer aus y = 3s ab und t aus z = 6t.",
      solution:"z = 6 − 3x − 2y. P hat s = 1/3 und t = 1/6, also s + t = 1/2. Q hat s = t = 1 und damit x = −2. Die Gewichte von A, B und C sind 1 − s − t, s und t. Nur für P sind alle drei nichtnegativ."}
  ]});
