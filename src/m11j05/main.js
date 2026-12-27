import { sequence } from "../../shared/math/stage/sequence.js";
import { gauss } from "../../shared/math/models/gauss.js";
import { rowBoard,rowText } from "../../shared/math/view/gauss.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation } from "../../shared/math/view/notation.js";
import { label,group,line,dot } from "../../shared/math/view/draw.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { spot3 } from "../../shared/math/view/space.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track,linear } from "../../shared/math/core/motion.js";

const rows=[[1,2,-1,4],[2,4,-2,8],[0,1,1,3]];
const system=gauss(rows),bad=gauss([rows[0],[2,4,-2,9],rows[2]]);
const view=[43,15,674,298],first=system.steps[0],last=system.steps[1];
function reduce({ctx,p,m}){
  const step=m.t<17?first:last;
  const progress=step===first?m.range(8,12):m.range(18,22);
  rowBoard(ctx,p,null,{step,view,progress});
  label(ctx,m.t<5?"Drei Gleichungen":rowText(step.action),380,354,{size:31,color:p.ink});
}
function stairs({ctx,p,m}){
  const leading=m.t<6?[0]:system.pivots;
  const mark=m.t>=15&&m.t<23?0:m.t>=23&&m.t<30?1:-1;
  rowBoard(ctx,p,system.rows,{view,leading,col:mark});
  const text=m.t<6?"Erster Eintrag ≠ 0":m.t<15?"Zwei Stufen":m.t<23?"Spalte x     a · 1 + b · 0 = 0":
    m.t<30?"Spalte y     0 · 2 + b · 1 = 0":"a = b = 0";
  notation(ctx,p,text,380,358,{size:34});
}
function span({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"I    (1, 2, −1)     II    (0, 1, 1)"],
    [7,"a · I + b · II = (0, 0, 0)"],
    [13,"a = 0     und     b = 0"],[21,"Rang der Koeffizientenmatrix = 2"]],{size:37});
}
function choice({ctx,p,m}){
  rowBoard(ctx,p,system.rows,{view,leading:[0,1],col:2});
  const s=m.t<7?"x   und   y   führen":m.t<14?"z   bleibt frei":"z = t      t ∈ ℝ";
  notation(ctx,p,s,380,355,{size:36,ink:p.other});
}
function formula({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"z = t"],
    [6,"y + t = 3      ⇒      y = 3 − t"],
    [13,"x + 2(3 − t) − t = 4"],
    [19,"x = 4 − 6 + 2t + t = −2 + 3t"],
    [25,"(−2 + 3t | 3 − t | t)"]],{size:36});
}
const g=spaceLine([-2,3,0],[3,-1,1]),room=[[-3,7],[-2,5],[-2,5]],window3=lineWindow(g,room);
const at=track([0,0],[6,0],[10,1],[14,1],[20,2],[24,2],[31,.5]);
function family({ctx,p,m}){
  const t=Math.round(m.at(at)*100)/100,v=window3.at(t),c=spaceFrame({box:room,yaw:2.99-.83*m.range(0,30),pitch:.31,view:[8,17,442,358]});
  glassPlanes(ctx,c,[{row:rows[0],ink:p.other,alpha:.22},{row:rows[2],ink:p.mark,alpha:.22}]);
  path3(ctx,c,window3,p.ink,{width:4.3});
  spot3(ctx,p,c,v,{r:9,ink:p.mark});
  label(ctx,"t = "+decimal(t,2),585,66,{color:p.ink,size:33,face:"Fraunces"});
  for(const [i,s] of ["−2 + 3t","3 − t","t"].entries()){
    label(ctx,"xyz"[i]+" = "+s,583,139+57*i,{color:p.ink,size:30});
  }
  label(ctx,"("+v.map(x=>decimal(x,2)).join(" | ")+")",583,344,{color:p.mark,size:31,max:318});
}
function changed({ctx,p,m}){
  const leading=m.t>9?bad.leads:[0,1];
  rowBoard(ctx,p,bad.rows,{view,leading,focus:[2]});
  label(ctx,m.t<9?"0 = 1":"Rang links 2    ·    erweitert 3",380,355,{size:34,face:"Fraunces",color:p.mark});
}
function close({ctx,p,m}){
  for(const [i,{title,pins,count}] of [
    {title:"Punkt",pins:3,count:0},{title:"Gerade",pins:2,count:1},{title:"Ebene",pins:1,count:2},{title:"Raum",pins:0,count:3}
  ].entries()){
    const x=111+179*i;
    group(ctx,{opacity:m.stagger(i,1.1,0,1.2)},()=>{
      for(let j=0;j<3;j++){
        const X=x-40+40*j;
        dot(ctx,X,126,14,j<pins?p.mark:null,j<pins?p.mark:p.other,3);
      }
      label(ctx,title,x,185,{color:p.ink,size:32,face:"Fraunces"});
      label(ctx,count+" frei",x,238,{color:p.other,size:26});
    });
  }
  label(ctx,"Drei Unbekannte, kein Widerspruch",380,44,{size:30,color:p.ink});
  line(ctx,[[42,287],[714,287]],p.grid,2);
  label(ctx,"Freie Parameter = 3 − Rang",380,342,{color:p.ink,size:35,face:"Fraunces"});
}
sequence([
  {paint:reduce,paper:"meadow",lines:[
    [0,"Drei Zeilen wirken wie drei Bedingungen. Vergleiche die ersten beiden. Erkennst du den Faktor?"],
    [7,"Die zweite ist das Doppelte der ersten. Ziehe zweimal die erste ab. Auch rechts ziehen wir acht von acht ab."],
    [14,"Null gleich null. Diese Zeile schränkt unsere Wahl nicht ein."],
    [19,"Wir tauschen die letzten beiden Zeilen. Die Nullzeile gehört ans Ende. Jetzt zeigt sich die Treppe."]
  ]},
  {paint:stairs,paper:"linen",lines:[
    [26,"Gehe jede Zeile von links durch. Die erste Zahl ungleich null heißt führender Eintrag oder Pivot."],
    [32,"Der zweite Pivot liegt weiter rechts. Unter jedem Pivot stehen nur Nullen. Die letzte Zeile hat gar keinen Pivot."],
    [40,"Warum sind diese beiden Zeilen unabhängig? Multipliziere ihre linken Seiten mit a und b. Die Summe soll in jeder Spalte null ergeben."],
    [46,"In der x-Spalte kann nur die erste Zeile etwas beitragen. Ihre Eins erzwingt a gleich null."],
    [50,"Mit a gleich null kann auch in der y-Spalte nur noch eine Zeile beitragen. Folglich ist b gleich null."],
    [57,"Keine der beiden Zeilen lässt sich also aus der anderen gewinnen."]
  ]},
  {paint:span,paper:"meadow",lines:[
    [63,"Wir schauen auf die Koeffizienten links vom Strich. Jede neue Zeile ist eine Kombination der alten."],
    [70,"Der Rückweg geht genauso. Deshalb können wir vor und nach den Umformungen genau dieselben Zeilen durch Linearkombination erzeugen."],
    [76,"Die beiden Stufenzeilen sind unabhängig. Sie erzeugen zusammen alles, was die ursprünglichen drei Zeilen erzeugten."],
    [84,"Die Anzahl solcher unabhängigen Stufenzeilen heißt Rang der Koeffizientenmatrix. Hier ist er zwei."]
  ]},
  {paint:choice,paper:"tide",lines:[
    [92,"Ein Widerspruch fehlt. Über x und y entscheiden die beiden Pivotspalten. In der z-Spalte steht kein Pivot."],
    [99,"Zuerst dürfen wir z frei wählen. Die zweite und dann die erste Zeile bestimmen y und x."],
    [106,"Für die freie Wahl schreiben wir t. Jede reelle Zahl ist erlaubt. Auch negative Zahlen oder Brüche."]
  ]},
  {paint:formula,paper:"linen",lines:[
    [113,"Beginne mit der freien Koordinate z gleich t."],
    [119,"Aus y plus z gleich drei wird y gleich drei minus t."],
    [126,"Ersetze in der ersten Gleichung y durch drei minus t und z durch t. Achte auf das Minus vor z."],
    [132,"Löse nach x auf. Die drei Beiträge mit t fassen wir zu drei t zusammen."],
    [138,"Es bleibt genau ein Parameter. Jede Lösung entsteht so, denn für ein festes z blieben uns keine weiteren Entscheidungen."]
  ]},
  {paint:family,paper:"tide",lines:[
    [145,"Die ersten beiden ursprünglichen Gleichungen beschreiben dieselbe Ebene. Darum sehen wir nur zwei verschiedene Flächen. Starte bei t gleich null."],
    [152,"Geht t um eins hinauf, steigt x um drei. Gleichzeitig sinkt y um eins und z steigt um eins.","Richtung (3 | −1 | 1)"],
    [160,"Die Lösungen laufen auf einer Geraden. Jede Stelle passt zu allen drei Gleichungen."],
    [168,"Auch Zwischenwerte treffen die Gerade. Sie geht in beide Richtungen über den Bildrand hinaus."]
  ]},
  {paint:changed,paper:"meadow",lines:[
    [176,"Ändere nur die acht rechts in der ursprünglichen zweiten Zeile zu neun. Nach denselben Schritten bleibt unten null gleich eins."],
    [185,"Links ist der Rang weiterhin zwei. Die erweiterte Matrix hat jetzt einen dritten Pivot. Der Widerspruch verbietet jede Lösung."]
  ]},
  {paint:close,paper:"linen",lines:[
    [194,"Prüfe also zuerst die rechte Seite. Nur ohne Widerspruch dürfen wir freie Parameter zählen."],
    [201,"Jeder gefüllte Kreis steht für einen Pivot links. Bei drei Unbekannten ist die Zahl freier Parameter gleich drei minus dem Rang."],
    [209,"Die Stufen zählen Bedingungen. Die übrigen Spalten zeigen die Freiheit."]
  ]}
],{cover:155});
