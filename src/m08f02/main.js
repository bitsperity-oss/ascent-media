import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { mosaic,crystal } from "../../shared/math/view/root-tiles.js";
import { sideBounds } from "../../shared/math/models/roots.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { baseline,walk } from "../../shared/math/view/walk.js";
const A=68,[a,b]=sideBounds(A),side=Math.sqrt(A);
const u=32,x=74,y=334;
function open({ctx,p,m}){
  const n=1+Math.round(7*m.range(3,14,linear));
  mosaic(ctx,p,{x,y,w:a,unit:u,mode:"blue",grid:true,rows:n});
  label(ctx,"8 cm",202,369,{color:p.ink,size:28});
  label(ctx,n+" · 8",538,104,{size:41,color:p.ink});
  label(ctx,n*8+" cm²",538,193,{size:44,color:p.other,face:"Fraunces"});
  group(ctx,{opacity:m.range(16,21)},()=>{
    label(ctx,"8² = 64",538,294,{color:p.mark,size:40});
  });
}
function frame({ctx,p,m}){
  for(const [i,n] of [b,side,a].entries()){
    const show=i===2?1:i===0?m.range(6,11):m.range(14,19);
    group(ctx,{opacity:show},()=>{
      mosaic(ctx,p,{x,y,w:n,unit:u,mode:["amber","pearl","blue"][i],grid:i===2});
      const v=[62,130,198][i];
      const X=x+n*u;
      line(ctx,[[X,v],[X+23,v]],p.ink,2.1);
      dot(ctx,X,v,5,p.ink,p.paper,1.3);
      label(ctx,["9² = 81","s² = 68","8² = 64"][i],443,v,{align:"left",size:35,color:i===1?p.mark:p.ink});
    });
  }
  group(ctx,{opacity:m.range(23,28)},()=>label(ctx,"8 < s < 9",548,289,{size:40,color:p.ink}));
  group(ctx,{opacity:m.range(32,36)},()=>label(ctx,"s = √68",548,352,{size:35,color:p.mark}));
}
function signed({ctx,p,m}){
  const at=baseline(ctx,p,{from:-10,to:10,y:215,step:2,size:24});
  label(ctx,"x² = 68",380,45,{color:p.ink,size:41,face:"Fraunces"});
  for(const [i,n] of [side,-side].entries()){
    const k=m.range(i?9:0,i?14:5);
    group(ctx,{opacity:k},()=>{
      walk(ctx,p,at,{a:0,b:n,y:215,lane:136,progress:k,text:i?"−√68":"+√68",color:i?p.mark:p.other});
    });
  }
  group(ctx,{opacity:m.range(18,23)},()=>label(ctx,"(−√68)² = (+√68)² = 68",380,303,{color:p.ink,size:35}));
  group(ctx,{opacity:m.range(32,37)},()=>label(ctx,"√(x²) = |x|",380,364,{color:p.mark,size:32}));
}
const lift=track([0,0],[4,0],[13,.77],[29,.77],[38,0]);
function cube({ctx,p,m}){
  crystal(ctx,{scale:53,center:[205,202],separation:m.at(lift),yaw:-.98+.57*m.range(2,42)});
  for(const [i,[start,text]] of [[-2,"3 cm"],[8,"3 · 3 = 9"],[17,"3 · 9 = 27"],[25,"3³ = 27"],[33,"∛27 = 3"]].entries()){
    group(ctx,{opacity:m.range(start,start+2)},()=>{
      label(ctx,text,557,66+i*69,{color:i===4?p.mark:p.ink,size:i===4?43:36});
    });
  }
}
function last({ctx,p,m}){
  const t=m.range(4,12);
  mosaic(ctx,p,{x:81,y:246,w:2,unit:87,mode:"blue",grid:true});
  label(ctx,"2² = 4",168,301,{size:34,color:p.ink});
  group(ctx,{opacity:t},()=>label(ctx,"√4 = 2",168,355,{size:34,color:p.other}));
  crystal(ctx,{n:2,scale:70,center:[555,159],yaw:-.79+.31*t});
  label(ctx,"2³ = 8",555,301,{size:34,color:p.ink});
  group(ctx,{opacity:t},()=>label(ctx,"∛8 = 2",555,355,{size:34,color:p.mark}));
  line(ctx,[[358,45],[358,364]],p.grid,2);
}
sequence([
 {paper:"linen",paint:open,lines:[
   [0,"Acht Zentimeter ist die erste Reihe lang. Jedes der kleinen Quadrate bedeckt einen Quadratzentimeter."],
   [7,"Jede weitere Reihe bringt acht Quadratzentimeter hinzu. Bei acht Reihen haben wir ein Quadrat."],
   [15,"Acht mal acht ergibt vierundsechzig. Die Maßzahl der Seitenlänge haben wir mit sich selbst multipliziert."],
   [23,"Jetzt die umgekehrte Frage. Wir kennen die Fläche eines anderen Quadrats. Es sind achtundsechzig Quadratzentimeter."]
 ]},
 {paper:"meadow",paint:frame,lines:[
   [32,"Acht Zentimeter reichen nicht ganz. Das blaue Quadrat ist um vier Quadratzentimeter zu klein."],
   [39,"Neun Zentimeter sind schon zu viel. Neun mal neun ergibt einundachtzig."],
   [47,"Dazwischen liegt ein Quadrat mit genau achtundsechzig Quadratzentimetern. Seine Seitenlänge in Zentimetern heißt s."],
   [55,"Wenn die Seitenlänge wächst, wächst bei positiven Längen auch die Fläche. Daher gibt es genau eine passende Länge zwischen acht und neun."],
   [64,"Für diese Zahl schreiben wir Wurzel aus achtundsechzig. Das Zeichen bezeichnet die nichtnegative Zahl, deren Quadrat achtundsechzig ist.","s = √68"],
   [73,"Eine Näherung ist 8,25 cm. Das Wurzelzeichen erlaubt uns, die Länge ganz ohne Rundung anzugeben."]
 ]},
 {paper:"linen",paint:signed,lines:[
   [82,"Auf der Zahlengeraden stellen wir eine andere Frage. Welche reellen Zahlen haben das Quadrat achtundsechzig?"],
   [91,"Die positive Zahl kennen wir. Ihr Spiegelbild liegt genauso weit links von der Null."],
   [100,"Auch diese negative Zahl liefert beim Quadrieren ein positives Ergebnis. Zwei gleiche negative Faktoren ergeben dasselbe Produkt wie ihre Beträge."],
   [108,"Die Gleichung hat zwei Lösungen. Für die geometrische Länge bleibt allein die positive. Das Wurzelzeichen selbst liefert nur einen Wert."],
   [115,"Allgemein ist die Wurzel aus x zum Quadrat der Betrag von x. Die Wurzel aus dem Quadrat von minus drei ist also drei."]
 ]},
 {paper:"tide",paint:cube,lines:[
   [125,"Jetzt ein Würfel. An seiner Kante liegen drei kleine Würfel von je einem Zentimeter Kantenlänge."],
   [133,"Eine Lage enthält drei Reihen zu je drei Stück. Das sind neun kleine Würfel."],
   [142,"Drei solche Lagen ergeben siebenundzwanzig. Jeder kleine Würfel füllt einen Kubikzentimeter."],
   [150,"Für das Volumen multiplizieren wir die Kantenlänge dreimal als Faktor. Die Einheit ist jetzt Kubikzentimeter.","V = s³"],
   [158,"Zurück zur Länge führt die dritte Wurzel, auch Kubikwurzel genannt. Die kleine Drei gibt an, welche Potenz zurückgenommen wird."],
   [167,"Die Kubikwurzel aus siebenundzwanzig ist drei. Die Probe besteht aus drei gleichen Faktoren.","3 · 3 · 3 = 27"]
 ]},
 {paper:"linen",paint:last,lines:[
   [175,"Zwei gleiche Faktoren geben den Flächeninhalt des Quadrats, drei den Rauminhalt des Würfels."],
   [183,"Die Umkehrung richtet sich nach der Zahl der Faktoren. Vier Flächeneinheiten und acht Raumeinheiten führen hier zur selben Kantenlänge."],
   [191,"Beide Male ist die gesuchte Länge zwei."]
 ]}
],{cover:145});
