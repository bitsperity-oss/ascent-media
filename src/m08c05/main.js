import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series,riseRun } from "../../shared/math/view/chart.js";
import { beaker } from "../../shared/math/view/amount.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";
const y=x=>4+2*x;
const n=track([0,0],[3,0],[16,4,linear],[18,4],[24.5,6,linear]);
const source=plane([0,7],[0,18],[338,58,350,259]);
function begin({ctx,p,m}){
  const t=m.at(n);
  beaker(ctx,p,{x:147,y:319,w:140,capacity:18,unit:14,volume:y(t),markers:[0,4,8,12,16],parts:1,size:22});
  if(t>0&&t<6&&t!==4)line(ctx,[[147,0],[147,319-y(t)*14]],p.other,9);
  label(ctx,decimal(y(t),1)+" l",148,364,{size:31,color:p.ink});
  chart(ctx,p,source,{dy:4,dx:1,xTitle:"Zeit in min",yTitle:"Volumen in l",size:21});
  series(ctx,p,source,[[0,4],[t,y(t)]],{r:7,active:0});
  dot(ctx,...source.point(0,4),9,p.mark,p.ink,2.4);
}
const width=track([0,1],[9,1],[16,2],[22,2],[29,4],[37,4],[42,2]);
const start=track([0,0],[31,0],[37,1],[43,2]);
function steps({ctx,p,m}){
  const g=plane([0,6],[0,18],[80,57,394,258]);
  const a=m.at(start),d=m.at(width),b=a+d;
  chart(ctx,p,g,{dy:4,xTitle:"Zeit in min",yTitle:"Volumen in l",size:21});
  riseRun(ctx,p,g,[a,y(a)],[b,y(b)],{labels:false});
  series(ctx,p,g,[[0,4],[6,16]],{marks:[[a,y(a)],[b,y(b)]]});
  dot(ctx,...g.point(0,4),8,p.mark,p.ink,2);
  const x=613;
  const still=Math.abs(Math.round(d)-d)<1e-8;
  box(ctx,503,79,222,239,p.soft,12);
  for(const [i,t] of ["ΔV","Δt"].entries()){
    const s=i?d:d*2;
    label(ctx,still&&m.t>=6?decimal(s)+(i?" min":" l"):t,x,121+i*72,{size:27,color:p.ink});
  }
  line(ctx,[[528,157],[697,157]],p.ink,2.3);
  group(ctx,{opacity:m.range(4,8)},()=>label(ctx,"2 l/min",x,263,{color:p.mark,size:34,weight:600}));
}
const w=track([0,336],[7,336],[16,579],[21,579],[26,462]);
function scale({ctx,p,m}){
  const g=plane([0,6],[0,18],[85,54,m.at(w),224]);
  const seconds=m.t>=26;
  chart(ctx,p,g,{dy:4,xTitle:"",yTitle:"Volumen in l",size:21,
    xLabel:t=>String((seconds?60:1)*t)});
  riseRun(ctx,p,g,[1,6],[3,10],{run:seconds?"120 s":"2 min",rise:"4 l",size:23});
  series(ctx,p,g,[[0,4],[6,16]],{marks:[[1,6],[3,10]]});
  dot(ctx,...g.point(0,4),9,p.mark,p.ink,2.4);
  label(ctx,seconds?"Sekunden":"Minuten",g.x(6)+22,329,{size:20,color:p.ink,align:"right"});
  label(ctx,seconds?"4 l / 120 s = 1/30 l/s":"4 l / 2 min = 2 l/min",380,366,{size:31,color:p.mark});
}
function equation({ctx,p,m}){
  const g=plane([0,6],[0,20],[72,70,378,250]);
  const k=m.t<17?2:m.t<24?0:-.5;
  const f=t=>4+k*t;
  chart(ctx,p,g,{dy:4,xTitle:"x in min",yTitle:"y in l",size:22});
  series(ctx,p,g,[[0,4],[6,f(6)]],{marks:[]});
  dot(ctx,...g.point(0,4),9,p.mark,p.ink,2.5);
  label(ctx,"y = m · x + b",607,87,{color:p.ink,size:36,face:"Fraunces"});
  label(ctx,"m = "+decimal(k)+" l/min",607,166,{color:p.other,size:30});
  label(ctx,"b = 4 l",607,229,{color:p.mark,size:31});
  label(ctx,k>0?"steigend":k<0?"fallend":"konstant",607,309,{size:31,color:p.ink});
}
sequence([
 {paper:"tide",paint:begin,lines:[
  [0,"Im Becken sind schon vier Liter. Genau dort beginnt der Graph auf der senkrechten Achse."],
  [7,"Die Pumpe liefert jetzt zwei Liter pro Minute. Das Becken steht auf einer festen Skala, die Zeit läuft nach rechts."],
  [16,"Der Punkt erreicht bei vier Minuten zwölf Liter. Vier davon waren schon am Anfang da."],
  [25,"Nach sechs Minuten sehen wir sechzehn Liter. Woran erkennen wir die zwei Liter pro Minute direkt in der Zeichnung?"]
 ]},
 {paper:"linen",paint:steps,lines:[
  [34,"Vom Anfangspunkt gehen wir eine Minute nach rechts und zwei Liter nach oben. Das ist ein Steigungsdreieck."],
  [42,"Das Zeichen Δ steht vor einer Größe für die Änderung. Wir teilen die Höhenänderung durch die Zeitänderung.","m = ΔV / Δt"],
  [51,"Verdopple die Zeitspanne. Auch der Zuwachs verdoppelt sich. Vier geteilt durch zwei ist wieder zwei."],
  [59,"Bei einer größeren Treppe zeigt sich dasselbe. Solange wir den gleichen Faktor oben und unten verwenden, kürzt er sich."],
  [67,"Das Dreieck darf sogar weiter rechts beginnen. In zwei gleich langen Zeitabschnitten steigt diese Gerade immer gleich weit."],
  [75,"Der markierte Anfangspunkt bleibt, wo er war. Seine Höhe ist unabhängig von der Wahl des Dreiecks."]
 ]},
 {paper:"meadow",paint:scale,lines:[
  [82,"Hier nehmen wir vier Liter in zwei Minuten. Lass uns die Abstände auf der waagerechten Achse ändern."],
  [91,"Die Gerade sieht flacher aus. In der Rechnung sind es weiterhin vier Liter in zwei Minuten. Der Zeichenmaßstab hat sich geändert."],
  [101,"Eine andere Frage ist die Wahl der Einheit. Wie lang sind zwei Minuten in Sekunden?"],
  [109,"Auf der Zeitachse stehen nun Sekunden. Die Rate hat eine andere Maßzahl. In sechzig Sekunden kommt sechzigmal ein Dreißigstel Liter hinzu.","1/30 l/s = 2 l/min"]
 ]},
 {paper:"tide",paint:equation,lines:[
  [119,"Allgemein schreiben wir y gleich m mal x plus b. Für zwei verschiedene Eingaben berechnen wir m aus den Differenzen.","m = (y₂ − y₁) / (x₂ − x₁)"],
  [128,"Bei x gleich null fällt der erste Term weg. Dann ist y gleich b. Hier sind das vier Liter.","y(0) = b"],
  [136,"Bei Steigung null bleibt der Bestand gleich. Die Gerade ist waagerecht."],
  [143,"Bei einem Abfluss von einem halben Liter je Minute ist die Steigung negativ. Die Gerade fällt. Ihr Anfangswert bleibt vier."]
 ]}
],{cover:56});
