import { sequence } from "../../shared/math/stage/sequence.js";
import { lids } from "../../shared/math/material/lids.js";
import { firstPair } from "../../shared/math/models/forecast.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { line,group,dot,label,arrow,box } from "../../shared/math/view/draw.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { curve,decimal } from "../../shared/math/view/plot.js";

const show=lids(),f=firstPair(6,9);
const rows=[["Tag 0",6],["Tag 1",9],["Tag 2","13,4 ± 0,2"]];
function open({ctx,m}){
  show(ctx,rows,{open:[m.range(0,4),m.range(7,11),0]});
}
function difference({ctx,p,m,index}){
  const times=[6,9,f.linearNext.number()];
  for(let i=0;i<3;i++){
    const x=130+i*250;
    label(ctx,"Tag "+i,x,57,{color:p.ink,size:27});
    if(i>0){
      const u=i===1?m.range(0,3):m.range(10,14);
      arrow(ctx,[x-180,151],[x-180+110*u,151],p.other,4,13);
      group(ctx,{opacity:u},()=>label(ctx,"+ 3",x-125,113,{size:31,color:p.other}));
    }
    group(ctx,{opacity:i===2?m.range(12,14):1},()=>{
      box(ctx,x-62,100,124,104,p.soft,22,p.ink);
      label(ctx,times[i],x,152,{size:48,color:p.ink});
    });
  }
  notation(ctx,p,index<2?"L(t) = 6 + 3t":["L(t) = a +",parens("b − a"),"t"],380,299,{size:44});
}
function factor({ctx,p,m,index}){
  for(const [i,y] of [6,9,f.geometricNext.number()].entries()){
    const x=147+234*i;
    const h=y*14;
    const u=i===2?m.range(10,13):1;
    group(ctx,{opacity:u},()=>{
      box(ctx,x-62,258-h*u,124,h*u,p.other,4);
      label(ctx,decimal(y),x,231,{size:33,color:p.paper});
      label(ctx,i,x,285,{size:25,color:p.ink});
    });
    if(i<2)group(ctx,{opacity:i?u*m.range(8,10):m.range(0,3)},()=>{
      label(ctx,"· 1,5",x+115,118-i*53,{size:30,color:p.mark});
      arrow(ctx,[x+41,140-i*53],[x+164,140-i*53],p.mark,3,12);
    });
  }
  notation(ctx,p,index<2?["E(t) = 6 ·",pow("1,5","t")]:["E(t) = a ·",pow(parens(frac("b","a")),"t")],380,349,{size:35,height:86});
}
function forecasts({ctx,p,m,index}){
  const g=plane([0,2],[0,15],[84,59,405,249]);
  chart(ctx,p,g,{dx:1,dy:3,yTitle:"Fläche in cm²",xTitle:"Tag"});
  const end=1+m.range(9,15);
  for(const [i,fn] of [f.linear,f.geometric].entries()){
    const ink=i?p.mark:p.other;
    curve(ctx,g,fn,ink,{start:0,end,dash:i?[9,7]:[],width:4});
    if(end===2)dot(ctx,...g.point(2,fn(2)),7,ink,p.paper,2);
    label(ctx,i?"Faktor":"Differenz",621,85+135*i,{size:26,color:ink});
    if(index>=1)label(ctx,decimal(fn(2))+" cm²",621,133+135*i,{size:33,color:p.ink});
  }
  for(const x of [0,1])dot(ctx,...g.point(x,f.linear(x)),9,p.glow,p.ink,2.4);
}
function reveal({ctx,m}){
  show(ctx,rows,{open:[1,1,m.range(1,4)]});
}
function verdict({ctx,p,m,index}){
  const X=x=>85+(x-11.5)*229;
  line(ctx,[[X(11.5),257],[X(14),257]],p.ink,3.8);
  for(const v of [11.5,12,12.5,13,13.5,14]){
    line(ctx,[[X(v),249],[X(v),266]],p.ink,2);
    label(ctx,decimal(v),X(v),293,{size:26,color:p.ink});
  }
  box(ctx,X(13.2),133,X(.4)-X(0),126,p.other+"36",0,p.other);
  label(ctx,"13,2 bis 13,6",X(13.4),86,{size:27,color:p.ink});
  for(const [i,v] of [12,13.5].entries()){
    const x=X(v),c=i?p.mark:p.other;
    group(ctx,{opacity:m.stagger(i,7,0,1.3)},()=>{
      label(ctx,i?"E":"L",x,165,{color:c,size:36,halo:p.paper});
      arrow(ctx,[x,193],[x,244],c,4,12);
      dot(ctx,x,257,8,c,p.paper,2);
    });
  }
  label(ctx,index>=2?"Prüfung für Tag 2":"Fläche in cm²",380,363,{size:29,color:p.ink});
}
sequence([
 {paint:open,lines:[
   [0,"Für die Methode nehmen wir eine zweite Kultur. Wir beginnen an Tag null mit sechs Quadratzentimetern bedeckter Fläche."],
   [9,"Genau einen Tag später sind es neun. Beide Startwerte behandeln wir in dieser Rechnung als exakt."],
   [19,"Die Messung von Tag zwei bleibt verdeckt. Zuerst legen wir die Regeln fest. Sonst könnten wir sie im Nachhinein bequem passend wählen."]
 ]},
 {paper:"meadow",paint:difference,lines:[
   [30,"Die erste Regel verlangt jeden Tag denselben Zuwachs. Ziehe dazu den Startwert vom zweiten Wert ab.","9 − 6 = 3 cm² in einem Tag"],
   [40,"Addiere drei auch im zweiten Schritt. Die lineare Vorhersage für Tag zwei ist zwölf.","L(2) = 6 + 2 · 3 = 12"],
   [50,"Heißen die Startwerte a und b, ist die Differenz b minus a. Nach t Tagen kommt sie t-mal zum Startwert hinzu.","L(0) = a     L(1) = b"],
   [61,"Damit ist die Gerade durch die beiden Punkte eindeutig. Die Annahme eines festen Zuwachses steckt in der Wahl der Geraden."]
 ]},
 {paper:"clay",paint:factor,lines:[
   [72,"Eine zweite Regel verlangt jeden Tag denselben Faktor. Teile den späteren durch den früheren Wert. Dafür ist der positive Startwert wichtig.","q = 9/6 = 1,5"],
   [82,"Der tägliche Zuwachs beträgt hier fünfzig Prozent des jeweils vorhandenen Werts. Der zweite Zuwachs ist schon größer als der erste.","E(2) = 9 · 1,5 = 13,5"],
   [92,"Allgemein starten wir bei a und multiplizieren täglich mit b durch a. Zwei positive Werte bestimmen auch dieses Modell eindeutig.","E(0) = a     E(1) = b"],
   [103,"Sind a und b gleich, bleibt der Wert bei beiden Regeln konstant. Hier aber sind die Werte verschieden.","Bei b = a ist q = 1."]
 ]},
 {paper:"tide",paint:forecasts,lines:[
   [114,"Die zwei markierten Messpunkte sind für beide Regeln dieselben. Dass beide passen, folgt schon aus der Konstruktion.","Anpassung an Tag 0 und Tag 1"],
   [124,"Erst bei der Vorhersage gehen sie für den nächsten Messzeitpunkt auseinander. Wir halten beide Zahlen mit Einheit fest.","Linear 12 cm²     Exponentiell 13,5 cm²"],
   [135,"Die Tagesabstände müssen gleich sein. Wäre zwischen zwei Beobachtungen mehr Zeit vergangen, müssten wir Zuwachs und Faktor umrechnen."],
   [146,"Wir haben nur innerhalb zweier Modellfamilien Eindeutigkeit. Andere Regeln könnten ebenfalls die ersten beiden Messpunkte treffen."]
 ]},
 {paint:reveal,lines:[
   [157,"Jetzt heben wir den letzten Deckel. Die Kontrolle ergibt 13,4 Quadratzentimeter mit einer angegebenen Unsicherheit von 0,2."],
   [168,"Für diesen Vergleich nehmen wir an, die tatsächliche Fläche liege im geschlossenen Intervall von 13,2 bis 13,6.","13,4 − 0,2 ≤ Fläche ≤ 13,4 + 0,2"]
 ]},
 {paper:"linen",paint:verdict,lines:[
   [179,"Die lineare Prognose liegt bei zwölf. Sie verfehlt bereits den unteren Rand des Intervalls um 1,2 Quadratzentimeter."],
   [189,"Die Prognose mit festem Faktor beträgt 13,5. Sie liegt innerhalb des Intervalls und ist mit der Kontrollmessung vereinbar."],
   [200,"Diese Prüfung schließt die erste exakte Regel unter unseren Annahmen aus. Der Treffer beweist die zweite Regel noch nicht für die Zukunft."],
   [211,"Zurück zum Farn. Lege auch dort die Prognosen zuerst fest. Was würdest du tun, wenn beide außerhalb des Messbereichs landen?"]
 ]}
],{cover:20});
