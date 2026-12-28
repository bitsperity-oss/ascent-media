import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { basisSteps } from "../../shared/math/tasks/basis-steps.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { planarColumns } from "../../shared/math/models/vector-map.js";
import { columnSheet,columnPath } from "../../shared/math/view/column-path.js";
import { basisNet } from "../../shared/math/view/basis-net.js";
import { arrayMath } from "../../shared/math/view/array-math.js";
import { arrayOf } from "../../shared/math/view/matrix-product.js";
import { dot,line,group } from "../../shared/math/view/draw.js";
import { notation } from "../../shared/math/view/notation.js";

const B=planarColumns([1,1],[1,-1]),C=planarColumns([1,1],[-2,-2]);
const g=columnSheet({unit:56,center:[222,199],rx:3.01,ry:2.86});
const term=(id,label,answer,wrong)=>expression(id,label,answer,{symbols:["a","b"],wrong});
function start({ctx,p,m,model},map=B){
  const grid=map.frame();
  g.axes(ctx,p,{numbers:true,size:19});
  if(model.show&&map!==B)group(ctx,{opacity:m.range(0,1.8)},()=>{
    line(ctx,[g.at([-2.6,-2.6]),g.at([2.6,2.6])],p.mark,3,[7,6]);
  });
  basisNet(ctx,p,g,grid,{n:1,names:map===B?["u","v"]:["u","w"]});
  arrayMath(ctx,p,[map===B?"B =":"C =",arrayOf(map.A)],584,109,{width:275,size:38});
  if(!model.show)return;
  group(ctx,{opacity:m.range(0,1.8)},()=>{
    if(map===B){
      line(ctx,[[.25,.25],[.5,0],[.25,-.25]].map(g.at),p.mark,3);
      notation(ctx,p,["u · v = 0"],584,233,{ink:p.other,size:30});
    }else{
      notation(ctx,p,["w = −2u"],584,233,{ink:p.other,size:30});
    }
    notation(ctx,p,["det = "+String(map.det).replace("-","−")],584,315,{ink:p.mark,size:33});
  });
}
const q=[-1,2],weights=B.coordinates(q);
function missing({ctx,p,model,m}){
  const sheet=columnSheet({unit:45,center:[380,201],rx:5.7,ry:3.58});
  sheet.axes(ctx,p,{numbers:"outer",gridLines:true,size:18});
  const grid=B.frame();
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
    const v=grid.apply([a,b]);
    if(Math.abs(v[0])>5||Math.abs(v[1])>3)continue;
    dot(ctx,...sheet.at(v),5,p.other,p.paper,1);
  }
  sheet.mark(ctx,p,q,{name:"Q",offset:[16,-20],ring:true});
  if(model.show)columnPath(ctx,p,sheet,grid,weights.map(x=>x.number()),{showNet:false,
    progress:[m.range(0,1),m.range(1,2.5)],join:m.range(2.4,3)});
}
exercise({decoration:false,lead:"Zwei Pfeile u = (1 | 1) und v = (1 | −1) sollen neue Koordinaten liefern. Die alten Achsen x und y bleiben zum Vergleich stehen.",
  steps:[
    {tag:"Basis",title:"Schräg zum Papier",question:"B enthält u und v in dieser Reihenfolge als Spalten. Prüfe, ob sie eine Basis von ℝ² bilden. Welche Form haben die neuen Maschen?",
      widget:reveal({paint:start,paper:"tide",alt:"u zeigt nach rechts oben, v nach rechts unten. Beide sind gleich lang.",
        explain:"Die Pfeile schließen einen rechten Winkel ein. Ihre Determinante beträgt −2."}),
      fields:[number("det","Determinante",String(B.det),{wrong:"Rechne in der vorgegebenen Spaltenfolge 1 · (−1) − 1 · 1."}),
        number("dot","Skalarprodukt u · v",0,{wrong:"Multipliziere gleichnamige Komponenten und addiere."}),
        choice("basis","Schluss",{no:"Eine negative Determinante schließt eine Basis aus.",unequal:"Die Pfeile sind unabhängig und bilden schiefe, nicht rechtwinklige Maschen.",yes:"Die Determinante ist ungleich null. Die gleich langen, senkrechten Pfeile erzeugen Quadrate."},"yes",
          {wrong:"Das Vorzeichen der Determinante beschreibt die Orientierung. Für den Winkel prüfe das Skalarprodukt."})],
      hint:"Die Determinante entscheidet über die Unabhängigkeit. Das Skalarprodukt liefert eine andere Information.",
      solution:"det B = −2 ≠ 0, also bilden u und v eine Basis. Beide Längen sind √2 und u · v = 0. Das Gitter liegt schräg zu den alten Achsen, hat aber rechtwinklige Maschen. Die Reihenfolge u, v kehrt die Orientierung um."},
    {tag:"Weg",title:"Erreiche (5 | 1)",question:"Wähle a und b so, dass a·u + b·v beim Zielring endet. Gib außerdem die beiden Koordinaten als allgemeine Terme in a und b ein.",
      ...basisSteps(B,[5,1]),fields:[
        term("x","x(a,b)","a+b","Beide Pfeile haben dieselbe erste Koordinate."),
        term("y","y(a,b)","a-b","Der Pfeil v führt mit jeder positiven Einheit eine Einheit abwärts.")],
      hint:"Die Zielkoordinaten liefern a+b = 5 und a−b = 1. Addiere die Gleichungen.",
      solution:"Es gilt (x | y) = (a+b | a−b). Aus 2a = 6 folgt a = 3 und b = 2. Die Probe 3(1 | 1) + 2(1 | −1) = (5 | 1) bestätigt die neuen Koordinaten (3 | 2)."},
    {tag:"Zwischenraum",title:"Ein Punkt ohne Knoten",question:"Die kleinen Punkte markieren ganze Kombinationen. Q = (−1 | 2) fehlt darunter. Bestimme seine Koordinaten in der Basis u, v. Erkläre die Lücke.",
      widget:reveal({paint:missing,paper:"linen",alt:"An jedem markierten Gitterpunkt haben x und y dieselbe Parität. Q liegt zwischen Knoten.",
        explain:"Ein halber Schritt mit u und anderthalb rückwärts mit v führen zu Q."}),
      fields:[point("q","Koordinaten a | b",weights.map(String),{wrong:"Nutze 2a = x + y und 2b = x − y."}),
        choice("reason","Welche Erklärung gilt?",{miss:"Q ist durch die Basis nicht erreichbar.",odd:"Für ganze Gewichte ist x + y = 2a gerade. Bei Q ist x + y ungerade. Reelle Gewichte sind erlaubt.",real:"Eine Basis verlangt immer ganze Gewichte."},"odd",
          {wrong:"Die Maschen markieren nur ganzzahlige Schritte. Welche Zahlen sind als Koeffizienten in ℝ² zugelassen?"})],
      hint:"Die Summe der Koordinaten von Q ist 1. Wie groß muss dann 2a sein?",
      solution:"a = 1/2 und b = −3/2. Mit ganzen Schritten würdest du nur Punkte erreichen, für die x und y beide gerade oder beide ungerade sind. Eine reelle Basis lässt alle reellen Gewichte zu."},
    {tag:"Gegenfall",title:"Wenn eine Richtung fehlt",question:"Ersetze v durch w = (−2 | −2). Wie viele Darstellungen a·u + b·w besitzen jetzt die beiden Ziele?",
      widget:reveal({paper:"clay",paint:f=>start(f,C),alt:"u = (1 | 1), w = (−2 | −2).",explain:"Beide Spalten sind parallel. Alle Kombinationen liegen auf y = x."}),
      fields:[number("d","Neue Determinante",String(C.det),{wrong:"Beide Produkte in der Determinante sind −2."}),
        choice("target","Ziel (5 | 1)",{one:"Eine",many:"Unendlich viele",none:"Keine"},"none",{wrong:"Kann eine Kombination jetzt zwei verschiedene Koordinaten haben?"}),
        choice("target2","Ziel (3 | 3)",{none:"Keine",one:"Eine",many:"Unendlich viele"},"many",{wrong:"Für b darfst du jede reelle Zahl einsetzen. Wie muss dann a aussehen?"})],
      hint:"Klammere u aus. Es bleibt (a − 2b) · u.",
      solution:"det C = 0. Alle Bilder haben gleiche Koordinaten. (5 | 1) fehlt, während (3 | 3) für jedes reelle b mit a = 3 + 2b erreicht wird."}
  ],ending:"Bei einer Basis sind sowohl Erreichbarkeit als auch Eindeutigkeit gesichert."});
