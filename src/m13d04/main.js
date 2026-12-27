import { sequence } from "../../shared/math/stage/sequence.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { inversion,determinant2,multiplication,identity,matrixProduct } from "../../shared/math/models/rational-matrix.js";
import { lightPassage } from "../../shared/math/models/light-passage.js";
import { meadowPair } from "../../shared/math/scenes/meadow-pair.js";
import { arrayOf,productDetail,entry } from "../../shared/math/view/matrix-product.js";
import { col,matrix,arrayMath } from "../../shared/math/view/array-math.js";
import { pow,frac,notation,sub } from "../../shared/math/view/notation.js";
import { label,dot,arrow,group } from "../../shared/math/view/draw.js";

const meadow=meadowPair(812),rule=exchange(.2,.1),M=rule.M,P=exchange(1,1).M;
const first=rule.step([300,0]),next=rule.step(first.to),still=lightPassage(exchange(0,0).step(first.from));
const trial=[lightPassage(first),lightPassage(next)],square=multiplication(M,M);
const matrix2=pow("M",2),inverse=pow("M","−1"),I=arrayOf(identity(2));
function passage({ctx,p,m}){
  const n=m.t<12?0:1,u=m.range(3+10*n,10+10*n);
  meadow(ctx,p,u?trial[n]:n?trial[0]:still,{progress:u||1,t:m.t,motion:!m.reduced,
    title:!u&&!n?"Start":"Nacht "+(n+1),display:["20 %","10 %"]});
}
function ways({ctx,p,m}){
  const q=(x,y,n,ink)=>{
    dot(ctx,x,y,32,p.paper,ink,3.8);
    label(ctx,n,x,y,{size:31,color:ink,face:"Fraunces"});
  };
  const top=m.range(1,6),bottom=m.range(9,14);
  for(const [x,a] of [[92,"Start"],[380,"Nach einer"],[664,"Nach zwei"]])
    label(ctx,a,x,35,{size:24,color:p.ink});
  for(const [k,[y,txt,ink,u]] of [[122,["0,8","0,8"],p.mark,top],[265,["0,2","0,1"],p.other,bottom]].entries()){
    group(ctx,{opacity:u},()=>{
      arrow(ctx,[126,194],[342,y],ink,4.4,15);arrow(ctx,[417,y],[627,194],ink,4.4,15);
      for(const [x,a] of [[233,txt[0]],[520,txt[1]]])label(ctx,a,x,k?262:125,{color:ink,size:28});
      q(380,y,k?"B":"A",ink);
    });
  }
  q(92,194,"A",p.ink);q(664,194,"A",p.ink);
  group(ctx,{opacity:m.range(16,18)},()=>notation(ctx,p,["0,8 · 0,8 + 0,2 · 0,1 = 0,66"],380,354,{size:36}));
}
function detail({ctx,p,m}){
  const times=[0,12,23,33],k=times.findLastIndex(t=>t<=m.t);
  const a=m.after(times[k]);
  productDetail(ctx,p,square,{i:Math.floor(k/2),j:k%2,count:a.t<3?1:2,show:a.range(5,7)});
}
function power({ctx,p,m}){
  arrayMath(ctx,p,[matrix2,"=",arrayOf(square.result)],380,86,{size:43,height:133});
  group(ctx,{opacity:m.range(5,7)},()=>arrayMath(ctx,p,[matrix2,col([300,0]),"=",col([198,102],{ink:p.mark})],380,223,{size:40,height:116}));
  group(ctx,{opacity:m.range(14,16)},()=>notation(ctx,p,[sub("v","n"),"=",pow("M","n"),sub("v",0)],380,346,{size:39,ink:p.other}));
}
function swap({ctx,p,m}){
  arrayMath(ctx,p,["P =",arrayOf(P,{ink:p.mark}),"    M =",arrayOf(M,{ink:p.other})],380,69,{size:39,height:102});
  for(const [i,[name,A]] of [["P M",matrixProduct(P,M)],["M P",matrixProduct(M,P)]].entries()){
    group(ctx,{opacity:m.range(7+i*10,9+i*10)},()=>{
      arrayMath(ctx,p,[name,"=",arrayOf(A)],281,194+i*128,{size:40,width:370,height:111});
      label(ctx,i?"erst P, dann M":"erst M, dann P",572,194+i*128,{size:26,color:p.ink});
    });
  }
}
const A=matrix([["a","b"],["c","d"]]),D=matrix([["d","−b"],["−c","a"]]);
const invA=pow("A","−1");
function adjugate({ctx,p,m}){
  arrayMath(ctx,p,["A =",A,"    D =",D],380,67,{size:38,height:108});
  group(ctx,{opacity:m.range(7,9)},()=>arrayMath(ctx,p,["A D = D A =",matrix([["ad − bc","0"],["0","ad − bc"]],{ink:p.other})],380,202,{size:36,height:107}));
  group(ctx,{opacity:m.range(17,19)},()=>notation(ctx,p,["Δ = ad − bc ≠ 0"],380,298,{size:32,ink:p.mark}));
  group(ctx,{opacity:m.range(23,25)},()=>notation(ctx,p,[invA,"=",frac(1,"Δ"),"D"],380,361,{size:33,height:68}));
}
function blocked({ctx,p,m}){
  notation(ctx,p,["ad − bc = 0"],380,45,{size:37,ink:p.mark});
  arrayMath(ctx,p,[A,"·",col(["b","−a"],{ink:p.other}),"=",col(["ab − ba","cb − da"]),"=",col([0,0])],380,163,{size:39,height:126});
  group(ctx,{opacity:m.range(10,12)},()=>{
    arrayMath(ctx,p,[A,"·",col(["d","−c"],{ink:p.other}),"=",col(["ad − bc","cd − dc"]),"=",col([0,0])],380,302,{size:36,height:111});
  });
}
function home({ctx,p,m}){
  const real=entry(determinant2(M)),J=inversion(M).inverse;
  notation(ctx,p,["Δ = 0,8 · 0,9 − 0,1 · 0,2 =",real],380,51,{size:35});
  group(ctx,{opacity:m.range(4,6)},()=>arrayMath(ctx,p,[inverse,"=",arrayOf(J,{ink:p.mark})],380,193,{size:44,height:158}));
  group(ctx,{opacity:m.range(10,12)},()=>arrayMath(ctx,p,[inverse,"M = M",inverse,"=",I],380,337,{size:34,height:101}));
}
sequence([
  {paint:passage,paper:"night",lines:[
    [0,"Dreihundert Einheiten beginnen in A. In jeder Nacht wechseln zwanzig Prozent aus A und zehn Prozent aus B. Nach der ersten Nacht sind es 240 und 60."],
    [11,"Eine zweite Nacht bringt 198 und 102. Könnten wir beide Nächte in einem einzigen Schritt beschreiben?"]
  ]},
  {paint:ways,paper:"meadow",lines:[
    [22,"Verfolge eine Einheit aus A, die nach zwei Nächten wieder in A liegt. Sie kann zweimal in A geblieben sein. Achtzig Prozent von achtzig Prozent sind 64 Prozent."],
    [31,"Oder sie ging erst nach B und kam dann zurück. Zehn Prozent der zwanzig Prozent sind weitere zwei Prozent."],
    [38,"Die Möglichkeiten schließen einander aus und decken alle Wege von A nach A ab. Addiere beide Beiträge. Der gesuchte Anteil beträgt 66 Prozent."]
  ]},
  {paint:detail,paper:"linen",lines:[
    [47,"Rechts steht die erste Nacht, links die zweite. Für Ziel A wählen wir Zeile eins links, für Start A Spalte eins rechts."],
    [55,"Zeile mal Spalte summiert die beiden Wege."],
    [59,"Oben rechts geht es von B nach A. Die erste Zeile bleibt, die rechte Spalte wechselt. Acht und neun Prozent ergeben siebzehn Prozent."],
    [70,"Unten links geht es von A nach B. Zweite Zeile mal erste Spalte ergibt 0,16 plus 0,18, also 0,34."],
    [80,"Unten rechts gehen die Wege von B nach B. Die Summe ist 0,83. Beide neuen Spalten summieren sich wieder zu eins."]
  ]},
  {paint:power,paper:"tide",lines:[
    [91,"Bei gleicher Regel schreiben wir für M mal M kurz M Quadrat. Es ist ein Matrixprodukt. Die einzelnen Einträge für sich zu quadrieren würde die Rückwege verlieren."],
    [99,"Dreihundertmal die erste Spalte des Produkts bringt genau 198 und 102. Die Rechnung in einem Zug passt."],
    [107,"Nach n Schritten gilt v Index n gleich M hoch n mal Startvektor. Bei null Schritten verwenden wir die Einheitsmatrix. Sie lässt jeden Vektor unverändert."]
  ]},
  {paint:swap,paper:"night",lines:[
    [118,"Ändern wir eine der Nächte. P vertauscht beide Bestände vollständig. Die Einsen stehen deshalb auf der Gegendiagonalen."],
    [126,"Erst M, dann P. Lies vom Vektor aus nach links. Das Vertauschen der Ziele tauscht die Zeilen von M. Aus einem reinen Start in A landen zwanzig Prozent in A."],
    [136,"Erst P, dann M. Jetzt wechseln die Ausgangsrollen. Das vertauscht die Spalten. Aus demselben Start in A kommen nur zehn Prozent in A an."],
    [145,"Die Reihenfolge zählt. Auch bei mehreren Schritten müssen die inneren Maße passen. Jede Zeile links braucht genau so viele Einträge wie eine Spalte rechts."]
  ]},
  {paint:({ctx,p,m})=>{
    arrayMath(ctx,p,[I,"·",col(["x","y"]),"=",col(["x","y"])],380,102,{size:45});
    group(ctx,{opacity:m.range(5,7)},()=>notation(ctx,p,["M v = w    ⇒   ",inverse,"w = v"],380,237,{size:41}));
    group(ctx,{opacity:m.range(11,13)},()=>notation(ctx,p,[inverse,"M = M",inverse,"= I"],380,329,{size:39,ink:p.mark}));
  },paper:"linen",lines:[
    [153,"Wie kommen wir zurück zum Anfang? Die Einheitsmatrix I lässt alle Vektoren in Ruhe."],
    [160,"Gesucht ist eine Matrix, die den Schritt von M rückgängig macht. Sie heißt Inverse von M, falls es sie gibt."],
    [167,"In beiden Reihenfolgen muss das Produkt mit M die Einheitsmatrix ergeben. Das hoch minus eins bedeutet keine einzelnen Kehrwerte."]
  ]},
  {paint:adjugate,paper:"meadow",lines:[
    [175,"Betrachte eine beliebige reelle Zwei-mal-zwei-Matrix A. Vertausche a und d und kehre die Vorzeichen bei b und c um. Das ergibt die Hilfsmatrix D."],
    [182,"Multipliziere. Oben links steht ad minus bc. Oben rechts heben sich minus ab und ba auf. Auch unten links bleibt null. Unten rechts entsteht noch einmal ad minus bc."],
    [192,"Die umgekehrte Reihenfolge liefert dasselbe. Die Zahl ad minus bc heißt Determinante. Ist sie ungleich null, können wir durch sie teilen."],
    [199,"Damit wird die Diagonale zu zwei Einsen. D geteilt durch die Determinante ist also die gesuchte Inverse."]
  ]},
  {paint:blocked,paper:"clay",lines:[
    [207,"Bei Determinante null scheitert jeder Rückweg. Der Vektor mit den Einträgen b und minus a wird zum Nullvektor. Sofern die erste Zeile nicht verschwindet, ist dieser Start selbst ungleich null."],
    [218,"Sonst nimm d und minus c aus der zweiten Zeile. Verschwinden beide Zeilen, wird sogar jeder Vektor zu null. Zwei verschiedene Starts mit gleichem Bild kann keine Umkehrung auseinanderhalten."]
  ]},
  {paint:home,paper:"tide",lines:[
    [230,"Unsere Wiesenmatrix hat die Determinante 0,7. Die Umkehrung existiert."],
    [237,"In ihr stehen auch negative Einträge. Sie ist eine Rechenregel zur Rekonstruktion. Die Zahlen sind keine Wechselwahrscheinlichkeiten."]
  ]}
],{cover:38});
