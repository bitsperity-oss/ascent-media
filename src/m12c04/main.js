import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { gardenPlan } from "../../shared/math/scenes/garden-plan.js";
import { dryWall } from "../../shared/math/material/dry-wall.js";
import { fencedBed } from "../../shared/math/models/bed.js";
import { plane } from "../../shared/math/models/plane.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { pow } from "../../shared/math/view/notation.js";
import { group,label,line,box,trace,dot } from "../../shared/math/view/draw.js";

const garden=gardenPlan(24,612,dryWall),bed=garden.design,short=fencedBed(24,{across:4});
function showPlan(path,{letters=false,walk=false,limit=false}={}){
  return ({ctx,m})=>{
    const d=m.at(path),{x,y,right,area}=garden.layout(d);
    garden.draw(ctx,d,{symbolic:letters||!Number.isInteger(d)});
    if(walk){
      const road=[[x,garden.bank],[x,y],[right,y],[right,garden.bank]];
      line(ctx,trace(road,m.range(1,8)),"#ffefd2",6);
    }
    if(limit){
      const h=garden.layout(short.max).y;
      line(ctx,[[0,h],[760,h]],"#fff2d6",4,[14,7]);
      box(ctx,19,h+12,143,51,"#152e2bd9",14);
      label(ctx,"Weg",90,h+37,{size:27,color:"#fff5d5"});
    }
    if(!letters)group(ctx,{opacity:Number.isInteger(d)?1:0},()=>{
      box(ctx,569,318,176,62,"#102d23ec",17);
      label(ctx,decimal(area)+" m²",657,350,{size:32,color:"#ffefb5"});
    });
  };
}
const g=plane([0,12],[0,80],[90,55,575,276]);
function chartPath(path,{restricted=false,tangent=false}={}){
  return ({ctx,p,m})=>{
    const x=m.at(path),s=bed.at(x);
    chart(ctx,p,g,{dx:2,dy:20,xTitle:"Tiefe x in m",yTitle:"Fläche A in m²"});
    if(restricted)parabola(ctx,p,g,bed.area,{left:4,dash:[7,7],ink:p.ink+"6e",width:3});
    parabola(ctx,p,g,bed.area,{right:restricted?4:12,fill:p.glow+"49",width:5});
    if(tangent)slopeLine(ctx,p,g,[x,s.area],s.slope,{ink:p.other,progress:.45});
    for(const a of restricted?[0,4]:[0,6,12])dot(ctx,...g.point(a,bed.area.value(a)),6,p.paper,p.ink,2.4);
    crosshair(ctx,p,g,x,s.area);
    if(Number.isInteger(x))label(ctx,"A("+x+") = "+s.area,655,28,{align:"right",color:p.mark,size:26});
  };
}
function mirror({ctx,p,m}){
  const d=4+2*m.range(15,21),{width}=garden.layout(d);
  const x=254-12*width,y=199-24*d,w=24*width,h=24*d;
  box(ctx,x,199,w,h,p.other+"50",2,p.ink);
  group(ctx,{opacity:m.range(1,6)},()=>{
    box(ctx,x,y,w,h,p.mark+"44",2,p.ink);
    label(ctx,"x",x-20,199-h/2,{size:30,color:p.mark});
  });
  line(ctx,[[x-9,199],[x+w+9,199]],p.ink,3,[10,7]);
  label(ctx,"x",x-20,199+h/2,{size:30,color:p.other});
  label(ctx,"b",254,227+h,{size:30,color:p.ink});
  for(const [i,t] of ["2A = (2x) · b","2x + b = 24","2x = b = 12","2A ≤ 144","A ≤ 72"].entries())
    group(ctx,{opacity:m.range([4,8,21,24,28][i],[6,10,23,26,30][i])},()=>label(ctx,t,599,68+64*i,{size:32,color:i>1?p.mark:p.ink,face:"Fraunces",max:259}));
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:41});
sequence([
  {paint:showPlan(track([0,4],[12,4],[16,8],[21,8],[24,7]),{walk:true}),paper:"meadow",lines:[
    [0,"Am Waldrand gibt es eine gerade Mauer. Sie ist lang genug für eine ganze Gartenseite. Für die drei übrigen Seiten haben wir genau 24 Meter Zaun."],
    [9,"Der erste Entwurf reicht vier Meter tief. Sechzehn Meter bleiben parallel zur Mauer. Das ergibt 64 Quadratmeter."],
    [17,"Acht Meter Tiefe, acht Meter Breite. Wieder 64 Quadratmeter. Ist das Quadrat schon der beste Plan?"]
  ]},
  {paint:showPlan(track([0,7],[9,7],[15,5]),{letters:true,walk:true}),paper:"meadow",lines:[
    [25,"Die beiden Strecken senkrecht zur Mauer sind gleich lang. Sie heißen x. Das Stück dazwischen heißt b."],
    [33,"Wird der Garten um einen Meter flacher, sparen wir diesen Meter zweimal. Die dritte Seite wird um zwei Meter länger.","x + b + x = 24"]
  ]},
  {paint:rows([[0,"2x + b = 24","Nebenbedingung"],[8,"b = 24 − 2x","auflösen"],
    [15,"A = x · b","Zielfunktion"],[22,"A(x) = x · (24 − 2x)","einsetzen"],
    [29,["A(x) = 24x − 2",pow("x",2)],"ausmultiplizieren"]]),paper:"linen",lines:[
    [42,"Der feste Zaunvorrat verknüpft beide Maße. Wir sprechen von einer Nebenbedingung. Alle Längen stehen in Metern."],
    [50,"Löse nach der Breite auf. Die Wahl der Tiefe legt die Breite schon fest."],
    [57,"Unser Ziel ist die größte Fläche. Für das Rechteck ist die Fläche das Produkt der Seitenlängen."],
    [64,"Ersetze b durch den Ausdruck für den restlichen Zaun. Jetzt hängt alles von einer einzigen Zahl ab."],
    [71,"Multipliziere x mit beiden Summanden. Die Fläche in Quadratmetern ist eine quadratische Funktion von x."]
  ]},
  {paint:showPlan(track([0,4],[5,0],[10,0],[16,12])),paper:"meadow",lines:[
    [79,"Welche Werte sind möglich? Eine Tiefe von null lässt nur eine Strecke übrig. Das ist der erste Grenzfall."],
    [87,"Die Breite muss ebenfalls mindestens null bleiben. Also darf zweimal x höchstens 24 sein."],
    [95,"Bei zwölf Metern Tiefe fallen die beiden Seiten zusammen. Auch dieser Grenzfall hat Fläche null. Wir nehmen beide zum Vergleich hinzu.","0 ≤ x ≤ 12"]
  ]},
  {paint:chartPath(track([0,0],[5,4],[10,4],[14,8],[19,8],[23,6])),paper:"meadow",lines:[
    [105,"Im Bild steht jetzt jede Stelle für einen Garten. Die Höhe der Kurve zeigt seine Fläche. Rechts von zwölf wäre die Breite negativ."],
    [113,"Vier und acht Meter Tiefe ergeben dieselbe Höhe. Die Parabel steigt dazwischen über beide Werte hinaus."],
    [122,"So finden wir Kandidaten für ein globales Maximum. Wir prüfen die beiden Ränder und alle möglichen inneren Hochpunkte."]
  ]},
  {paint:rows([[0,["A(x) = 24x − 2",pow("x",2)]],[8,"A′(x) = 24 − 4x"],
    [16,"24 − 4x = 0"],[23,"x = 6      b = 24 − 12 = 12"],[30,"A(6) = 6 · 12 = 72"]]),paper:"tide",lines:[
    [131,"Im Inneren kann ein differenzierbarer Graph an einer höchsten Stelle weder weiter steigen noch schon mit negativer Steigung vorbeilaufen."],
    [139,"Die Tangente muss also waagerecht sein. Beim Ableiten des quadratischen Terms entsteht minus vier x."],
    [147,"Setze die Ableitung gleich null. Diese Gleichung hat genau eine Lösung."],
    [154,"Vier x ist 24. Bei sechs Metern Tiefe verbrauchen die beiden Seiten zwölf Meter Zaun. Die übrigen zwölf bilden die Breite."],
    [161,"Das Produkt ist 72. Beide Randwerte waren null. Weil die Fläche stetig auf dem abgeschlossenen Intervall ist, wird ihr Maximum erreicht."]
  ]},
  {paint:chartPath(track([0,2],[6,6],[12,6],[17,10]),{tangent:true}),paper:"meadow",lines:[
    [170,"Auch der Steigungsverlauf bestätigt den Vergleich. Vor sechs ist die Ableitung positiv, bei sechs ist sie null."],
    [179,"Danach ist sie negativ. Es gibt also genau einen besten Entwurf, auch wenn wir beliebige Bruchteile eines Meters erlauben."]
  ]},
  {paint:mirror,paper:"linen",lines:[
    [189,"Es gibt einen zweiten Blick auf das Ergebnis. Spiegle den Garten an der Mauer. Aus einer Fläche A werden zwei gleich große Flächen."],
    [197,"Das neue Rechteck hat die Seiten zwei x und b. Ihre Summe ist 24. Erinnerst du dich an das größte Produkt bei fester Summe?"],
    [205,"Zwei positive Faktoren mit fester Summe haben das größte Produkt, wenn sie gleich sind. Hier werden beide zwölf."],
    [213,"Der doppelte Garten ist jetzt ein Quadrat. Die Fläche beträgt höchstens 144 Quadratmeter, für den echten Garten also höchstens 72."]
  ]},
  {paint:showPlan(track([0,6],[4,6],[8,4]),{limit:true}),paper:"meadow",lines:[
    [222,"Ein Weg verläuft vier Meter vor der Mauer. Der Garten darf bis an den Weg reichen. Der bisher beste Entwurf ragt darüber hinaus."],
    [230,"Die neue größte Tiefe ist vier. Dort bleiben sechzehn Meter für die Breite. Ist der kleinere Garten wirklich der beste auf diesem Streifen?"]
  ]},
  {paint:chartPath(track([0,1],[6,4]),{restricted:true,tangent:true}),paper:"meadow",lines:[
    [239,"Zwischen null und vier steigt die Fläche durchgehend. Also gewinnt der rechte Rand mit 64 Quadratmetern.","A′(4) = 8 > 0"],
    [247,"Die Tangente steigt noch. Den Ausschlag gibt die erlaubte Fläche vor Ort. Prüfe zu jeder Rechnung auch die Grenzen des Modells."]
  ]}
],{cover:10});
