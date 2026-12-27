import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { logLake } from "../../shared/math/scenes/log-lake.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { exponentialRate } from "../../shared/math/models/exponential-rate.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { secantView,slopeLine } from "../../shared/math/view/rates.js";
import { decimal } from "../../shared/math/view/plot.js";
import { line,group,dot,label,box } from "../../shared/math/view/draw.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";

const f=exponential(1,Math.E),rate=exponentialRate(Math.E),lake=logLake(f);
const grid=plane([-3,4],[-3,4],[49,40,315,315],true);
const at=track([0,-3],[7,0],[12,0],[20,1],[29,1],[39,0]);
function opening({ctx,p,m}){
  const u=m.at(at),v=f.value(u),turn=m.range(21,34);
  lake(ctx,p,m.reduced?0:m.t,{at:u,angle:(1-turn)*Math.PI/4,reflection:m.range(1,6),axis:m.range(11,17),
    guide:m.range(6,10),night:1-turn,flow:1-m.range(0,7)});
  group(ctx,{opacity:m.range(6,9)},()=>{
    for(const [j,text] of [["eˣ",u,v],["ln x",v,u]].entries()){
      const x=j?642:117,y=j?300:101,color=j?p.other:p.mark;
      box(ctx,x-96,y-50,192,100,"#092735ec",15,color);
      label(ctx,text[0],x,y-19,{size:31,face:"Fraunces",color});
      label(ctx,"("+decimal(text[1],3)+" | "+decimal(text[2],3)+")",x,y+21,{size:23,color:p.ink,max:178});
    }
  });
  group(ctx,{opacity:m.range(30,34)},()=>label(ctx,"y = x",602,43,{size:25,color:p.ink}));
}
function rules({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["y =",pow("e","t"),"   ⇔   t = ln y"],"y > 0"],
    [9,["ln",parens(pow("e","t")),"= t"],"für jedes t ∈ ℝ"],
    [17,[pow("e","ln y"),"= y"],"für jedes y > 0"],
    [25,["ln 1 = 0       ln e = 1"],"zwei Anker"]
  ],{size:42});
}
const walk=track([0,1],[10,0],[19,-1],[32,-3],[38,-3]);
function domains({ctx,p,m}){
  const t=m.at(walk),v=f.value(t);
  coordinateWindow(ctx,p,grid,{size:19});
  for(const [j,inverse] of [false,true].entries()){
    const ink=j?p.other:p.mark;
    expGraph(ctx,p,grid,f,{inverse,ink,marks:[t],radius:7});
    if(m.t>13){
      const A=grid.point(-3,0),B=grid.point(0,-3),O=grid.point(0,0);
      group(ctx,{opacity:m.range(13,17)},()=>line(ctx,[j?B:A,O],ink,3,[4,6]));
    }
    const a=decimal(j?v:t,4),b=decimal(j?t:v,4);
    notation(ctx,p,j?"ln x":pow("e","x"),569,61+j*147,{size:38,ink});
    label(ctx,"("+a+" | "+b+")",569,117+j*147,{size:27,color:ink,max:300});
  }
  line(ctx,[grid.point(t,v),grid.point(v,t)],p.ink,1.8,[7,5]);
  label(ctx,"eˣ > 0     ·     x > 0 bei ln x",567,342,{size:23,color:p.ink,max:307});
}
const chord=track([0,.6],[15,.6],[20,.35],[28,.15],[35,.035],[40,.006]);
function reciprocal({ctx,p,m}){
  const t=.5,h=m.at(chord),q=rate.chord(t,h);
  coordinateWindow(ctx,p,grid,{size:19});
  const end=m.t>=40;
  for(const [j,inverse] of [false,true].entries()){
    const ink=j?p.other:p.mark,anchor=j?[q.u,q.a]:[q.a,q.u];
    expGraph(ctx,p,grid,f,{inverse,ink,width:3});
    const result=end?rate.slope(t):q.slope;
    const slope=inverse?1/result:result;
    if(end){
      slopeLine(ctx,p,grid,anchor,slope,{ink,width:4,dash:[8,6]});dot(ctx,...grid.point(...anchor),6.5,p.glow,p.ink,2.4);
    }else{
      const k=inverse?{a:q.u,b:q.v,u:q.a,v:q.b,dx:q.dy,dy:q.dx,slope}:q;
      secantView(ctx,p,grid,k,{ink,through:.72,r:5});
    }
    notation(ctx,p,[j?"ln":"exp","    m =",end?(j?frac(1,"x"):"x"):(j?frac("h","d"):frac("d","h"))],570,64+145*j,
      {size:32,width:298,height:88,ink});
    label(ctx,"≈ "+decimal(slope,5),570,129+145*j,{size:27,color:ink});
  }
  label(ctx,"x = √e ≈ 1,64872",571,349,{color:p.ink,size:25});
}
function secure({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["x =",pow("e","t"),"    x + d =",pow("e","t+h")],"x, x + d > 0"],
    [9,["h = ln(x + d) − ln x"],"d ≠ 0"],
    [17,[pow("e","t−ε"),"< x <",pow("e","t+ε")],"ε > 0"],
    [25,[pow("e","t−ε"),"< x + d <",pow("e","t+ε")],"für kleine |d|"],
    [33,["t − ε < t + h < t + ε"],"|h| < ε"]
  ],{size:33});
}
function limit({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[frac("ln(x + d) − ln x","d"),"=",frac("h","d")],"d → 0"],
    [8,[frac("d","h"),"=",frac([pow("e","t+h"),"−",pow("e","t")],"h"),"→",pow("e","t"),"= x"],"h → 0"],
    [16,[frac("h","d"),"→",frac(1,"x")],"x > 0"],
    [24,["(ln x)′ =",frac(1,"x")],"nur für x > 0"]
  ],{size:38});
}
function returnLake({ctx,p,m}){
  const t=m.at(track([0,Math.log(2)],[3,Math.log(2)],[7,-Math.log(2)],[10,-Math.log(2)])),u=f.value(t);
  lake(ctx,p,m.reduced?0:m.t,{at:t,axis:0,flow:.35});
  const bottom=rate.inverseSlope(u);
  for(const [i,v] of [u,bottom].entries()){
    const x=i?611:146,y=i?312:88;
    box(ctx,x-117,y-45,234,90,"#0a1f2eef",16,"#edcb90");
    label(ctx,i?"Steigung von ln":"Steigung von exp",x,y-14,{size:23,color:p.ink});
    label(ctx,decimal(v,4),x,y+17,{size:27,color:i?p.other:p.mark});
  }
}
sequence([
  {paint:opening,paper:"night",lines:[
    [0,"Am stillen See bekommt jeder Punkt der Leuchtspur ein Gegenüber. Die beiden Punkte liegen gleich weit von der Wasserlinie entfernt."],
    [8,"Oben folgen wir e hoch x. Zum Punkt null, eins gehört unten der Punkt eins, null. Die Koordinaten tauschen ihre Rollen."],
    [16,"Wo oben die Eins steht, lesen wir als Höhe e. Im Spiegel wird e zur Eingabe, die Eins zur Antwort."],
    [24,"Drehen wir das Koordinatennetz in seine gewohnte Lage. Die Wasserlinie ist die Diagonale mit der Gleichung y gleich x."],
    [33,"Das Spiegelbild ist der natürliche Logarithmus. Die Abkürzung ln bezeichnet den Logarithmus zur Basis e."]
  ]},
  {paint:rules,paper:"linen",lines:[
    [41,"Denke vom Ergebnis zurück. Welchen Exponenten t braucht die Basis e, um den positiven Wert y zu liefern? Genau das ist ln y."],
    [50,"Starte bei einer beliebigen reellen Zahl. Potenzieren mit der Basis e und anschließendes Logarithmieren führen zurück."],
    [58,"In der anderen Reihenfolge muss der Startwert positiv sein. Nur dann können wir seinen Logarithmus bilden."],
    [66,"Mit den Exponenten null und eins bekommen wir zwei markante Punkte ohne Rechnung mit gerundeten Zahlen."]
  ]},
  {paint:domains,paper:"meadow",lines:[
    [75,"Der obere Graph schneidet die senkrechte Achse bei eins. Der untere schneidet die waagerechte Achse bei eins."],
    [84,"Folge dem Exponenten nach links. Die positive Höhe der Exponentialfunktion nähert sich der waagerechten Achse."],
    [93,"Die gespiegelte Eingabe rückt auf der positiven Seite an null heran. Der Ausgabewert fällt immer weiter."],
    [103,"Kein endlicher Exponent liefert null. Deshalb ist ln null nicht definiert. Die y-Achse ist eine senkrechte Asymptote."],
    [112,"Auch negative Eingaben stehen dem reellen Logarithmus nicht zur Verfügung.","ln x → −∞ für x → 0 von rechts"]
  ]},
  {paint:reciprocal,paper:"tide",lines:[
    [119,"Jetzt spiegeln wir zwei nahe Punkte. Oben ist der waagerechte Schritt h. Die Höhe nimmt um d zu."],
    [127,"Unten wird d zur waagerechten Strecke und h zum Anstieg. Die beiden Sekantensteigungen sind Kehrwerte.","d/h · h/d = 1"],
    [136,"Die Dreiecke schrumpfen. Zu jedem Schritt ungleich null gibt es wegen des strengen Wachstums auch einen Höhenunterschied ungleich null."],
    [145,"Oben nähert sich die Sekantensteigung der Höhe x. Unten erwarten wir deshalb eins durch x."],
    [154,"Dafür muss jeder kleine Schritt unten auch oben klein werden. Diese Frage gehört zum Beweis."],
    [160,"Hier treffen die Tangenten schon die erwarteten Richtungen. Wir prüfen, warum wir ihnen trauen dürfen."]
  ]},
  {paint:secure,paper:"linen",lines:[
    [166,"Nenne die beiden positiven Eingaben des Logarithmus x und x plus d. Ihre zugehörigen Exponenten heißen t und t plus h."],
    [175,"Die Differenz der Logarithmen ist h. Wenn d gegen null geht, soll auch h gegen null gehen."],
    [183,"Lege zuerst einen beliebig engen Abstand ε um t fest. Da die Exponentialfunktion streng wächst, liegt x zwischen den beiden Randhöhen."],
    [191,"Beide Ränder haben positiven Abstand von x. Ist der Betrag von d kleiner als der kürzere Abstand, bleibt auch x plus d dazwischen."],
    [199,"Folglich ist der zugehörige Exponent weniger als ε von t entfernt. Damit haben wir gezeigt, dass h gegen null geht."]
  ]},
  {paint:limit,paper:"clay",lines:[
    [206,"Der Differenzenquotient des Logarithmus ist h durch d. Sein Kehrwert gehört zur Exponentialfunktion."],
    [214,"Deren Grenzwert kennen wir. Die Steigung von e hoch t ist e hoch t, also x."],
    [222,"Dieser Grenzwert ist positiv. Deshalb dürfen wir beim Übergang zum Grenzwert auch den Kehrwert nehmen."],
    [230,"So erhalten wir die Ableitung des natürlichen Logarithmus an jeder positiven Stelle."]
  ]},
  {paint:returnLake,paper:"night",lines:[
    [236,"Bei zwei hat der Logarithmus Steigung ein halb. Bei ein halb hat er Steigung zwei. Im Spiegel tauschen Anstieg und Schritt die Plätze.","(ln x)′ = 1/x   für x > 0"]
  ]}
],{cover:12});
