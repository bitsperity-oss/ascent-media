import { sequence } from "../../shared/math/stage/sequence.js";
import { plane } from "../../shared/math/models/plane.js";
import { arch,throughHeight } from "../../shared/math/models/arch.js";
import { interpolatePolynomial } from "../../shared/math/models/interpolation.js";
import { rowStep } from "../../shared/math/models/gauss.js";
import { stoneArch } from "../../shared/math/scenes/stone-arch.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { line,group,dot,box,label } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { pow,frac } from "../../shared/math/view/notation.js";
import { chart,crosshair,riseRun } from "../../shared/math/view/chart.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { rowBoard,rowText } from "../../shared/math/view/gauss.js";

const bridge=stoneArch(),shore=plane([-2,10],[-1,5],[80,36,600,300],true);
const design=throughHeight(0,8,2,3);
const board=plane([0,8],[0,6],[140,52,480,282]);
const conditions=[{x:0,y:0},{x:8,y:0},{x:4,y:0,order:1}];
const initial=interpolatePolynomial(2,conditions),answer=interpolatePolynomial(2,[...conditions,{x:2,y:3}]);
const first=rowStep(initial.start,{type:"add",to:1,from:0,factor:-1});
const second=rowStep(first.rows,{type:"add",to:1,from:2,factor:-8});

