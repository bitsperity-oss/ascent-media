import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { projectOnto } from "../../shared/math/models/vector-products.js";
import { vectorProjection } from "../../shared/math/view/vector-projection.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,parens,sub,frac } from "../../shared/math/view/notation.js";
import { group,line,label,arrow } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const frame=spaceFrame({pitch:0,yaw:0,unit:66,target:[0,0,0],center:[358,250]});
const coords=a=>[3*Math.cos(a*Math.PI/180),0,3*Math.sin(a*Math.PI/180)];
const measure=track([0,47],[10,47],[17,60],[28,60],[34,90],[40,90],[48,120]);
function foot({ctx,p,m}){
  const alpha=m.at(measure),drop=m.range(4,11);
  const k=vectorProjection(ctx,p,frame,coords(alpha),[4,0,0],{drop,show:m.range(10,14),angle:m.range(15,18),
    angleText:"",r:1.04});
  label(ctx,"|u| = 3",111,46,{size:31,color:p.mark});
  label(ctx,"|v| = 4",643,46,{size:31,color:p.other});
  group(ctx,{opacity:m.range(15,18)},()=>notation(ctx,p,["α =",decimal(alpha,1)+"°"],217,344,{size:37,ink:p.other}));
  group(ctx,{opacity:m.range(11,14)},()=>notation(ctx,p,[Math.abs(alpha%30)<1e-8?"s =":"s ≈",decimal(k.signedLength,3)],517,344,{size:37}));
}
const rows=(items,size=39)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
const sq=t=>pow(t,2),u2=sq("|u|"),v2=sq("|v|"),d2=sq("|u − v|");
function twoTriangles({ctx,p,m}){
  const alpha=m.at(track([0,52],[18,125,"cut"]));
  const u=coords(alpha),v=[4,0,0];
  const c=spaceFrame({pitch:0,yaw:0,unit:70,target:[0,0,0],center:[327,255]});
  const result=vectorProjection(ctx,p,c,u,v,{axis:[-3.5,4.7],names:[]});
  const [x,y]=c.project(u),[X,Y]=c.project(v),[l,b]=c.project(result.foot);
  label(ctx,"h",l+(l>327?22:-22),(y+b)/2,{size:27,color:p.ink});
  label(ctx,"s",(.5*l+163.5),283,{size:27,color:p.ink});
  label(ctx,"|u|",(x+327)/2+(x>327?-30:30),(y+b)/2-18,{size:27,color:p.mark});
  group(ctx,{opacity:m.range(4,7)},()=>{
    arrow(ctx,[X,Y],[x,y],p.other,4.6,14);
    label(ctx,"|u − v|",(X+x)/2+33,(Y+y)/2-30,{color:p.other,size:26});
  });
  group(ctx,{opacity:m.range(9,12)},()=>{
    line(ctx,[[l,299],[l,321],[X,321],[X,299]],p.ink,2.4);
    notation(ctx,p,"|v| − s",(l+X)/2,358,{size:30});
  });
}
const terms=["u","v"].map(letter=>[1,2,3].map(i=>sub(letter,i)));
const [U,V]=terms;
const products=[U[0],V[0],"+",U[1],V[1],"+",U[2],V[2]];
function columns({ctx,p,m}){
  const k=m.range(5,9),l=m.range(13,16);
  arrayMath(ctx,p,[col(U,{ink:p.mark}),"·",col(V,{ink:p.other})],380,99,{size:44,height:164});
  group(ctx,{opacity:k},()=>notation(ctx,p,["u · v =",...products],380,244,{size:40}));
  group(ctx,{opacity:l},()=>notation(ctx,p,["u · v = s |v| = |u| |v| cos α"],380,340,{size:36,ink:p.other}));
}
const first=[2,2,-1],second=[0,4,3],q=projectOnto(first,second);
function example({ctx,p,m}){
  const c=spaceFrame({pitch:.25,yaw:1.57+m.range(0,8)*.62,unit:61,target:[1,2,1],center:[234,176]});
  vectorProjection(ctx,p,c,first,second,{drop:m.range(2,6),show:m.range(5,8),axis:[-.7,5.6],
    uOffset:[6,27],vOffset:[24,0]});
  arrayMath(ctx,p,["u =",col([2,2,"−1"],{ink:p.mark})],602,102,{size:37,height:155});
  arrayMath(ctx,p,["v =",col(second,{ink:p.other})],602,265,{size:37,height:155});
  group(ctx,{opacity:m.range(8,10)},()=>notation(ctx,p,"2 · 0 + 2 · 4 − 1 · 3 = "+q.dot,324,363,{size:32}));
}
function projection({ctx,p,m}){
  const column=q.projected.map(x=>!x.n?0:frac(String(x.n),String(x.d)));
  arrayMath(ctx,p,["P =",frac(1,5),col(second),"=",col(column,{ink:p.mark})],380,126,{size:42,height:205});
  group(ctx,{opacity:m.range(5,8)},()=>notation(ctx,p,["(u − P) · v = 5 −",frac(1,5),"· 25 = 0"],380,309,{size:37,ink:p.other}));
}
sequence([
  {paint:foot,paper:"meadow",lines:[
    [0,"Lege beide Pfeile an denselben Anfang. Die blaue Richtung v sei von null verschieden. Ihre ganze Gerade ist unsere Messachse."],
    [8,"Fälle von der Spitze des roten Pfeils u das Lot auf diese Achse. Der Lotfuß zeigt, wie weit u in der Richtung von v vorankommt."],
    [16,"Diese gerichtete Länge nennen wir s. Für einen spitzen Winkel ist sie positiv. Der Kosinus im rechtwinkligen Dreieck ist s geteilt durch die Länge von u."],
    [24,"Hier hat u die Länge drei. Bei sechzig Grad bleibt in der gewählten Richtung genau die Hälfte, also eineinhalb."],
    [32,"Bei neunzig Grad trifft das Lot den Anfang. Der Pfeil ist noch gleich lang. Sein Anteil in dieser Richtung ist null."],
    [40,"Drehe über den rechten Winkel hinaus. Der Lotfuß rutscht auf die rückwärtige Hälfte der Messachse."],
    [48,"Bei hundertzwanzig Grad liegt er eineinhalb Einheiten hinter dem Anfang. Der Kosinus ist minus ein Halb. Die gerichtete Länge beträgt minus eineinhalb."]
  ]},
  {paint:rows([[0,"s = |u| cos α"],[7,"u · v = s |v|"],[14,"u · v = |u| |v| cos α"]]),paper:"linen",lines:[
    [56,"Die gerichtete Länge ist also Länge von u mal Kosinus des Winkels. Für den Winkel brauchen wir zwei von null verschiedene Pfeile."],
    [63,"Multipliziere diese Länge mit der Länge von v. Die entstehende Zahl heißt Skalarprodukt. Ein Skalar ist hier eine einzelne reelle Zahl."],
    [70,"Der Ausdruck ist symmetrisch. Wenn wir u und v vertauschen, können sich die Projektionslängen ändern. Das Produkt bleibt gleich."]
  ]},
  {paint:twoTriangles,paper:"tide",lines:[
    [78,"Wie kommen wir von dieser Zeichnung zu einer Rechnung mit Koordinaten? Nenne die Höhe über der Messachse h."],
    [85,"Verbinde die beiden Spitzen. Von der Spitze von v zur Spitze von u zeigt der Differenzvektor u minus v."],
    [92,"Im zweiten Dreieck ist die waagerechte Strecke hier die Länge von v minus s."],
    [99,"Bei negativem s verlängert sie sich. Läuft der Lotfuß über die Spitze von v hinaus, nehmen wir den Betrag der Differenz. Beim Quadrieren ist das Vorzeichen gleichgültig."]
  ]},
  {paint:rows([[0,[u2,"=",sq("s"),"+",sq("h")],"erstes Dreieck"],
    [7,[d2,"=",sq(parens("|v| − s")),"+",sq("h")],"zweites Dreieck"],
    [14,[d2,"=",v2,"− 2s |v| +",sq("s"),"+",sq("h")]],
    [22,[d2,"=",v2,"+",u2,"− 2s |v|"]]],36),paper:"linen",lines:[
    [108,"Pythagoras im ersten Dreieck. Die Quadrate der gerichteten Länge und der Höhe ergeben das Quadrat der Länge von u."],
    [115,"Pythagoras im zweiten Dreieck. Das Quadrat der Spitzenentfernung ist das Quadrat der waagerechten Differenz plus das Höhenquadrat."],
    [122,"Öffne die Klammer. Der mittlere Term ist minus zweimal s mal die Länge von v."],
    [130,"Ersetze das letzte Quadratepaar durch das Längenquadrat von u. Diese Beziehung gilt in der Ebene, die beide Pfeile aufspannen. Auch bei parallelen Pfeilen stimmt sie mit h gleich null."]
  ]},
  {paint:rows([[0,[d2,"=",sq(parens([U[0],"−",V[0]])),"+",sq(parens([U[1],"−",V[1]])),"+",sq(parens([U[2],"−",V[2]]))]],
    [8,[sq(parens([U[0],"−",V[0]])),"=",sq(U[0]),"+",sq(V[0]),"− 2",U[0],V[0]]],
    [16,[d2,"=",u2,"+",v2,"− 2",parens(products)]]],34),paper:"meadow",lines:[
    [138,"Berechne dieselbe Spitzenentfernung noch einmal in rechtwinkligen räumlichen Koordinaten. Quadriere jede der drei Koordinatendifferenzen und addiere."],
    [146,"In der ersten Koordinate entstehen zwei Quadrate und ein gemischter Term. Dasselbe passiert in den anderen beiden Koordinaten."],
    [154,"Sammle alle Quadrate von u, dann alle von v. Übrig bleiben die drei gemischten Produkte, jedes mit dem Faktor minus zwei."]
  ]},
  {paint:columns,paper:"linen",lines:[
    [162,"Beide Rechnungen beschreiben dasselbe Längenquadrat. Ziehe auf beiden Seiten die Längenquadrate von u und v ab. Teile durch minus zwei."],
    [170,"So erhalten wir die Koordinatenregel. Multipliziere jeweils die beiden Zahlen aus derselben Zeile. Addiere die drei Ergebnisse."],
    [178,"Das ist genau s mal die Länge von v. Die Rechnung mit Zahlen und die Deutung am Schatten beschreiben dieselbe Größe."],
    [186,"Die Koordinatenregel gilt auch für den Nullvektor. Sein Skalarprodukt mit jedem Vektor ist null. Einen Winkel legt der Nullvektor dabei nicht fest."]
  ]},
  {paint:example,paper:"tide",lines:[
    [195,"Nimm u mit den Koordinaten zwei, zwei, minus eins. Die Messachse hat die Richtung null, vier, drei."],
    [203,"Die paarweisen Produkte sind null, acht und minus drei. Ihre Summe ist fünf. Das ist zunächst das Skalarprodukt."]
  ]},
  {paint:rows([[0,["|v| = 5","   ","u · v = 5"]],[7,["s =",frac("u · v","|v|"),"=",frac(5,5),"= 1"]],
    [15,["P = s ·",frac("v","|v|"),"=",frac("u · v",v2),"v"]]],39),paper:"linen",lines:[
    [211,"Die Länge von v beträgt ebenfalls fünf, denn vier Quadrat plus drei Quadrat ist fünfundzwanzig."],
    [218,"Für die gerichtete Länge teilen wir das Skalarprodukt durch die Länge von v. Der Lotfuß liegt eine Einheit vor dem Ursprung."],
    [226,"Wir wollen den Projektionsvektor P selbst. Multipliziere s mit dem Einheitsvektor in Richtung v. Jetzt wird ein zweites Mal durch die Länge von v geteilt."]
  ]},
  {paint:projection,paper:"meadow",lines:[
    [234,"Es bleibt ein Fünftel des ganzen Pfeils v. Seine Koordinaten sind null, vier Fünftel und drei Fünftel."],
    [242,"Die Probe. Der Rest u minus P muss senkrecht zu v stehen. Sein Skalarprodukt mit v ist fünf minus ein Fünftel von fünfundzwanzig, also null."]
  ]},
  {paint:rows([[0,["cos α =",frac("u · v","|u| |v|")]],
    [7,["u · v = 0    ⇔    α = 90°"]]],39),paper:"linen",lines:[
    [251,"Sind beide Pfeile von null verschieden, können wir auch den Winkel bestimmen. Teile das Skalarprodukt durch das Produkt der Längen und verwende den Arkuskosinus."],
    [259,"Bei zwei solchen Pfeilen bedeutet ein Skalarprodukt von null genau einen rechten Winkel. Dann verschwindet der gerichtete Schatten auf der anderen Achse."]
  ]}
],{cover:49});
