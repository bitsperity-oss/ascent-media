import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { powerCup } from "../../shared/math/models/power-cup.js";
import { turningBench } from "../../shared/math/scenes/turning-bench.js";
import { axial,axisThrough,diskStack } from "../../shared/math/view/axial.js";
import { turned,clay } from "../../shared/math/view/turned.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { dot,line,label,arrow,group,polygon } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { frac,pow,parens,notation,sub } from "../../shared/math/view/notation.js";

const pi=Math.PI,tau=2*pi,bench=turningBench(),cup=powerCup(4,2,1);
const layer=meshLayer([],1.4),light=clay([123,237,204]),brass=clay([255,188,77]);
const height=decimalTrack(2,[0,2.7],[9,4],[13,4],[22,2],[28,2]);
const shop=({ctx,m})=>bench.draw(ctx,cup,{turn:m.at(track([0,0],[28,25,linear])),z:m.at(height)});
function outline(ctx,p,c){
  for(const a of [0,pi])line(ctx,c.trace(cup,a),p.ink,2.3,[7,6]);
}
function turn({ctx,p,m}){
  const k=m.range(1,11),s=m.range(15,27),h=m.range(3,10);
  const c=axial({length:4,roll:k*pi/2,scale:63-10*Math.sin(k*pi),pitch:.36-.1*k,center:[210+170*k,199]});
  layer(ctx,c,mesh=>turned(mesh,cup,{start:pi,sweep:tau*(1-h+s),material:light,rings:1}));
  axisThrough(ctx,p,c,{offset:[-21*(1-k),-23*k],after:.7});
  if(h>0){
    const arm=c.trace(cup,pi+tau*s);
    group(ctx,{opacity:h},()=>{
      polygon(ctx,[c.at(4),...arm],p.mark+"4d");
      line(ctx,arm,p.mark,4.6);
      line(ctx,[c.at(4),arm.at(-1)],p.mark,3.8);
      dot(ctx,...arm.at(-1),7,p.mark,p.paper,2.5);
    });
  }
  if(k===1){
    const q=c.at(2,1);line(ctx,[c.at(2),q],p.ink,3.8);dot(ctx,...q,5.5,p.ink,p.paper,1.8);
    label(ctx,"r(2) = 1",q[0]-80,q[1]-31,{size:26,color:p.ink});
    label(ctx,"r(x) = x / 2",380,369,{color:p.mark,size:29});
  }
}
function section({ctx,p,m}){
  const a=pi*.05+tau*.975*m.range(0,8),angle=m.t<8?a:tau;
  const z=m.at(track([0,2],[14,2],[21,4],[28,4],[34,2])),r=cup.radius(z),s=cup.section(z);
  const c=axial({length:4,scale:60,pitch:.32,center:[179,190]});
  outline(ctx,p,c);
  const A=c.ring(z,r,pi,pi+angle);
  const spoke=(q,points)=>{
    polygon(ctx,[q,...points],p.other+"96",p.other,2.3);
    line(ctx,[q,points.at(-1)],p.mark,4.4);
    dot(ctx,...q,5.8,p.ink,p.paper,1.9);dot(ctx,...points.at(-1),6,p.mark,p.paper,2);
  };
  spoke(c.at(z),A);
  axisThrough(ctx,p,c);
  const center=[561,193],u=61;
  line(ctx,[[372,37],[372,365]],p.grid,2);
  for(const i of [1,2])dot(ctx,...center,i*u,null,p.grid,2);
  spoke(center,Array.from({length:100},(_,i)=>[561+r*u*Math.cos(i*angle/99),193+r*u*Math.sin(i*angle/99)]));
  label(ctx,(z===+z.toFixed(2)?"x = ":"x ≈ ")+decimal(z,2)+" cm",176,359,{size:28,color:p.ink});
  label(ctx,(r===+r.toFixed(2)?"r = ":"r ≈ ")+decimal(r,2)+" cm",561,36,{size:27,color:p.mark});
  notation(ctx,p,["A",angle===tau?(r===1||r===2?"=":"≈"):"→",r===1?"π":decimal(s.area/pi,2)+"π",pow("cm",2)],561,359,{size:30,width:328,ink:p.other});
}
function slice({ctx,p,m}){
  const width=m.at(track([0,1],[9,1],[17,.25],[27,.25],[32,.5]));
  const c=axial({length:4,scale:73,pitch:.19,center:[377,177]});
  // While the width moves continuously this one cylinder is not snapped
  // to a partition. Its left radius stays fixed at one.
  const part={a:2,b:2+width,r:cup.radius(2),i:0};
  layer(ctx,c,mesh=>diskStack(mesh,{slices:[part]},{paint:()=>brass}));
  axisThrough(ctx,p,c);
  outline(ctx,p,c);
  const [a,y]=c.at(2),[b]=c.at(part.b);
  for(const x of [a,b])line(ctx,[[x,y],[x,295]],p.ink,1.4,[4,5]);
  line(ctx,[[a,294],[b,294]],p.ink,2);
  arrow(ctx,[a-30,294],[a,294],p.ink,2.5);arrow(ctx,[b+30,294],[b,294],p.ink,2.5);
  label(ctx,(width===+width.toFixed(2)?"Δx = ":"Δx ≈ ")+decimal(width,2)+" cm",(a+b)/2,323,{color:p.ink,size:25});
  line(ctx,[c.at(2),c.at(2,1)],p.ink,4.3);
  label(ctx,"r = 1 cm",a-90,y-87,{size:24,color:p.ink});
  notation(ctx,p,[sub("V","Zyl."),width===+width.toFixed(2)?"=":"≈",width===1?"π":decimal(width,2)+"π",pow("cm",3)],380,370,{size:29,ink:p.mark});
}
const sums=new Map();
for(const n of [4,8,16,32,64])sums.set(n,[cup.disks(n),cup.disks(n,1)]);
function stacks({ctx,p,m}){
  const n=m.t<30?4:m.t<38?8:m.t<44?16:m.t<50?32:64;
  const pair=sums.get(n),left=m.range(0,6),right=m.range(12,18);
  const k=1-m.range(19,23);
  const c=axial({length:4,scale:64,pitch:.26,center:[380-196*(1-k),182]});
  function stack(c,sum,reveal,title,high=false){
    layer(ctx,c,mesh=>diskStack(mesh,sum,{select:s=>s.i<Math.ceil(reveal*n),columns:n>16?32:58,
      paint:high?s=>s.i%2?brass:clay([202,124,59]):undefined}));
    outline(ctx,p,c);axisThrough(ctx,p,c,{after:.78});
    label(ctx,title,c.at(2)[0],29,{size:27,color:high?p.mark:p.other});
    if(reveal===1)label(ctx,"≈ "+decimal(sum.total,3)+" cm³",c.at(2)[0],332,{size:27,color:p.ink});
  }
  if(m.t<12||m.t>=22)group(ctx,{opacity:m.t<12?1:m.range(23,24)},()=>stack(c,pair[0],left,"Linker Rand"));
  if(m.t>=12)stack(axial({length:4,scale:64,pitch:.26,center:[380+196*(1-k),182]}),pair[1],right,"Rechter Rand",true);
  label(ctx,"n = "+n+"    ·    Δx = "+decimal(4/n,4)+" cm",380,377,{color:p.ink,size:24});
}
function rule({ctx,p,m}){
  notation(ctx,p,["A(x) = π",pow("r(x)",2)],380,53,{size:43,ink:p.other});
  const i=sub("x","i");
  group(ctx,{opacity:m.range(1,3)},()=>notation(ctx,p,["V ≈",sub("Σ","i"),"π",pow(["r",parens(i)],2),"· Δx"],380,164,{size:44}));
  group(ctx,{opacity:m.range(10,12)},()=>integralLine(ctx,p,["V =",integral("a","b",["π",pow("r(x)",2)],"x",p.mark)],380,301,{size:46}));
}
function exact({ctx,p,m}){
  integralLine(ctx,p,["V =",integral(0,4,["π",pow(parens(frac("x",2)),2)],"x",p.other)],380,73,{size:38,height:126});
  group(ctx,{opacity:m.range(7,9)},()=>integralLine(ctx,p,["=",frac("π",4),evaluateAt(0,4,frac(pow("x",3),3),p.mark)],380,209,{size:39,height:127}));
  group(ctx,{opacity:m.range(15,17)},()=>notation(ctx,p,["=",frac("16π",3),pow("cm",3),"≈ 16,76",pow("cm",3)],380,341,{size:37}));
}
sequence([
  {paint:shop,paper:"dusk",lines:[
    [0,"Was passt in die Schale? Wir nehmen den Kegel als Probe. Wir können sein Volumen schon berechnen und werden es auf einem neuen Weg wiederfinden."],
    [9,"Die innere Höhe misst vier Zentimeter. Oben ist der Radius zwei Zentimeter lang. Das Holz bleibt draußen."],
    [18,"Auf halber Höhe ist der Radius halb so groß. Im geraden Kegel wachsen Höhe und Radius proportional. Wir setzen alle Längen in Zentimetern ein."]
  ]},
  {paint:turn,paper:"night",lines:[
    [28,"Nimm den freien Raum als Körper aus Licht aus der Schale heraus. Kippe die Achse nach rechts. Die Entfernung vom Boden heißt weiterhin x."],
    [39,"Ein Längsschnitt zeigt ein Dreieck über der Achse. Die schräge Seite des Dreiecks ist das Profil. Sein Abstand zur Achse ist der Radius."],
    [48,"Dreht sich die ganze Dreiecksfläche einmal um die Achse, dann füllt sie den Kegel. Eine einzelne schräge Linie würde nur die Mantelfläche zeichnen."]
  ]},
  {paint:section,paper:"linen",lines:[
    [59,"Bei x = 2 überstreicht die Strecke eine Kreisscheibe. Links siehst du den Schnitt schräg, rechts blickst du entlang der Achse darauf."],
    [68,"An dieser Stelle ist der Radius eins. Die Kreisfläche beträgt π Quadratzentimeter. Die Dicke der idealen Schnittfläche ist null."],
    [77,"Wandern wir zur Öffnung. Ein doppelter Radius vervierfacht die Fläche. Volumen aus Radien allein zu summieren würde genau diesen Effekt verlieren."],
    [87,"Jeder Schnitt steht senkrecht zur x-Achse. Vom kreisförmigen Querschnitt merken wir uns seine Fläche als Funktion von x.","A(x) = π · r(x)²"]
  ]},
  {paint:slice,paper:"meadow",lines:[
    [96,"Gib der Scheibe bei x = 2 die Dicke eins. Bei festem Radius entsteht ein Zylinder. Zwischen ihm und der Kegelwand bleibt eine Lücke."],
    [105,"Wir machen den Streifen schmaler. Mit einem Viertel der Dicke bleibt ein Viertel des Zylindervolumens."],
    [114,"Die Einheiten helfen. Aus Fläche mal Dicke wird ein Volumen. Die kleine Änderung des echten Radius im Streifen vernachlässigen wir zunächst.","cm² · cm = cm³"],
    [123,"Wenn wir noch andere Streifen betrachten, brauchen wir jedes Mal ihren eigenen Radius. Nur die Dicke soll für alle gleich sein."]
  ]},
  {paint:stacks,paper:"night",lines:[
    [132,"Vier Abschnitte, vier linke Randwerte. Der erste ist null. Deswegen siehst du nur drei Zylinder. Zusammen bilden sie eine untere Schranke."],
    [144,"Jetzt greifen wir jeweils den rechten Rand. Der Radius ist dort am größten. Die goldenen Zylinder füllen den Kegel vollständig und stehen über."],
    [154,"Was auch immer der genaue Wert ist, er liegt dazwischen. Die gestrichelten Kanten sind das Profil des Kegels."],
    [162,"Halbiere die Dicke. Die meisten Terme in den beiden Summen sind gleich. Beim Abziehen bleiben nur der letzte und der erste Querschnitt, jeweils mal Δx."],
    [171,"Die Differenz der Summen ist hier also 4π mal Δx. Bei immer feinerer Teilung schrumpft sie gegen null. Beide Treppen erzwingen dasselbe Volumen."],
    [182,"Bei einem fallenden Profil würden die Seiten tauschen. Wechselt die Richtung, nimm im jeweiligen Abschnitt die kleinste und die größte Kreisfläche."]
  ]},
  {paint:rule,paper:"linen",lines:[
    [192,"Verallgemeinere. Die Fläche zwischen einem stetigen, nichtnegativen Radiusprofil und der Achse rotiert von a bis b. Pro Abschnitt wählen wir eine Stelle xᵢ."],
    [202,"Die Summe der kleinen Zylindervolumina ist eine Riemannsumme. Im Grenzübergang wird sie zum Integral der Querschnittsfläche."],
    [212,"Auf dem geschlossenen Intervall schwankt die stetige Flächenfunktion in allen hinreichend kurzen Abschnitten beliebig wenig. Jede Wahl der Stellen liefert daher denselben Grenzwert."]
  ]},
  {paint:exact,paper:"tide",lines:[
    [223,"Setzen wir für den Kegel x durch zwei ein. Das Quadrat erfasst den ganzen Bruch."],
    [230,"Ein Viertel und π sind konstant. Eine Stammfunktion von x² ist x³ durch drei. Setze vier und null ein und subtrahiere."],
    [238,"Wir erhalten sechzehn Drittel π Kubikzentimeter. Der Wert liegt tatsächlich zwischen den beiden Treppensummen."]
  ]},
  {paint:({ctx,m})=>bench.draw(ctx,cup,{turn:m.at(track([0,0],[16,8])),z:4*m.range(0,9)}),paper:"dusk",lines:[
    [247,"Die Gegenprobe mit der alten Kegelformel ergibt ein Drittel der Grundfläche 4π mal vier Zentimeter. Es ist derselbe Wert.","V = 16π/3 cm³"],
    [255,"Jetzt darf sich die Wand krümmen. Welche Größe musst du kennen, um auch eine ungewöhnlich geformte Schale zu vermessen?"]
  ]}
],{cover:170});
