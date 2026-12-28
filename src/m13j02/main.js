import { sequence } from "../../shared/math/stage/sequence.js";
import { moss } from "../../shared/math/material/mosaic.js";
import { rootDiamond } from "../../shared/math/view/root-diamond.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { halvingLog,halfBounds,neededHalvings } from "../../shared/math/models/halving-log.js";
import { zeroWindow } from "../../shared/math/view/zero-window.js";
import { bracketLadder } from "../../shared/math/view/bracket-ladder.js";
import { measuringBridge } from "../../shared/math/scenes/measuring-bridge.js";
import { mix,clamp } from "../../shared/math/core/numbers.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,frac,root,sub } from "../../shared/math/view/notation.js";
import { haloLabel } from "../../shared/math/view/halo.js";
import { label,dot,line,group,arrow,box } from "../../shared/math/view/draw.js";

const rug=moss(164);
const f=schoolPolynomial("x²−2"),s=Math.SQRT2;
const n=neededHalvings(1,"1/1000").n,log=halvingLog(f.exact,1,2,n),bridge=measuringBridge(log.brackets[0]);
const gold="#ffdc8a",ivory="#fff9d8";
function tile({ctx,p,m,index}){
  rug(ctx);
  const t=m.range(4,11),x=mix(380,225,t);
  const length=rootDiamond(ctx,p,{x,unit:145,turn:t});
  group(ctx,{opacity:t},()=>{
    dot(ctx,x,200,40,"#113936ed",gold,2.4);
    label(ctx,"2",x,201,{color:ivory,size:47,face:"Fraunces"});
    const l=x-length/2,r=x+length/2;
    line(ctx,[[l,95],[l,66],[r,66],[r,95]],gold,3.3);
    label(ctx,"√2",x,38,{color:ivory,size:33,face:"Fraunces"});
    notation(ctx,p,[pow("x",2),"− 2"],544,125,{size:56,ink:ivory});
    line(ctx,[[408,183],[674,183]],gold,2);
  });
  const a=m.range(12,16),b=m.range(20,24);
  group(ctx,{opacity:a},()=>{
    const w=145*(1+b);
    line(ctx,[[x-length/2,332],[x-length/2+w,332]],gold,6.3);
    for(const u of [0,w])dot(ctx,x-length/2+u,332,7,gold);
    label(ctx,"x",x-length/2+w/2,363,{color:ivory,size:31});
    if(!b||b===1)notation(ctx,p,[pow(1+b,2),"− 2 =",b?"+2":"−1"],546,244,{size:41,ink:gold,width:332});
  });
}
const z=zeroWindow(f.value,[.9,2.1],[-1.28,2.4],{axes:{dx:.25,dy:1,yTitle:"f(x) = x² − 2"}});
function crossing({ctx,p,m,index}){
  z.paint(ctx,p,{end:mix(.9,2.1,m.range(1,8)),span:[1,2]});
  z.mark(ctx,p,1,{alpha:m.range(1,3),name:"−1",offset:[-27,-28]});
  z.mark(ctx,p,2,{alpha:m.range(6,8),name:"+2",offset:[-35,3]});
  const u=m.range(10,18),v=m.range(19,24);
  const x=mix(1,s,u);
  if(u>0){
    z.mark(ctx,p,x,{ring:true,drop:1,ink:p.mark});
    group(ctx,{opacity:v},()=>{
      const q=z.g.point(s,0);
      line(ctx,[q,z.g.point(s,-1.26)],p.mark,2.4,[6,6]);
      haloLabel(ctx,p,"ξ",q[0],z.g.y(-.9),{size:33,color:p.mark});
    });
  }
  if(index>=3)notation(ctx,p,["0 < u < v   ⇒  ",pow("u",2),"<",pow("v",2)],369,382,{size:30});
}
const a=zeroWindow(x=>8*(x-1)*(x-1.5)*(x-2),[.75,2.25],[-2.2,2.2],{axes:{dx:.25,dy:1,yTitle:"g(x)"}});
const b=zeroWindow(x=>3*(x-1.5)**2,[.75,2.25],[-.65,2.2],{axes:{dx:.25,dy:1,yTitle:"h(x)"}});
function cases({ctx,p,m,index}){
  const first=index===0,g=first?a:b;
  g.paint(ctx,p);
  for(const x of [.75,2.25])g.mark(ctx,p,x,{ink:p.other});
  for(const [i,x] of (first?[1,1.5,2]:[1.5]).entries()){
    g.mark(ctx,p,x,{ring:true,alpha:m.stagger(i,2,first?2:16,1)});
  }
  label(ctx,first?"Drei Nullstellen":"Eine Berührung",380,378,{size:28,color:p.ink});
}
function bridgeView({ctx,m,index}){
  const j=index<2?0:index===2?1:2,step=log.steps[j];
  const t=m.t-[0,22,33][j],k=m.reduced?Number(t>=5):clamp((t-4)/2);
  bridge(ctx,step,{time:m.reduced?0:m.t,known:t>=(j?3:6),reveal:k,
    selected:t>=(j?6:11)?step.keep:"",focus:m.range([11,28,39][j],[13,30,41][j])});
}
function nested({ctx,p,m,index}){
  const count=m.range(2,5)+m.range(6,9)+m.range(10,13);
  bracketLadder(ctx,p,log.brackets.slice(0,4),{count,center:index>=2,root:s,bottom:275,showBound:index>=2});
  const i=Math.round(count);
  if(i===count)notation(ctx,p,["L"+["₀","₁","₂","₃"][i],"=",String(halfBounds(1,i).width)],380,359,{size:34});
}
function worst({ctx,p,m}){
  const l=96,r=664,c=380,y=121;
  box(ctx,l,y-12,r-l,24,p.other+"3a",3);
  line(ctx,[[l,y],[r,y]],p.other,5);
  for(const [x,txt] of [[l,"aₙ"],[c,"mₙ"],[r,"bₙ"]]){
    dot(ctx,x,y,8,p.other,p.paper,2.1);label(ctx,txt,x,75,{size:33,color:p.ink,weight:580});
  }
  const x=mix(l+36,r-36,m.range(3,14));
  line(ctx,[[x,y],[x,y+41]],p.mark,2.9,[6,5]);
  dot(ctx,x,y,9,p.mark,p.paper,2.5);
  label(ctx,"ξ",x,192,{size:32,color:p.mark});
  group(ctx,{opacity:m.range(9,12)},()=>{
    for(const u of [l,r])arrow(ctx,[c,32],[u,32],p.mark,3.7,16);
  });
  mathLines(ctx,p,m,[[0,[sub("m","n"),"=",frac([sub("a","n"),"+",sub("b","n")],2)]],
    [13,["|",sub("m","n"),"− ξ | ≤",frac(sub("L","n"),2),"=",frac(1,pow(2,"n+1"))]]],{y:222,h:172,size:35});
}
function accuracy({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["ε =",frac(1,1000)],"Fehlergrenze"],
    [7,[frac(1,pow(2,"n+1")),"≤",frac(1,1000)],"Garantie"],
    [14,[pow(2,"n+1"),"≥ 1000"],"positive Nenner"],
    [19,["512 < 1000 ≤ 1024"],"n = 9"]],{size:35});
}
function glass({ctx,p,m,index}){
  const {a,b,width}=log.last;
  const x=90+580*(s-a.x.number())/width.number();
  const axis=125,e=380;
  line(ctx,[[90,axis],[670,axis]],p.ink,4.4);
  for(const [k,q] of [[90,724],[670,725]]){
    dot(ctx,k,axis,9,p.other,p.paper,2.3);
    notation(ctx,p,frac(q,512),k,55,{size:33});
  }
  group(ctx,{opacity:m.range(0,2)},()=>{
    line(ctx,[[x,axis],[x,201]],p.mark,3,[7,6]);
    dot(ctx,x,axis,7,p.mark,p.paper,1.8);
    notation(ctx,p,root(2),x+14,230,{size:36,ink:p.mark});
  });
  group(ctx,{opacity:m.range(5,8)},()=>{
    dot(ctx,e,axis,9,p.ink,p.paper,2);
    notation(ctx,p,frac(1449,1024),e,55,{size:34});
    for(const u of [90,670])arrow(ctx,[e,164],[u,164],p.other,3.4,14);
    notation(ctx,p,["|",frac(1449,1024),"−",root(2),"| ≤",frac(1,1024)],404,302,{size:41});
  });
}
function home({ctx,p,m}){
  rug(ctx);const L=rootDiamond(ctx,p,{x:235,unit:151,turn:1});
  line(ctx,[[235-L/2,72],[235+L/2,72]],gold,5);
  notation(ctx,p,[root(2)],542,126,{size:62,ink:ivory});
  group(ctx,{opacity:m.range(1,4)},()=>notation(ctx,p,["≈",frac(1449,1024)],537,256,{size:47,ink:gold}));
}
sequence([
  {paint:tile,paper:"night",lines:[
    [0,"Vier halbe Platten aus Klasse 8. Das Quadrat hat die Fläche zwei."],
    [6,"Seine Seite ist √2. Wie eng können wir sie einfangen, ohne ihre Dezimalstellen zu kennen?"],
    [13,"Probiere die Länge eins. Die Fläche bleibt um eine Einheit zu klein.","f(x) = x² − 2"],
    [21,"Die Länge zwei ergibt Fläche vier. Der Überschuss beträgt zwei. Der Unterschied hat das Vorzeichen gewechselt."]
  ]},
  {paint:crossing,paper:"meadow",lines:[
    [30,"Links ist der Wert negativ, rechts positiv. Als Polynom ist f auf dem ganzen abgeschlossenen Intervall stetig.","f(1) = −1 und f(2) = 2"],
    [39,"Der Zwischenwertsatz sagt mehr als das Bild. Eine stetige Funktion nimmt zwischen zwei Randwerten jeden dazwischenliegenden Wert an."],
    [49,"Insbesondere die Null. Es gibt also mindestens ein ξ zwischen 1 und 2 mit f(ξ) = 0."],
    [58,"Warum nur eins? Auf der positiven Achse wächst das Quadrat streng. Für v > u > 0 gilt v² − u² = (v − u)(v + u) > 0."]
  ]},
  {paint:cases,paper:"tide",lines:[
    [69,"Ohne strenges Wachstum können sogar drei Treffer dazwischenliegen. Diese Kurve wechselt vom Minus ins Plus und schneidet die Achse bei 1, 1,5 und 2.","g(x) = 8(x − 1)(x − 1,5)(x − 2)"],
    [82,"Umgekehrt kann eine Nullstelle auch ohne Vorzeichenwechsel vorkommen. Eine Berührung genügt. Die Halbierung nach Vorzeichen ist für diesen Fall kein verlässliches Suchverfahren.","h(x) = 3(x − 1,5)²"]
  ]},
  {paint:bridgeView,paper:"night",width:820,height:536,lines:[
    [96,"Zurück auf dem Steg. Wir halten beide Enden fest, berechnen ihre Mitte und testen dort den Funktionswert."],
    [106,"Bei 1,5 beträgt der Unterschied ein Viertel. Er ist positiv. Links bleibt der Wechsel erhalten. Dort sichert die Stetigkeit weiter eine Nullstelle."],
    [118,"Wir ziehen den kleinen Abschnitt über die ganze Ansicht. Die Mitte 1,25 liefert −7/16. Die rechte Hälfte bleibt."],
    [129,"Wieder zoomen. Mit 11/8 erhalten wir −7/64. Behalte das Intervall von 11/8 bis 3/2."],
    [138,"Bei einem genauen Treffer dürften wir aufhören. Hier sind alle Mitten rational, √2 aber ist irrational."]
  ]},
  {paint:nested,paper:"linen",lines:[
    [149,"Im festen Maßstab sehen wir alle Schritte gleichzeitig. Jeder neue Abschnitt liegt im vorigen."],
    [157,"Die Länge halbiert sich bei jedem Schritt. Die Zeile null ist das ursprüngliche Intervall. Nach n Schnitten ist die Breite 1 geteilt durch 2 hoch n.","Lₙ = 2⁻ⁿ"],
    [169,"Die neue Mitte ist noch ungetestet. Trotzdem kennen wir bereits eine Grenze für ihren Fehler."]
  ]},
  {paint:worst,paper:"tide",lines:[
    [178,"Blenden wir die genaue Lage von ξ aus. Der bewegte Punkt steht für verschiedene denkbare Lagen innerhalb der Klammer."],
    [187,"Ganz links oder ganz rechts wäre die Entfernung zur Mitte am größten. Das ist jeweils nur die halbe Breite."],
    [197,"Wir halbieren n-mal für die Breite. Die Wahl der Mitte halbiert die größte Entfernung noch einmal.","|mₙ − ξ| ≤ 1 / 2ⁿ⁺¹"],
    [207,"Sind mehrere Nullstellen da, gilt die Aussage für jede, die im aktuellen Intervall liegt."]
  ]},
  {paint:accuracy,paper:"meadow",lines:[
    [215,"Verlange höchstens ein Tausendstel absoluten Fehler. Wir wählen die Anzahl der Schnitte vor der Rechnung."],
    [222,"Die Schranke soll ein Tausendstel erreichen oder unterschreiten."],
    [229,"Multipliziere mit beiden positiven Nennern. Die Zweierpotenz muss mindestens tausend sein.","2⁽ⁿ⁺¹⁾ ≥ 1000"],
    [235,"Nach acht Schnitten garantiert das erst 1/512. Neun Schnitte reichen, denn 1/1024 ist kleiner als ein Tausendstel."]
  ]},
  {paint:glass,paper:"linen",lines:[
    [246,"Nach neun Entscheidungen zoomen wir in die letzte Klammer. Der linke Rand ist 724/512, der rechte 725/512."],
    [255,"Die Mitte lautet 1449/1024. Ihre Fehlergrenze gilt, auch wenn wir die Lage des roten Punkts gar nicht ablesen können."],
    [265,"Das garantiert eine Entfernung. Für ein sicheres Rundungsergebnis müsste die ganze Klammer in dasselbe Rundungsintervall fallen."]
  ]},
  {paint:home,paper:"night",lines:[
    [273,"Die Kante ist dieselbe. Jetzt weißt du, wie genau du ihre Länge bestimmt hast."]
  ]}
],{cover:16});
