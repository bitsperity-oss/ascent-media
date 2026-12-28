import { sequence } from "../../shared/math/stage/sequence.js";
import { lakeStaves } from "../../shared/math/scenes/lake-staves.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { signed } from "../../shared/math/view/walk.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";

const surface=lakeStaves(),ink="#133636",cream="#fff4cf";
function backwards({ctx,m}){
  const t=m.t,h=m.range(10.45,13.65)+2*m.range(18.4,22.6)-3*m.range(26.3,31.4)
    -m.range(39.25,42.15)-2*m.range(48.3,54.8);
  surface(ctx,-2*h,m.reduced?0:t);
  box(ctx,260,70,453,258,ink,18,cream);
  label(ctx,"−2 cm pro Stunde",486,119,{color:cream,size:38});
  line(ctx,[[302,159],[670,159]],cream,2.1);
  const fixed=Number.isInteger(h);
  const title=fixed?h===0?"jetzt":h>0?"in "+h+(h===1?" Stunde":" Stunden"):
    "vor "+(-h)+(h===-1?" Stunde":" Stunden"):t<25?"später":"früher";
  label(ctx,title,486,202,{size:35,color:cream});
  label(ctx,fixed?signed(-2*h)+" cm":"…",486,273,{size:53,color:"#ffd170"});
}
function products({ctx,m}){
  const n=7,w=82,a=186,b=725;
  box(ctx,17,32,726,336,ink,14);
  label(ctx,"Zeit und Pegel relativ zu jetzt",380,79,{size:35,color:cream,max:653});
  line(ctx,[[40,126],[720,126]],cream,2.2);
  for(const [t,y] of [["Stunden",173],["cm",271]])label(ctx,t,95,y,{size:30,color:cream});
  for(let i=0;i<n;i++){
    const h=i-3,x=a+(b-a-w)*(i/6)+w/2;
    const u=h>0?1:m.stagger(3-i,4.35,3.54,.7);
    label(ctx,signed(h),x,173,{size:33,color:cream});
    if(h===0)box(ctx,x-32,140,64,178,null,10,"#ffc970");
    group(ctx,{opacity:u},()=>label(ctx,signed(-2*h),x,271,{size:34,color:"#ffcf7e"}));
    if(i>0)line(ctx,[[x-38,147],[x-38,304]],"#fff6dc6b",1.5);
  }
}
function law({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,"(3 + (−3)) · (−2) = 0","Summe null"],
    [10,"3 · (−2) + (−3) · (−2) = 0","verteilen"],
    [20,"−6 + (−3) · (−2) = 0","einsetzen"],
    [29,"(−3) · (−2) = 6","ausgleichen"]
  ],{size:44,span:.97});
}
function returnToLake({ctx,m}){
  surface(ctx,6,m.reduced?0:m.t);
  box(ctx,256,123,448,154,ink,16,cream);
  label(ctx,"vor drei Stunden",480,167,{size:36,color:cream});
  label(ctx,"6 cm höher",480,232,{size:48,color:"#ffcf7e"});
}
sequence([
  {paint:backwards,paper:"night",lines:[
    [0,"Wir setzen die Null genau an den Wasserspiegel von jetzt. Der Pegel fällt seit Stunden gleichmäßig um zwei Zentimeter pro Stunde."],
    [9,"Eine Stunde später ist der Pegel zwei Zentimeter tiefer. Die Änderung pro Stunde schreiben wir als minus zwei.","1 · (−2) = −2"],
    [17,"Nach drei Stunden steht er sechs Zentimeter tiefer. Dreimal dieselbe Änderung, also dreimal minus zwei.","3 · (−2) = −6"],
    [25,"Zurück zur Messung von jetzt. Keine Zeit vergangen, kein Höhenunterschied. Null Stunden, null Zentimeter.","0 · (−2) = 0"],
    [34,"Jetzt schau eine Stunde in die Vergangenheit. Dafür schreiben wir minus eine Stunde. Damals stand das Wasser höher.","(−1) · (−2) = 2"],
    [45,"Drei Stunden zurück bedeutet minus drei. Für jede Stunde zurück gewinnen wir zwei Zentimeter Höhe. Wie hoch stand das Wasser?","(−3) · (−2) = ?"],
    [55,"Damals stand das Wasser sechs Zentimeter höher. Die negative Zeitangabe weist zurück. Die negative Rate steht für das Sinken.","(−3 h) · (−2 cm/h) = 6 cm"]
  ]},
  {paint:products,paper:"night",lines:[
    [65,"Lies die Tabelle von rechts nach links. Oben geht es je eine Stunde zurück, unten zwei Zentimeter hinauf.","−6, −4, −2, 0, …"],
    [75,"Das Muster geht über null hinaus. Warum darf sich die Regel gerade an der Null nicht ändern?","0, 2, 4, 6"]
  ]},
  {paint:law,paper:"linen",lines:[
    [86,"Drei und minus drei ergeben null. Multiplizieren wir ihre Summe mit minus zwei, muss das Ergebnis null bleiben."],
    [96,"Das Verteilungsgesetz soll weiter gelten. Multipliziere jeden Summanden einzeln mit minus zwei und addiere die Produkte."],
    [106,"Das erste Produkt kennen wir. Dreimal minus zwei ist minus sechs. Was muss dazu, damit die Summe null wird?"],
    [115,"Nur plus sechs gleicht minus sechs aus. Deshalb muss das zweite Produkt plus sechs sein.","(−3) · (−2) = 6"],
    [123,"Drei und zwei kannst du durch beliebige positive Zahlen ersetzen. Wechselt ein Faktor sein Vorzeichen, so auch das Produkt."]
  ]},
  {paint:returnToLake,paper:"night",lines:[
    [133,"Probe am See. Von sechs Zentimetern über null geht es in drei Stunden sechs Zentimeter abwärts. Wir treffen die Nullmarke.","6 + 3 · (−2) = 0"]
  ]}
],{cover:61});
