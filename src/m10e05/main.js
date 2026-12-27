import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { graphMap } from "../../shared/math/models/graph-map.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,label,arrow } from "../../shared/math/view/draw.js";
import { radical } from "../../shared/math/view/radical.js";
import { notation,pow,root,parens } from "../../shared/math/view/notation.js";

const grid=plane([-2,5],[-3,5],[64,48,386,303]);
const move=graphMap({a:-2,h:1,k:3});
const jobs=[
  {name:"Dritte Potenz",symbol:"x³",f:x=>x**3,expr:x=>pow(x,3),paper:"tide"},
  {name:"Quadratwurzel",symbol:"√x",f:Math.sqrt,expr:x=>root(x),paper:"linen",boundary:true},
  {name:"Zweierpotenz",symbol:"2ˣ",f:x=>2**x,expr:x=>pow(2,x),paper:"dusk"}
];
function mark({name,symbol,f,expr,paper,boundary},i){
  const A=[1,f(1)],B=move.point(A);
  const fields=[point("a","Bildpunkt P′",B,{wrong:(_,j)=>j===0?
    "Die neue Eingabe muss nach Abzug von eins wieder die alte Eins ergeben.":"Multipliziere die alte Höhe zuerst mit −2. Addiere erst dann 3."})];
  if(i===0)fields.push(number("arg","Welches Argument erhält f an der neuen Stelle?",1,{wrong:"Rechne mit der neuen x-Koordinate minus eins."}));
  if(boundary)fields.push(point("start","Neuer Start S′",move.point([0,0]),{wrong:"Suche die Stelle, an der der Radikand null ist. Welchen Wert hat g dort?"}),
    choice("domain","Welche x-Werte sind erlaubt?",{a:"x ≤ 1",b:"x ≥ 1",c:"x ≥ 0"},"b",{wrong:"Entscheidend ist der Ausdruck unter der Wurzel. Der äußere Faktor wirkt auf die Höhe."}));
  if(i===2)fields.push(choice("why","Warum ändert sich jetzt die Bildhöhe?",{a:"2¹ = 2, die vorigen Höhen waren eins.",b:"Die innere Verschiebung kehrt sich bei 2ˣ um.",c:"Die Basis 2 hebt das Minus vor der Funktion auf."},"a",{wrong:"Vergleiche f(1) der drei Funktionen. Die Transportregel bleibt gleich."}));
  const targets=[{id:"a",name:"P′",offset:[23,21]}];
  if(boundary)targets.push({id:"start",name:"S′",offset:[-19,-20]});
  return {title:name,question:"Finde zu P auf f(x) = "+symbol+" den neuen Punkt P′ auf g. "+(boundary?"Setze auch das Bild S′ des Startpunkts (0 | 0).":""),
    widget:coordinates({grid,targets,alt:"Der Graph von "+symbol+" mit der Marke P(1 | "+A[1]+"). Ein Teilstrich entspricht einer Einheit.",paper,
      underlay({ctx,p,model}){
        if(boundary)radical(ctx,p,grid,0,{ink:p.other});
        else curve(ctx,grid,f,p.other,{width:4.7});
        dot(ctx,...grid.point(...A),8,p.glow,p.other,3);
        label(ctx,"P",grid.x(1)-22,grid.y(A[1])-18,{color:p.other,size:26});
        if(boundary)dot(ctx,...grid.point(0,0),6,p.other);
        notation(ctx,p,["f(x)","=",expr("x")],614,66,{size:31,width:240,ink:p.other});
        notation(ctx,p,["g(x)","="],614,156,{size:28,ink:p.mark});
        notation(ctx,p,["−2","·",expr(boundary?"x − 1":parens("x − 1")),"+ 3"],614,223,{size:29,width:242,ink:p.mark});
        if(!model.done)return;
        if(boundary)radical(ctx,p,grid,move.h,{a:move.a,k:move.k,ink:p.mark});
        else curve(ctx,grid,x=>move.value(f,x),p.mark,{width:4.8});
        const U=grid.point(...A),V=grid.point(...B);
        arrow(ctx,U,V,p.ink,2.4,15,[4,4]);
        label(ctx,"("+B.join(" | ")+")",614,329,{size:31,color:p.mark});
      }}),
    fields,hint:"Bei x − 1 = 1 steht der alte Funktionswert f(1) zur Verfügung. Rechne danach nur mit dieser Höhe weiter.",
    solution:[
      "x − 1 = 1 ergibt x = 2. Die Eingabe für f ist wieder eins. Es gilt g(2) = −2 · 1³ + 3 = 1. Somit liegt P′ bei (2 | 1).",
      "Auch √1 = 1 führt zu (2 | 1). Für die Grenze muss x − 1 = 0 sein. Hier ist g(1) = 3. Ab S′(1 | 3) verläuft der neue Wurzelast nach rechts unten, denn x − 1 muss mindestens null sein.",
      "Wieder ist x = 2. Die alte Höhe ist jetzt 2¹ = 2. Damit wird g(2) = −2 · 2 + 3 = −1. Das ergibt (2 | −1)."
    ][i]};
}
exercise({lead:"Auf jedem Ausgangsgraphen liegt P bei x = 1. Konstruiere sein Bild für g(x) = −2f(x − 1) + 3. Tippe auf das Raster oder gib die Koordinaten ein.",
  decoration:false,steps:jobs.map(mark),ending:"Jeder Punkt (u | v) folgt derselben Regel. Seine neue Lage ist (u + 1 | −2v + 3). Auch Randpunkte wandern mit."});
