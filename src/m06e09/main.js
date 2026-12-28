import { sequence } from "../../shared/math/stage/sequence.js";
import { readingWindow } from "../../shared/math/models/reading-window.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { placeText } from "../../shared/math/models/decimal-lens.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { wood } from "../../shared/math/material/wood.js";
import { layer } from "../../shared/math/view/surface.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";

const table=forestTable(),rule=brassRule(1,3,{width:614,minor:10});
const {band,read}=readingWindow(2);
const ink="#11352e",cream="#fff4cc";
function plaque(ctx,text,x,y,w){
  box(ctx,x-w/2,y-22,w,44,ink,8);
  label(ctx,text,x,y,{size:31,max:w-15,weight:580,color:cream});
}
function ruler({ctx,p,m,index}){
  table(ctx);
  const x=v=>380+rule.x(v.number());
  const a=x(band.lo),b=x(band.hi);
  const from=200-51*m.range(18,21)+m.range(27,27.8)+99*m.range(36,41)+m.range(46,46.8)
    -50*m.range(54,58)-44*m.range(63.6,67.2);
  const cm=Math.round(from),fine=m.t>=72;
  const mm=cm*10+Math.round(939*m.range(72,77));
  const v=new Q(mm,1000);
  const reading=read(v);
  plaque(ctx,"Länge "+(fine?placeText(mm,3):placeText(cm))+" m     →     Anzeige "+reading+" m",380,28,586);
  rule.paint(ctx,380,184,v.number());
  const range=index>=6;
  if(range){
    line(ctx,[[a,293],[b,293]],cream,10);
    for(const [u,value,text] of [[a,band.lo,"1,50 m"],[b,band.hi,"2,50 m"]]){
      line(ctx,[[u,199],[u,287]],ink,4.7);
      line(ctx,[[u,200],[u,287]],cream,2.4,[4,6]);
      dot(ctx,u,293,12,band.has(value)?cream:ink,cream,4);
      plaque(ctx,text,u,355,182);
    }
  }else{
    const caption=["auf ganze Meter gerundet","nächste ganze Zahl","knapp unter der Mitte",
      "bei Gleichstand aufwärts","noch unter der oberen Mitte","genau auf der oberen Mitte"][index];
    plaque(ctx,caption,380,320,564);
  }
}
const plank=layer(300,56,g=>wood(g,300,56,248),1.5);
function boards({ctx,m}){
  table(ctx);
  const x=75,s=152.5;
  box(ctx,35,15,690,366,ink,12);
  for(let i=0;i<5;i++){
    const u=x+i*s;
    line(ctx,[[u,64],[u,296]],"#c6deba99",2.5,[4,6]);
    label(ctx,i+" m",u,43,{size:30,color:cream,weight:560});
  }
  const exact=156/100;
  const before=read(new Q(156,100)).number();
  const after=read(new Q(312,100)).number();
  for(let i=0;i<2;i++){
    const a=x+i*exact*s;
    ctx.drawImage(plank,a,102,exact*s,56);
    box(ctx,a,102,exact*s,56,"#fbd99d4e",1,"#61321c");
    label(ctx,"1,56 m",a+exact*s/2,130,{size:32,color:"#301904",weight:650});
  }
  const grow=m.range(8,12.5);
  for(let i=0;i<2;i++){
    const w=s*(exact+(before-exact)*grow),a=x+i*w;
    box(ctx,a,215,w,53,"#ffdf95",3,ink);
    label(ctx,grow===1?"2 m":grow===0?"1,56 m":"…",a+w/2,242,{size:32,color:ink,weight:610});
  }
  if(m.t>=18){
    const u=x+2*exact*s;
    line(ctx,[[x,172],[u,172]],cream,4);
    dot(ctx,u,172,7,cream,ink,2);
  }
  const text=m.t<8?"zwei Bretter, je 1,56 m":m.t<18?"einzeln gerundet":m.t<27?
    "erst addiert · 3,12 m":"oben "+after+" m gerundet, unten "+2*before+" m";
  label(ctx,text,380,333,{size:34,color:cream,max:606,weight:580});
}
sequence([{paint:ruler,paper:"linen",lines:[
  [0,"Ein Schild zeigt zwei Meter an. Die Länge ist auf ganze Meter gerundet. Könnte das Brett auch kürzer als zwei Meter sein?"],
  [9,"Beim Runden nimmt man hier die nächstgelegene ganze Meterzahl. Bei genau gleichem Abstand runden wir für positive Längen auf."],
  [18,"Die Mitte zwischen eins und zwei liegt bei 1,50 Metern. Halte einen Zentimeter davor. 1,49 liegt näher bei eins."],
  [27,"Bei 1,50 Metern ist der Abstand zu eins und zu zwei gleich. Jetzt springt die Anzeige auf zwei. Diese Grenze gehört dazu."],
  [36,"Auf der rechten Seite erscheint auch bei 2,49 Metern noch eine Zwei. Was passiert einen Zentimeter weiter?"],
  [45,"Bei 2,50 Metern ist der Abstand zu zwei und drei gleich. Nach unserer Regel runden wir auf drei. Diese Grenze gehört nicht mehr dazu."],
  [54,"Der volle Punkt zählt mit, der leere bleibt draußen. Alle Werte dazwischen liefern dieselbe Anzeige von zwei Metern.","1,50 m ≤ Länge < 2,50 m"],
  [63,"Auch 1,56 Meter gehören dazu. Für das Regal wären sie zu wenig. Die gerundete Angabe garantiert keine zwei Meter."],
  [72,"Und nach oben? Selbst 2,499 Meter passen. Es gibt keine größte passende Länge. Du kommst beliebig nah an 2,50 Meter heran."]
]},{paint:boards,paper:"linen",lines:[
  [81,"Wir legen zwei Bretter von je 1,56 Metern ohne Lücke hintereinander. Wie lang sind sie zusammen, auf ganze Meter gerundet?"],
  [89,"Unten runden wir zu früh. Aus jedem Brett werden auf dem Papier zwei Meter. Zusammen wären das vier.","2 m + 2 m = 4 m"],
  [99,"Oben zählen wir zuerst die tatsächlichen Längen zusammen. Das ergibt 3,12 Meter. Runde erst jetzt.","1,56 m + 1,56 m = 3,12 m"],
  [108,"Gerundet sind das drei Meter. Die beiden Wege unterscheiden sich um einen ganzen Meter. Runde das Ergebnis erst am Ende.","3,12 m ≈ 3 m"]
]}],{cover:56});
