import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { witness,basedOn } from "../../shared/math/tasks/witness.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { columnSheet } from "../../shared/math/view/column-path.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { label,line,dot,arrow } from "../../shared/math/view/draw.js";
import { chain } from "../../shared/math/view/sequence.js";

function shift([x,y]){return [x.add(1),y];}
const add=(a,b)=>a.map((x,j)=>x.add(b[j]));
const g=columnSheet({center:[342,209],unit:61,rx:4.7,ry:2.65});
function translated({ctx,p,m,model}){
  g.axes(ctx,p,{numbers:"outer",gridLines:true,size:19});
  const k=model.show?m.range(.1,2.4):0;
  for(const d of [0,1.14]){
    const path=t=>[[-3+t,-1.34+d],[3+t,1.34+d]].map(g.at);
    line(ctx,path(0),p.ink,2.1,[7,6]);
    line(ctx,path(k),d?p.other:p.mark,4.2);
  }
  g.mark(ctx,p,[0,0],{ink:p.ink,name:"O",offset:[-22,-25]});
  if(k){
    g.vector(ctx,p,[k,0]);
    g.mark(ctx,p,[k,0],{name:"T(O)",offset:[29,-26]});
  }
}
function compare({ctx,p,m,model}){
  mathLines(ctx,p,m,[[0,"T(x, y) = (x + 1, y)"],[0,"T(u + v)"],[0,"T(u) + T(v)"]],{y:15,h:255,w:650,size:37});
  if(model.done)notation(ctx,p,["T(u) + T(v) = T(u + v) + (1, 0)"],380,330,{size:35,ink:p.mark});
}
function nonlinear({ctx,p,m,model}){
  notation(ctx,p,["N(x, y) = (",pow("x",2),", y)"],380,29,{size:31});
  // The two operation orders have the same input but opposite outputs.
  // Keep the vector origin at the centre of each card, with one common unit.
  for(const [j,words] of [["u","−u","N(−u)"],["u","N(u)","−N(u)"]].entries()){
    const color=j?p.other:p.mark;
    chain(ctx,p,j?[1,1,-1]:[1,-1,1],{
      x:99,y:112+173*j,end:661,r:55,ink:color,caption:i=>words[i],
      link:i=>i===j+1?"mal −1":"N",advance:()=>1,
      show:i=>i?(model.show?m.range(i*1.35-1,i*1.35-.1):0):1,
      unknown:"?",
      node:({x,y,v})=>{
        label(ctx,"("+(v<0?"−1":"1")+" | 0)",x,y-19,{size:26,color:p.ink});
        line(ctx,[[x-42,y+20],[x+42,y+20]],p.grid,2);
        arrow(ctx,[x,y+20],[x+39*v,y+20],color,4,12);
        dot(ctx,x,y+20,4.4,p.ink);
      }
    });
  }
}
exercise({decoration:false,lead:"„T(x, y) = (x + 1, y) verschiebt die ganze Ebene. Dabei bleiben parallele Geraden parallel. Also ist T linear.“",
  steps:[
    {tag:"Urteil",title:"Wo bricht der Schluss?",question:"Prüfe zuerst T(0, 0). Entscheide, ob die Beobachtung über die Geraden ausreicht. Gib Paare in der Form x | y ein.",
      widget:reveal({paint:translated,paper:"tide",alt:"Zwei parallele Geraden. Eine davon geht durch den Ursprung O.",
        explain:"Nach der Verschiebung bleiben beide Geraden parallel. Der alte Ursprung landet bei (1 | 0)."}),
      fields:[point("zero","Bild von (0 | 0)",[1,0],{wrong:"Auch für x = 0 wird eine Eins addiert."}),
        choice("logic","Welche Begründung trägt?",{parallel:"Der Fehler ist schon die erste Beobachtung. Die Parallelen schneiden sich nach der Verschiebung.",origin:"Parallelität bleibt erhalten. Linearität würde aber T(0) = T(0 · u) = 0 · T(u) = 0 erzwingen.",yes:"Alle Geraden bleiben Geraden. Damit ist T linear."},"origin",
          {wrong:"Eine lineare Abbildung muss mit Vielfachen verträglich sein. Prüfe den Faktor null."})],
      hint:"Die Verschiebung ist überall dieselbe. Welche Bedingung muss jede lineare Abbildung am Ursprung erfüllen?",
      solution:"T(0, 0) = (1, 0) ist ein Gegenbeispiel zur notwendigen Bedingung T(0) = 0. Die Parallelität bleibt trotzdem erhalten. Diese Verschiebung ist eine affine Abbildung."},
    {tag:"Eigene Probe",title:"Ein Versatz oder zwei?",question:"Wähle zwei beliebige Vektoren u und v. Gib beide ein. Berechne dann links und rechts getrennt, was bei der Additionsprobe herauskommt.",
      paint:compare,alt:"T addiert zur ersten Koordinate jedes Eingabevektors eine Eins. Vergleiche T(u + v) mit T(u) + T(v).",
      fields:[witness("u","u"),witness("v","v"),
        basedOn("left","T(u + v)",read=>shift(add(read("u"),read("v"))),"Addiere zuerst die ursprünglichen Vektoren. Verschiebe nur das Ergebnis."),
        basedOn("right","T(u) + T(v)",read=>add(shift(read("u")),shift(read("v"))),"Verschiebe zuerst jeden einzelnen Vektor. Wie oft kommt die Eins vor?"),
        choice("law","Wie oft gilt die Additionsregel?",{sometimes:"Nur wenn mindestens eine erste Koordinate null ist.",never:"Für kein Paar. Die rechten ersten Koordinaten enthalten zusammen zweimal den Versatz.",all:"Für alle Vektoren mit gleichem y."},"never",
          {wrong:"Ziehe T(u + v) von T(u) + T(v) ab. Was hängt noch von den Eingaben ab?"})],
      hint:"Mit u = (a | b) und v = (c | d) steht links als erste Koordinate a+c+1. Wie viele Verschiebungen wirken rechts?",
      solution:"Links erhältst du (a+c+1 | b+d), rechts (a+c+2 | b+d). Die feste Differenz (1 | 0) widerlegt die Additionsregel für jedes Paar."},
    {tag:"Umkehrung",title:"Der Ursprung bleibt stehen",question:"N(x, y) = (x², y) lässt die Null fest. Prüfe die Linearität am Vektor u = (1 | 0) mit dem Faktor −1.",
      widget:reveal({paint:nonlinear,paper:"meadow",alt:"Beide Wege beginnen bei u = (1 | 0). Oben zuerst mit −1 multiplizieren, unten zuerst N anwenden.",
        explain:"Oben ergibt N(−u) den Vektor (1 | 0). Unten zeigt −N(u) in die Gegenrichtung (−1 | 0)."}),
      fields:[point("negative","N(−u)",[1,0],{wrong:"Setze −1 in die erste Komponente ein und quadriere mit Klammern."}),
        point("opp","−N(u)",[-1,0],{wrong:"Bilde zuerst N(u). Kehre erst dann beide Vorzeichen um."}),
        choice("conclusion","Folgerung",{iff:"Ein fester Ursprung genügt für Linearität.",must:"Ein fester Ursprung ist notwendig. Dieser Fall verletzt trotzdem die Regel für Vielfache.",no:"Lineare Abbildungen müssen den Ursprung nie festlassen."},"must",
          {wrong:"Prüfe die Richtung der Aussage. Aus linear folgt nulltreu. Gilt die Umkehrung?"})],
      hint:"Ziehe ein Minus nur dann vor eine Abbildung, wenn du das Gesetz dafür nachgewiesen hast.",
      solution:"N(−u) = (1 | 0), aber −N(u) = (−1 | 0). Ein fester Ursprung allein beweist keine Linearität."}
  ],ending:"Ein einziges Gegenbeispiel widerlegt eine Allaussage. Ein übereinstimmendes Beispiel allein beweist sie nicht."});