function valley({ctx,p,m},end=false){
  const a=end?design:arch(0,8,4-1.6*m.range(3,10)+1.6*m.range(12,17));
  bridge(ctx,shore,a,{time:m.t});
  parabola(ctx,p,shore,a.f,{left:0,right:8,width:4,ink:"#fff09f"});
  for(const [x,name] of [[0,"A"],[8,"B"]]){
    dot(ctx,...shore.point(x,0),8,"#ffebac","#1d302d",3);
    label(ctx,name,shore.x(x),320,{size:31,color:"#fff2c6",halo:"#233e36"});
  }
  if(end){
    line(ctx,[shore.point(2,0),shore.point(2,3)],"#fff3df",4,[7,6]);
    for(const x of [2,4])dot(ctx,...shore.point(...a.point(x)),9,"#fce29b","#173932",3);
  }
  box(ctx,226,319,308,57,"#133634ec",19);
  label(ctx,end?"S (4 | 4)":"8 m Spannweite",380,348,{size:31,color:"#fff1c8"});
}
function graph({ctx,p,m},mode){
  const g=board,many=mode===0;
  chart(ctx,p,g,{yTitle:"Höhe in m",xTitle:"Abstand von A in m"});
  for(const h of [2,3,5])group(ctx,{opacity:many?.65:mode===1?.37*(1-m.range(11,14)):0},()=>{
    parabola(ctx,p,g,arch(0,8,h).f,{left:0,right:8,ink:p.other,dash:[7,7],width:3});
    if(many&&m.t>=7)slopeLine(ctx,p,g,[4,h],0,{progress:.35*m.range(7,11),width:3,ink:p.other});
  });
  const a=mode===2?answer.polynomial:design.f;
  parabola(ctx,p,g,a,{left:0,right:8,width:5});
  for(const x of [0,8])dot(ctx,...g.point(x,0),8,p.glow,p.ink,3);
  if(many){
    line(ctx,[g.point(4,0),g.point(4,6)],p.ink,2,[7,7]);
    slopeLine(ctx,p,g,[4,4],0,{progress:.53*m.range(3,6),ink:p.ink});
    dot(ctx,...g.point(4,4),8,p.glow,p.ink,3);
  }else if(mode===1){
    const y=3*m.range(1,6);
    crosshair(ctx,p,g,2,y);
    if(m.t>6)label(ctx,"P (2 | 3)",g.x(2)-14,g.y(3)-30,{size:26,color:p.ink});
  }else{
    slopeLine(ctx,p,g,[2,3],design.slope(2),{progress:m.range(1,5),ink:p.other});
    group(ctx,{opacity:m.range(6,9)},()=>riseRun(ctx,p,g,[2,3],[3,4],{ink:p.ink}));
    dot(ctx,...g.point(2,3),8,p.glow,p.ink,3);
  }
}
function dependence({ctx,p,m,index,beat}){
  const step=[null,first,second,null][index];
  rowBoard(ctx,p,index===3?second.rows:initial.start,{view:[42,70,676,270],names:["a","b","c"],
    step,progress:beat.range(1,4),focus:index===3?[1]:[]});
  label(ctx,step?rowText(step.action):index===3?"0 = 0":"Zwei Füße und die waagerechte Tangente",380,37,
    {size:32,max:682,color:p.ink,face:"Fraunces"});
  if(index===3)label(ctx,"Rang 2     ·     eine freie Zahl",380,370,{size:26,color:p.mark});
}
const rows=(items,size=41)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
sequence([
  {paint:f=>valley(f),paper:"dusk",lines:[
    [0,"Am Wasser bleiben zwei helle Punkte fest. Die Innenkante des Bogens kann dazwischen flacher werden."],
    [8,"Die Füße allein verraten die Höhe der Öffnung noch nicht. Wir suchen eine Messung, die genau einen Entwurf übrig lässt."],
    [17,"Wir nehmen eine Parabel an. Maße in Metern, der linke Fuß ist der Ursprung. Der rechte liegt bei acht.","A (0 | 0)    B (8 | 0)"]
  ]},
  {paint:rows([[0,["f(x) = a",pow("x",2)," + bx + c"],"a ≠ 0"],
    [8,"f(0) = c = 0","Punkt A"],[16,"f(8) = 64a + 8b + c = 0","Punkt B"],
    [25,"64a + 8b = 0","c entfällt"],[33,"8a + b = 0","durch 8"]]),paper:"linen",lines:[
    [25,"Bei einer Parabel sind drei Zahlen unbekannt. Für jeden Punkt setzen wir x ein und verlangen die gemessene Höhe."],
    [33,"Am linken Fuß verschwinden die beiden Terme mit x. Die Höhe null bestimmt sofort c."],
    [41,"Am rechten Fuß ist das Quadrat von acht gleich 64. Auch hier muss die Summe null ergeben."],
    [50,"Wir verwenden die erste Messung ein zweites Mal. Damit fällt c aus der zweiten Gleichung."],
    [58,"Teile die ganze Zeile durch acht. Zu jedem negativen a passt jetzt genau ein b. Das sind noch unendlich viele Bögen.","b = −8a"]
  ]},
  {paint:f=>graph(f,0),paper:"meadow",lines:[
    [67,"Eine weitere Beobachtung liegt nahe. Die Krone befindet sich vier Meter vom linken Fuß entfernt."],
    [74,"Die Tangente ist dort waagerecht. Aber sie ist es bei jedem der gezeichneten Bögen. Was bedeutet das für die dritte Gleichung?"]
  ]},
  {paint:rows([[0,"f′(x) = 2ax + b","Ableitung"],
    [7,"f′(4) = 8a + b","x = 4"],[15,"8a + b = 0","waagerecht"],[22,"64a + 8b = 8 · (8a + b)","aus A und B"]]),paper:"tide",lines:[
    [83,"Eine Tangentensteigung übersetzen wir mit der Ableitung. Die Konstante c fällt weg."],
    [90,"An der Stelle vier setzt du in die Ableitung ein. Zweimal vier ergibt acht."],
    [98,"Eine waagerechte Tangente hat Steigung null. Da steht genau die Gleichung, die aus den Fußpunkten folgte."],
    [105,"Wir haben dieselbe Information auf zwei Wegen gewonnen. In der Matrix lässt sich diese Abhängigkeit zeigen."]
  ]},
  {paint:dependence,paper:"linen",lines:[
    [113,"Lies jede Zeile als eine Bedingung an a, b und c. Oben stehen A und B, darunter steht die Bedingung an die Steigung."],
    [121,"Ziehe die linke Fußbedingung von der rechten ab. Die beiden Einsen in der c-Spalte heben sich auf."],
    [129,"Ziehe jetzt das Achtfache der dritten Zeile von der zweiten ab. Auch rechts entsteht eine Null."],
    [137,"Null gleich null ist immer wahr. Zwei unabhängige Zeilen bleiben. Ein Widerspruch sähe anders aus, etwa null gleich eins."]
  ]},
  {paint:f=>graph(f,1),paper:"meadow",lines:[
    [146,"Wir messen zwei Meter rechts vom Ursprung senkrecht nach oben. Dort reicht der Bogen drei Meter hoch."],
    [153,"Dieser Punkt trennt die gezeichneten Entwürfe. Dass er unter allen möglichen Parabeln genau eine auswählt, zeigen wir rechnerisch."]
  ]},
  {paint:rows([[0,"4a + 2b + c = 3","P (2 | 3)"],
    [8,"4a + 2 · (−8a) = 3","c = 0, b = −8a"],
    [16,"−12a = 3","zusammenfassen"],[22,["a = −",frac(1,4)],"durch −12"],
    [30,"b = 2     c = 0","einsetzen"]]),paper:"linen",lines:[
    [162,"Der Punkt P liefert eine neue Zeile. Die Zwei erscheint als Quadrat vor a und als einfacher Faktor vor b."],
    [170,"Nutze die beiden unabhängigen alten Gleichungen. Ersetze b durch minus acht a und c durch null."],
    [178,"Vier a minus sechzehn a ergibt minus zwölf a. Der Faktor ist ungleich null. Damit ist a festgelegt."],
    [184,"Die Division ergibt minus ein Viertel. Das Vorzeichen stimmt mit der Öffnung nach unten überein."],
    [192,"Minus acht mal minus ein Viertel ergibt zwei. Die drei Koeffizienten sind eindeutig bestimmt."]
  ]},
  {paint:rows([[0,["f(x) = −",frac(1,4),pow("x",2)," + 2x"]],
    [7,["f(x) = −",frac(1,4)," · (",pow("x",2)," − 8x + 16) + 4"]],
    [16,["f(x) = 4 − ",frac(1,4),pow("(x − 4)",2)]],
    [24,"f(x) ≤ 4      S (4 | 4)"]]),paper:"tide",lines:[
    [200,"Setze alles in den Ansatz ein. Bei null und acht ergibt sich null, bei zwei erhalten wir drei.","0 ≤ x ≤ 8"],
    [207,"Ergänze zum Quadrat. Die zusätzliche 16 in der Klammer würde mit minus einem Viertel multipliziert vier kosten. Addiere vier zum Ausgleich."],
    [216,"Jetzt sehen wir das Quadrat der Entfernung von vier. Es ist immer größer oder gleich null."],
    [224,"Wir ziehen von vier eine nichtnegative Zahl ab. Nur bei x gleich vier ist dieser Abzug null. Dort sitzt die höchste Stelle."]
  ]},
  {paint:f=>graph(f,2),paper:"meadow",lines:[
    [233,"Noch eine Kontrolle am Messpunkt. Die Ableitung ist zwei minus ein halbes x. An der Stelle zwei ergibt sich eins.","f′(2) = 1"],
    [241,"Ein Meter nach rechts auf der Tangente entspricht dort einem Meter nach oben. Der Bogen selbst bleibt darunter."],
    [249,"Verlangte jemand hier die Steigung null, gäbe es keine passende Parabel. Ein zusätzlicher Wunsch kann dem bisherigen Entwurf widersprechen."]
  ]},
  {paint:f=>valley(f,true),paper:"dusk",lines:[
    [259,"Zwischen den Ufern liegt jetzt ein bestimmter Bogen. Seine maximale lichte Höhe beträgt vier Meter."],
    [266,"Frage bei jeder Messung, welche Entwürfe sie ausschließt. Eine Bedingung kann etwas Neues liefern, schon feststehen oder alles ausschließen."],
    [274,"Unsere Aussage betrifft die Form der Innenkante. Die Tragfähigkeit ist eine andere Frage."]
  ]}
],{cover:20});
