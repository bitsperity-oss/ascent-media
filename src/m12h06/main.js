import { sequence } from "../../shared/math/stage/sequence.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { gauss } from "../../shared/math/models/gauss.js";
import { rockWall } from "../../shared/math/scenes/rock-wall.js";
import { group,label,line } from "../../shared/math/view/draw.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation } from "../../shared/math/view/notation.js";
import { rowBoard,rowText } from "../../shared/math/view/gauss.js";

const E=spacePlane([1,1,0,4]),box=[[0,4],[0,4],[0,5]],world=[[-1,5],[-1,5],[0,5.5]];
const wall=rockWall(E,box,world);
const cases=[[0,1,0],[2,2,-1],[2,1,-1]].map(([x,y,a])=>({
  g:spaceLine([x,y,1],[1,a,1]),
  system:gauss([[1,0,-a,y],[0,1,-1,1],[1,0,1,4-x]])
}));
const formulas=["g(t) = (t | 1 | 1 + t)","h(t) = (2 + t | 2 − t | 1 + t)","k(t) = (2 + t | 1 − t | 1 + t)"];
const reduced=["1 + t = 4","4 + 0t = 4","3 + 0t = 4"];
const verdict=["t = 3","alle t ∈ ℝ","kein t"];
function mountains({ctx,p,m}){
  wall(ctx,p,cases[0].g,{yaw:2.99-.93*m.range(3,23),pitch:.33-.15*m.range(0,23),
    opacity:m.range(1,4),point:m.t>=10,progress:m.range(3,10),texture:1-m.range(16,24)});
}
const inspect=i=>({ctx,p,m})=>{
  const g=cases[i].g;
  const k=m.range(4,16);
  wall(ctx,p,g,{yaw:2.78-(2.78-Math.PI/4)*k,pitch:.23*(1-k),texture:0,
    unit:47,center:[195,194],point:m.t>=12,grid:true});
  notation(ctx,p,"E   x + y = 4",551,67,{size:31,ink:p.other});
  notation(ctx,p,formulas[i],552,147,{size:27,width:374});
  group(ctx,{opacity:m.range(7,11)},()=>notation(ctx,p,reduced[i],549,235,{size:36}));
  group(ctx,{opacity:m.range(14,17)},()=>notation(ctx,p,verdict[i],550,319,{size:38,ink:p.mark}));
};
const eliminate=i=>({ctx,p,m})=>{
  const {system}=cases[i],step=system.steps[0];
  const k=m.range(3,7);
  rowBoard(ctx,p,system.start,{step,progress:k,view:[55,18,650,257],
    names:["s","r","t"],focus:[2],col:2});
  const first=i===0?"t = 3":i===1?"0 = 0":"0 = 1";
  notation(ctx,p,rowText(step.action),227,334,{size:31,width:340,ink:p.other});
  group(ctx,{opacity:m.range(6,8)},()=>notation(ctx,p,first,565,334,{size:39,ink:p.mark}));
};
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:34});
function gaussStart({ctx,p,m}){
  arrayMath(ctx,p,["E   X =",col([4,0,0]),"+ s",col([-1,1,0]),"+ r",col([0,0,1])],380,101,{height:155});
  group(ctx,{opacity:m.range(5,9)},()=>arrayMath(ctx,p,[col(["4 − s","s","r"]),"=",col(["t","1","1 + t"])],380,290,{height:165}));
}
function parallel({ctx,p,m}){
  const k=m.range(0,9),h=m.range(14,23);
  wall(ctx,p,cases[1].g,{yaw:2.61-k*(2.61-Math.PI/4),pitch:.22*(1-k),texture:0,unit:40,center:[181,170]});
  wall(ctx,p,cases[2].g,{yaw:2.61-k*(2.61-Math.PI/4),pitch:.22*(1-k),texture:0,unit:40,center:[571,170]});
  line(ctx,[[380,29],[380,362]],p.grid,2);
  for(const [i,t] of ["h","k"].entries()){
    label(ctx,t+"   "+(i?"3 + 0t":"4 + 0t"),181+390*i,324,{color:p.ink,size:30});
    group(ctx,{opacity:h},()=>label(ctx,i?"echte Parallele":"enthalten",181+390*i,370,{color:p.mark,size:24}));
  }
}
sequence([
  {paint:mountains,paper:"night",lines:[
    [0,"Eine Vermessungslinie am Fels. Von unserem Standort aus scheint sie mitten durch die Wand zu laufen."],
    [8,"Das gestrichelte Stück ist vom Schiefer verdeckt. Erst beim Wechsel des Blickwinkels erkennst du, wo sich Linie und Fels tatsächlich treffen."],
    [16,"Wir ersetzen die Wand durch eine unbegrenzte Ebene und verlängern die Visierlinie in beide Richtungen. Der sichtbare Fels ist nur ein Ausschnitt dieses Modells."]
  ]},
  {paint:inspect(0),paper:"night",lines:[
    [25,"Die Wand steht senkrecht. Für alle ihre Punkte gilt x plus y gleich vier. Die Höhe z ist frei. Die Gerade g hat den Laufparameter t."],
    [33,"Wir blicken jetzt entlang der Wand. Die ganze Ebene erscheint als schmale Linie. Setze x gleich t und y gleich eins in ihre Gleichung ein."],
    [41,"Nur für t gleich drei wird die Summe vier. Die Gerade durchstößt die Ebene an einer einzigen Stelle."]
  ]},
  {paint:rows([[0,"g(t) = (t | 1 | 1 + t)"],[6,"g(3) = (3 | 1 | 4)"],[14,"3 + 1 = 4","Punktprobe"]]),paper:"meadow",lines:[
    [50,"Drei ist der Parameter. Der räumliche Punkt fehlt noch. Setze denselben Wert in alle drei Koordinaten ein."],
    [58,"Du erhältst drei, eins und vier. Auch die Höhe brauchen wir jetzt, obwohl sie in der Gleichung der Wand gar nicht vorkam."],
    [66,"Die Probe stimmt. Die Gerade steigt in z-Richtung und verändert zugleich x. Dadurch wechselt sie die Seite der Wand."]
  ]},
  {paint:inspect(1),paper:"dusk",lines:[
    [75,"Zweiter Versuch. Die neue Gerade h beginnt bei zwei, zwei, eins. Mit jedem Schritt wächst x um eins, während y um eins sinkt."],
    [83,"Die beiden Änderungen heben sich auf. Die Höhe darf sich ändern. Der Ausdruck x plus y bleibt bei vier."],
    [91,"Jedes t erfüllt die Gleichung. Die ganze Gerade liegt in der Ebene, selbst dort, wo sie über das sichtbare Felsstück hinausführt."]
  ]},
  {paint:inspect(2),paper:"night",lines:[
    [100,"Dieselbe Richtung noch einmal. Verschiebe nur den Startpunkt. Seine y-Koordinate sinkt von zwei auf eins."],
    [108,"Wieder heben sich die Änderungen auf. Diesmal bleibt die Summe für immer auf drei."],
    [116,"Die Gleichung drei gleich vier ist ein Widerspruch. Die Gerade ist echt parallel zur Ebene. Sie hat keinen gemeinsamen Punkt mit ihr."]
  ]},
  {paint:rows([[0,"g(t) = P + t u","Gerade"],[7,"n · X = d","Ebene"],[15,"t (n · u) = d − n · P"]]),paper:"linen",lines:[
    [125,"Das Muster gilt allgemein. Die Gerade benötigt einen Stützpunkt P und eine Richtung u ungleich null."],
    [133,"Die Ebene hat eine Normale n ungleich null. Ihr Skalarprodukt mit jedem Ortsvektor der Ebene ist d."],
    [141,"Einsetzen trennt Richtung und Start. Ist das Skalarprodukt n mal u ungleich null, können wir teilen. Sonst entscheidet allein die rechte Seite zwischen allen und keinem t."]
  ]},
  {paint:gaussStart,paper:"tide",lines:[
    [151,"Was passiert, wenn beide Objekte nur in Parameterform vorliegen? Starte für die Wand bei vier, null, null. Gehe in Richtung minus eins, eins, null oder senkrecht nach oben."],
    [160,"s bestimmt den Weg entlang der Wand, r bestimmt die Höhe. Für einen Treffpunkt müssen die drei Koordinaten des Wandpunkts genau die von g treffen."],
    [168,"Ordne die Zeilen nach y, z und x. Aus y folgt s gleich eins. Aus z folgt r minus t gleich eins. Die letzte Gleichung lautet s plus t gleich vier."]
  ]},
  {paint:eliminate(0),paper:"linen",lines:[
    [177,"Die Spalten stehen für s, r und t. Ziehe die erste Zeile von der dritten ab. Dadurch verschwindet s auch aus der letzten Zeile."],
    [185,"Es bleibt t gleich drei. Setze rückwärts ein. r ist vier, s ist eins. Mit drei festen Werten erhalten wir genau den Punkt von vorhin."]
  ]},
  {paint:eliminate(1),paper:"meadow",lines:[
    [194,"Jetzt h. Die y-Gleichung ist s gleich zwei minus t. Bringe t nach links. Dadurch stimmen die erste und die dritte Zeile überein."],
    [202,"Die Differenz ergibt null gleich null. t bleibt frei. Für jedes t passen s gleich zwei minus t und r gleich eins plus t."]
  ]},
  {paint:eliminate(2),paper:"clay",lines:[
    [211,"Bei der verschobenen Geraden k ändert sich nur die erste rechte Seite von zwei auf eins. Achte beim Abziehen auf die letzte Spalte."],
    [219,"Diesmal bleibt null gleich eins. Auch ein frei gewähltes t kann daraus keine wahre Aussage machen. Das System ist unlösbar."]
  ]},
  {paint:parallel,paper:"night",lines:[
    [228,"Vergleiche die beiden parallelen Richtungen noch einmal. Von vorn kann die Zeichnung täuschen. In der Kantenansicht fällt der Unterschied auf."],
    [236,"Prüfe zuerst die Richtung, dann den Startpunkt. Eine Nullzeile allein genügt im Allgemeinen noch nicht. Auch die übrigen Bedingungen müssen zusammenpassen."],
    [247,"Bei einer Geraden und einer Ebene gibt es damit genau drei Möglichkeiten. Einen gemeinsamen Punkt, die gesamte Gerade oder eine leere Schnittmenge."]
  ]}
],{cover:12});
