import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { through3 } from "../../shared/math/models/space-line.js";
import { difference,equal3,float3,multiple,squared } from "../../shared/math/models/triple.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { planeGrid,spot3,shadows3,vector3 } from "../../shared/math/view/space.js";
import { label,dot,line,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { bellMeadow,corolla } from "../../shared/math/material/bellflower.js";
import { bee } from "../../shared/math/material/bee.js";

const A=[2,1,5],B=[5,5,17],g=through3(A,B),C=g.point("3/2");
const meadow=bellMeadow(711);
function departure({ctx,p}){
  meadow(ctx,0);
  box(ctx,39,26,682,114,"#fff9e7e8",17);
  for(const [i,t] of ["A (2 | 1 | 5)","B (5 | 5 | 17)"].entries())
    label(ctx,t,86+i*337,83,{color:p.ink,size:38,align:"left",face:"Fraunces"});
  line(ctx,[[308,83],[393,83]],p.mark,4);
  line(ctx,[[379,71],[393,83],[379,95]],p.mark,4);
  bee(ctx,387,218,87,{angle:-.27,flight:.62});
}
const c=spaceFrame({box:[[0,9],[0,10],[0,29]],pitch:.43,yaw:3.74,view:[40,30,251,338]});
function track({ctx,p,model}){
  const k=model.positions.k,t=k/4,Q=float3(g.point(t)),P=c.project(Q);
  planeGrid(ctx,p,c,2);
  shadows3(ctx,p,c,Q,{which:[2]});
  line(ctx,[c.project(A),c.project(float3(g.point(2)))],p.ink,2.4,[4,6]);
  vector3(ctx,p,c,A,B,{ink:p.other});
  if(k!==4)vector3(ctx,p,c,B,Q,{ink:p.mark});
  for(const [q,n] of [[A,"A"],[B,"B"]])spot3(ctx,p,c,q,{name:n,offset:[35,-14],ink:p.ink});
  bee(ctx,...P,19,{angle:Math.atan2(c.project(B)[1]-c.project(A)[1],c.project(B)[0]-c.project(A)[0])});
  label(ctx,"Vom Start bis zur Biene",523,61,{size:27,color:p.ink});
  line(ctx,[[331,125],[715,125]],p.grid,16);
  if(k)line(ctx,[[331,125],[331+k*48,125]],p.other,11);
  for(let i=0;i<9;i++){
    const x=331+48*i;
    line(ctx,[[x,112],[x,138]],p.ink,2);
    if(i%4===0)label(ctx,decimal(i/4),x,166,{color:p.ink,size:26});
  }
  dot(ctx,331+k*48,125,11,p.mark,p.paper,2);
  arrayMath(ctx,p,["A +",decimal(t),"·",col([3,4,12]),"= C"],523,272,{size:35,width:410});
}
const possibilities=[[3.5,3,11],[3.5,7,23],C];
function alternatives({ctx,p,model}){
  for(const [i,q] of possibilities.entries()){
    const x=139+241*i;
    const u=difference(q,B),k=multiple(g.u,u);
    corolla(ctx,x,68,33,i);
    label(ctx,["D","E","C"][i],x+50,68,{size:29,color:p.ink});
    arrayMath(ctx,p,[col(float3(u).map(n=>decimal(n)),{ink:p.other})],x,203,{size:41});
    if(model.done)label(ctx,k===null?"Knick":k.n<0?"Rückweg":"Weiterflug",x,335,{size:28,color:p.mark});
  }
}
exercise({decoration:false,
  lead:"Im Modell fliegt eine Biene von A(2 | 1 | 5) nach B(5 | 5 | 17). Alle Angaben sind in Metern. Sie fliegt von B aus noch 6,5 m geradlinig in derselben Richtung weiter.",
  steps:[{tag:"Maßstab",title:"Ein Flug als Längeneinheit",question:"Bestimme den Vektor u von A nach B, seinen Betrag und den Anteil des bisherigen Weges, der ab B dazukommt.",
    paper:"meadow",paint:departure,alt:"Eine Biene über Glockenblumen. A und B sind als Orte in einem rechtwinkligen Koordinatensystem angegeben.",
    fields:[tripleField("u","Flugvektor u",g.u,{wrong:"B ist das Ziel des ersten Fluges. Ziehe jede Startkoordinate ab."}),
      radical("d","Länge von u",1,squared(g.u),{simplify:false,unit:"m",wrong:"Berechne die Wurzel der Summe der drei Komponentenquadrate."}),
      number("share","Zusatzweg geteilt durch bisherigen Weg","1/2",{wrong:"Teile 6,5 durch die Länge des ersten Fluges. Der Faktor hat keine Einheit."})],
    hint:"Der Bodenschatten ist 5 m lang. Hinzu kommt ein Höhenunterschied von 12 m. Wie groß ist die Hypotenuse?",
    solution:"B − A = (3 | 4 | 12). Der Betrag ist √(9 + 16 + 144) = 13 m. Für 6,5 m in derselben Richtung muss der gesamte Vektor mit 6,5/13 = 1/2 multipliziert werden."},
    {tag:"Weiterflug",title:"Ein Ziel, zwei Ausgangspunkte",question:"Stelle den Faktor t ab A so ein, dass die Biene ihr neues Ziel C erreicht. Gib C an. Die Skala zählt Vielfache des ersten Flugs. Bei welcher Rechnung kannst du stattdessen in B starten?",
      widget:adjust({paper:"linen",alt:"Schrägbild des Flugs, daneben ein Maßstab für den Faktor t in A + t·u. B liegt bei t = 1.",
        controls:[{key:"k",label:"Faktor t ab A",min:0,max:8,start:4,format:k=>decimal(k/4)}],
        describe:({k})=>"Die Biene liegt beim Faktor "+decimal(k/4)+".",paint:track}),
      validate:({k=4})=>k!==6?k===2?"Mit 1/2 ab A bist du erst auf halbem Weg nach B.":"Berücksichtige ab A auch den Flug bis B.":null,
      fields:[tripleField("c","Neues Ziel C",C,{wrong:q=>{
        if(equal3(q,difference(C,B)))return "Das ist der Zusatzvektor. An welchem Ort beginnt er?";
        const r=g.parameter(q);
        return r===null?"Prüfe, ob alle Koordinatenänderungen denselben Faktor besitzen.":r.n<r.d?"Dieser Ort liegt vor B.":"Die Richtung passt. Prüfe die Länge ab B.";
      }}),choice("from","Vom Zwischenziel aus",{add:"B + 0,5·u",full:"B + 1,5·u",scale:"1,5·B"},"add",{wrong:"In B ist die erste Weglänge bereits zurückgelegt. Der Ortsvektor von B weist vom Ursprung dorthin."})],
      hint:"Verlängere um die Hälfte von u. Beginne in B oder rechne ab A mit der gesamten Weglänge 19,5 m.",
      solution:"Ab A ist t = 1,5. Ab B kommt nur noch (1,5 | 2 | 6) hinzu. Beide Rechnungen führen zu C(6,5 | 7 | 23). Allgemein lautet die Verlängerung um d > 0 ab B für u ≠ 0 genau B + (d/|u|)·u."},
    {tag:"Gegenprobe",title:"Gleiche Länge, anderer Kurs",question:"Von B aus führen drei Zusatzvektoren zu D, E und C. Jeder misst 6,5 m. Welcher Faktor von u führt zu D? Wieso liegt E trotz gleicher Fluglänge außerhalb der Fluggeraden?",
      paper:"meadow",paint:alternatives,alt:"Ab B nach D geht es um (−1,5 | −2 | −6), nach E um (−1,5 | 2 | 6), nach C um (1,5 | 2 | 6).",
      fields:[number("reverse","Faktor von u ab B nach D","-1/2",{wrong:"Alle drei Komponenten haben das entgegengesetzte Vorzeichen zum Hinflug."}),
        choice("corner","Weg zu E",{away:"Schon eine negative Komponente verhindert Kollinearität.",sign:"x verlangt den Faktor −1/2, y und z verlangen +1/2.",same:"Die Länge bestimmt den Vektor eindeutig."},"sign",{wrong:"Vergleiche jeden Eintrag mit dem passenden von (3 | 4 | 12). Wie viele verschiedene Faktoren brauchst du?"})],
      hint:"Quadrieren löscht Vorzeichen. Kollinearität verlangt einen einzigen gemeinsamen Faktor. Für Vorwärtsflug muss er außerdem positiv sein.",
      solution:"D gehört zum Faktor −1/2 ab B. Der Flug bleibt auf der Geraden und kehrt bis zur Mitte zwischen A und B zurück. E erzwingt widersprüchliche Faktoren. Nur C gehört zum selben Kurs mit positivem Faktor."}
  ]});
