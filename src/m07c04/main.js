import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,arrow,dot } from "../../shared/math/view/draw.js";
import { proofLines,derivation } from "../../shared/math/view/reason.js";
import { baseline,walk,signed } from "../../shared/math/view/walk.js";
import { landscape } from "../../shared/math/material/valley.js";

const face={face:"Fraunces",size:35},sky=landscape();
function frost({ctx,p,m}){
  sky(ctx,760,140,"night",8);
  const x=i=>247+i*85;
  const n=Math.min(5,Math.floor(m.t/5));
  box(ctx,0,131,760,269,p.paper);
  label(ctx,"−3 cm je Stunde",380,59,{...face,color:"#fff2d6",size:39});
  for(const [j,l] of ["Zeit in h","Lage in cm"].entries()){
    const y=197+j*81;
    label(ctx,l,45,y,{size:27,color:p.ink,align:"left"});
    for(let i=0;i<6;i++){
      const b=3-i,vis=i<=n||b>=0;
      if(i===n)box(ctx,x(i)-36,y-31,72,61,p.soft,12);
      label(ctx,j===0?String(b).replace("-","−"):vis?signed(-3*b):"?",x(i),y,{...face,color:i===n?p.mark:p.ink});
    }
  }
  line(ctx,[[37,237],[716,237]],p.grid,2);
  if(n>0){
    arrow(ctx,[x(n-1),341],[x(n),341],p.other,3);
    label(ctx,"+3",(x(n-1)+x(n))/2,374,{color:p.other,size:26});
  }
}
function table({ctx,p,m}){
  const n=Math.min(5,Math.floor(m.t/5));
  for(let i=0;i<=5;i++){
    const y=44+i*63,k=3-i;
    const visible=i<=n;
    const text=k<0?"("+signed(k)+")":String(k);
    if(i===n)box(ctx,90,y-27,420,55,p.soft,12);
    label(ctx,"(−3) · "+text,122,y,{...face,align:"left",color:p.ink});
    label(ctx,"=",345,y,{...face,color:p.ink});
    label(ctx,visible?signed(-3*k):"?",445,y,{...face,color:i>=4?p.mark:p.ink});
    if(i>0&&visible){
      arrow(ctx,[535,y-57],[535,y-5],p.mark,3);
      label(ctx,"+3",590,y-30,{size:27,color:p.mark});
    }
  }
  if(m.t>22)label(ctx,"?",680,317,{...face,size:55,color:p.mark});
}
const zero=[
  [-1,"x = (−3) · 0","nenne es x"],
  [5,"x = (−3) · (0 + 0)","0 + 0 ist 0"],
  [11,"x = (−3) · 0 + (−3) · 0","verteilen"],
  [17,"x = x + x","einsetzen"],
  [22,"0 = x","beidseits −x"]
];
const sum=[
  [0,[["a","(−3)"],["p","·"],["z","0","mark"],["e","="],["r","0"]],"Eine Zahl mal null ist null."],
  [6,[["a","(−3)"],["p","·"],["z","(2 + (−2))","mark"],["e","="],["r","0"]],"Zwei und ihre Gegenzahl ergeben null."],
  [14,[["a","(−3)"],["p","·"],["t","2","mark"],["b","+"],["a2","(−3)"],["p2","·"],["z","(−2)","mark"],["e","="],["r","0"]],"Der Faktor −3 wirkt auf beide Summanden."],
  [23,[["a","−6"],["b","+"],["a2","(−3)"],["p2","·"],["z","(−2)","mark"],["e","="],["r","0"]],"Zwei Schritte von je −3 ergeben −6."],
  [30,[["a","−6"],["b","+"],["q","?","mark"],["e","="],["r","0"]],"Was hebt die −6 auf?"]
];
function undo({ctx,p,m}){
  const at=baseline(ctx,p,{from:-12,to:2,y:208,step:2,size:24});
  walk(ctx,p,at,{a:0,b:-6,lane:108,y:208,progress:m.range(1,5)});
  if(m.t>=6&&m.t<18) {
    walk(ctx,p,at,{a:-6,b:-12,lane:303,y:208,color:p.other,progress:m.range(6,10)});
    label(ctx,"−12 ≠ 0",553,320,{...face,color:p.ink});
  }
  if(m.t>=18){
    walk(ctx,p,at,{a:-6,b:0,lane:303,y:208,color:p.other,progress:m.range(18,23)});
    group(ctx,{opacity:m.range(23,25)},()=>dot(ctx,at(0),208,14,null,p.mark,3));
  }
}
function general({ctx,p,m}){
  proofLines(ctx,p,m,[
    [-1,"a + (−a) = 0","Gegenzahlen"],
    [7,"(a + (−a)) · b = 0","mal b"],
    [14,"ab + (−a)b = 0","verteilen"],
    [22,"(−a)b = −(ab)","Gegenzahl zu ab"]
  ],{top:73,gap:82,size:40});
}
function twice({ctx,p,m}){
  proofLines(ctx,p,m,[
    [-1,"(−a) · (b + (−b)) = 0","b und −b"],
    [6,"(−a)b + (−a)(−b) = 0","verteilen"],
    [14,"−(ab) + (−a)(−b) = 0","erste Regel"],
    [23,"(−a)(−b) = ab","auf beiden Seiten +ab"]
  ],{top:73,gap:82,size:39});
}
function finish({ctx,p,m}){
  const examples=[["(−3) · (−2)","+6"],["(−3) · 2","−6"],["−3 − 2","−5"],["−3 − (−2)","−1"]];
  examples.forEach(([s,v],i)=>{
    const y=63+89*i;
    line(ctx,[[56,y+42],[704,y+42]],p.grid,2);
    label(ctx,s,243,y,{...face,size:39,color:p.ink});
    group(ctx,{opacity:m.stagger(i,3.8,1,.8)},()=>{
      label(ctx,"=",423,y,{...face,color:p.ink});
      label(ctx,v,544,y,{...face,color:p.mark,size:43});
    });
  });
}
sequence([
  {paint:frost,paper:"tide",lines:[
    [0,"Der Pegel sinkt jede Stunde um 3 cm. Jetzt steht er bei 0 cm. In drei Stunden bei −9 cm."],
    [6,"Lies die Tabelle rückwärts. Eine Stunde früher liegt die Linie drei Zentimeter höher.","2 h nach jetzt     −6 cm"],
    [13,"Zurück bis jetzt. Bei der Zeit null ist die Lage null. Noch eine Stunde zurück?"],
    [20,"Eine Stunde vor jetzt, zur Zeit minus eins, stand die Linie bei plus drei. Noch eine Stunde früher bei plus sechs.","−2 h     →     +6 cm"],
    [28,"Die Rate ist negativ. Auch der Zeitpunkt vor dem Start hat ein Minuszeichen. Warum ergibt das Produkt etwas Positives?"]
  ]},
  {paint:table,paper:"linen",lines:[
    [36,"Links bleibt immer die minus drei. Die Zahl daneben wird in jeder Zeile um eins kleiner."],
    [43,"Von drei auf zwei und dann auf eins. Das Ergebnis wird jedes Mal um drei größer.","−9 → −6 → −3"],
    [51,"Bei null zeigt die Tafel null. Welche Zahl kommt als Nächstes?"],
    [56,"Die Fortsetzung ergibt plus drei, dann plus sechs. Das Muster gibt uns eine Vermutung.","(−3) · (−2) = +6 ?"],
    [63,"Aber warum soll das Muster hinter der Null weitergehen? Ein Muster kann täuschen. Wir brauchen einen sicheren Grund."]
  ]},
  {paint:({ctx,p,m})=>proofLines(ctx,p,m,zero),paper:"dusk",lines:[
    [71,"Den Grund liefert eine Regel, die du kennst. Zähle erst zusammen und nimm dann mal, oder nimm jeden Teil einzeln mal.","a · (b + c) = a · b + a · c"],
    [78,"Tun wir kurz so, als wüssten wir das Ergebnis nicht. Es heißt x. Schreibe für die Null 0 + 0."],
    [84,"Nimm beide Nullen einzeln mal minus drei. Jetzt steht rechts zweimal dasselbe Produkt."],
    [91,"Also muss x gleich x plus x sein. Ziehe auf beiden Seiten x ab. Übrig bleibt null gleich x.","(−3) · 0 = 0"]
  ]},
  {paint:({ctx,p,m})=>derivation(ctx,p,m,sum),paper:"meadow",lines:[
    [101,"Das ist unser fester Boden. Minus drei mal null ist null."],
    [107,"Jetzt kommt der Trick. Schreibe die Null als zwei plus minus zwei."],
    [115,"Nimm beide Teile einzeln mal minus drei. Da taucht genau das Produkt auf, das wir verstehen wollen."],
    [124,"Der erste Teil ist bekannt. Minus drei mal zwei ergibt minus sechs. Zusammen müssen beide Produkte null ergeben."],
    [131,"Welche Zahl kannst du zu minus sechs addieren, sodass die Summe null ist?"]
  ]},
  {paint:undo,paper:"tide",lines:[
    [138,"Gehe von null zunächst sechs Schritte nach links."],
    [144,"Nimm probeweise minus sechs für das zweite Produkt. Das bringt dich bis minus zwölf. Dann wäre der verteilte Ausdruck nicht mehr null.","−6 + (−6) = −12"],
    [156,"Von minus sechs kommst du nur mit plus sechs zurück zur Null. Die Bedingung lässt keine andere Wahl.","−6 + 6 = 0"],
    [163,"Deshalb muss das Produkt der beiden negativen Zahlen plus sechs sein.","(−3) · (−2) = 6"]
  ]},
  {paint:general,paper:"linen",lines:[
    [170,"Klappt das nur mit drei und zwei? Nimm irgendeine positive Zahl und nenne sie a. Eine zweite nennen wir b."],
    [177,"Multipliziere die Summe aus a und seiner Gegenzahl mit b. Der Wert bleibt null."],
    [184,"Nach dem Verteilen müssen sich die beiden Produkte gegenseitig aufheben."],
    [192,"Die Gegenzahl zu ab ist minus ab. Damit kennen wir den Fall mit genau einem negativen Faktor."]
  ]},
  {paint:twice,paper:"night",lines:[
    [199,"Multipliziere −a mit null. Schreibe die Null als Summe aus b und seiner Gegenzahl."],
    [205,"Verteile wieder. Das erste Produkt kennen wir. Das zweite hat zwei negative Faktoren."],
    [213,"Setze für das erste Produkt minus ab ein. Seine Gegenzahl muss also ab sein."],
    [222,"Es klappt auch mit Brüchen, denn wir haben nirgends Schritte gezählt.","(−a) · (−b) = ab"]
  ]},
  {paint:finish,paper:"meadow",lines:[
    [229,"Achte auf das Rechenzeichen. Für die ersten beiden Fragen brauchst du die Vorzeichenregel des Produkts."],
    [236,"In den letzten beiden Zeilen wird subtrahiert. Beim Abziehen von minus zwei gehst du zwei nach rechts.","−3 − (−2) = −1"]
  ]}
],{cover:60});
