import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { gravel } from "../../shared/math/material/gravel.js";
import { notation,pow,parens,frac,tint } from "../../shared/math/view/notation.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { farField } from "../../shared/math/view/far-field.js";
import { group,label,line,dot,box,arrow } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("4x²-x⁴"),g=plane([-3.2,3.2],[-5,5],[0,70,760,300]),bed=gravel(g,f);
function gravelBed({ctx,p,m}){
  bed(ctx,m.reduced?0:m.t);
  for(const [i,x] of [-2,0,2].entries()){
    const X=g.x(x);
    dot(ctx,X,g.y(0),8.5,p.mark,p.ink,3);
    group(ctx,{opacity:m.stagger(i,1,1,2)},()=>{
      box(ctx,X-67,260,134,64,"#0c232aef",15);
      notation(ctx,p,[parens(i===0?"x + 2":i===2?"2 − x":pow("x",2))],X,292,{size:31,width:116});
    });
  }
}
function near({ctx,p,m}){
  const measured=v=>v===0?"0":Math.abs(v)<.0001?(v<0?"< 0":"> 0"):decimal(v,4);
  const u=m.at(track([0,-1.15],[6,-.6],[12,-.1],[16,0],[21,.6],[26,1.15],[32,-.7],[38,.7,linear]));
  for(const i of [0,1]){
    const f=x=>x**(i+2);
    const mid=188+379*i,q=plane([-1.3,1.3],[-1.6,1.6],[mid-136,78,272,228]);
    const ink=i?p.mark:p.other;
    notation(ctx,p,pow(parens("x − a"),i+2),mid,39,{size:31,ink});
    arrow(ctx,q.point(-1.3,0),q.point(1.3,0),p.ink,2.1,10);
    line(ctx,[q.point(0,-1.6),q.point(0,1.6)],p.grid,2);
    curve(ctx,q,f,ink,{width:5});
    label(ctx,"a",mid,223,{color:p.ink,size:25});
    dot(ctx,...q.point(u,f(u)),8,p.glow,p.ink,2.6);
    line(ctx,[q.point(u,0),q.point(u,f(u))],ink,2.6,[6,6]);
    label(ctx,measured(u)+"  →  "+measured(f(u)),mid,355,{color:ink,size:30});
  }
}
function sign({ctx,p,m}){
  const idx=m.t<19?0:1;
  notation(ctx,p,["f(x)","=",tint(pow(parens("x − a"),"m"),p.mark),"·",tint("g(x)",p.other)],380,51,{size:47});
  label(ctx,"g(a) ≠ 0",380,127,{size:29,color:p.other});
  line(ctx,[[67,222],[693,222]],p.ink,3);
  dot(ctx,380,222,7,p.glow,p.ink,3);
  label(ctx,"a",380,253,{size:24,color:p.ink});
  for(const [i,x] of [203,560].entries()){
    const t=idx&&i===0?"−":"+";
    group(ctx,{opacity:m.range(4,8)},()=>label(ctx,t,x,188,{size:45,color:p.mark}));
  }
  label(ctx,idx?"m ungerade":"m gerade",380,316,{size:32,face:"Fraunces",color:p.mark});
  label(ctx,idx?"Vorzeichenwechsel":"gleiche Seite",380,363,{size:27,color:p.ink});
}
function retreat({ctx,p,m}){
  const R=m.at(track([0,2.1],[7,2.1],[15,4],[22,4],[32,20]));
  farField(ctx,p,f,R,{y:79,h:205,limit:1.12});
  label(ctx,"4x² − x⁴",195,33,{size:31,color:p.mark});
  label(ctx,"−x⁴",578,33,{size:31,color:p.other});
  line(ctx,[[108,57],[282,57]],p.mark,4.7);
  line(ctx,[[489,57],[662,57]],p.other,3.6,[10,7]);
  label(ctx,"Horizontal durch R, vertikal durch R⁴ geteilt",380,367,{size:25,color:p.ink});
}
function proof({ctx,p,m}){
  const rows=[
    ["4x² − x⁴","=",tint("−x⁴",p.other),"·",parens([1,"−",frac(4,"x²")])],
    [frac("4x² − x⁴","−x⁴"),"=",1,"−",frac(4,"x²")],
    [frac(4,"x²"),"→",0,"    |    ",1,"−",frac(4,"x²"),"→",1]];
  for(const [i,t] of rows.entries()){
    group(ctx,{opacity:m.stagger(i,9,0,2)},()=>notation(ctx,p,t,380,74+i*119,{size:41,height:101}));
  }
  label(ctx,"x ≠ 0",676,145,{size:24,color:p.other});
}
function ends({ctx,p,m}){
  for(const [i,f] of ["x⁴","-x⁴","x³","-x³"].map(s=>schoolPolynomial(s)).entries()){
    const mid=191+(i%2)*377,Y=107+Math.floor(i/2)*180;
    const g=plane([-1.04,1.04],[-1.04,1.04],[mid-112,Y-53,224,106]);
    group(ctx,{opacity:m.range(i<2?0:7,i<2?2:9)},()=>{
      line(ctx,[g.point(-1,0),g.point(1,0)],p.ink,1.7);
      curve(ctx,g,f.value,i%2?p.mark:p.other,{start:-1,end:1,width:5});
      label(ctx,["x⁴","−x⁴","x³","−x³"][i],mid,Y-80,{size:29,color:p.ink});
      for(const d of [-1,1])arrow(ctx,g.point(d*.92,f.value(d*.92)),g.point(d,f.value(d)),i%2?p.mark:p.other,4.2,13);
    });
  }
}
sequence([
 {paper:"night",paint:gravelBed,lines:[
   [0,"Die Wasserlinie ist unsere x-Achse. Weshalb gibt es genau drei Kontakte? Zerlege den Term in Faktoren.","x²(4 − x²) = x²(x + 2)(2 − x)"],
   [8,"Die beiden äußeren Stellen haben je einen einfachen Faktor. In der Mitte steht x zweimal. Dort bleibt das Kiesbett auf derselben Seite."]
 ]},
 {paper:"linen",paint:near,lines:[
   [17,"Wir verschieben den Kontakt zur Stelle a. Unter den Bildern steht links vom Pfeil der Abstand x − a mit Vorzeichen, rechts sein Potenzwert."],
   [25,"Links wird der negative Abstand quadriert. Das Ergebnis ist positiv. Rechts bleibt er bei der dritten Potenz negativ."],
   [33,"Bei x = a sind beide Ergebnisse null. Beide Kurven sehen dort flach aus."],
   [40,"Rechts von a sind beide Werte positiv. Nur der Kubus hat beim Durchgang das Vorzeichen gewechselt."],
   [48,"Spiele den Übergang in Gedanken noch einmal ab. Entscheidend sind die Vorzeichen auf beiden Seiten, nicht allein die flache Form."]
 ]},
 {paper:"tide",paint:sign,lines:[
   [57,"Spalte aus f alle Faktoren x − a ab. Ihre Anzahl m heißt Vielfachheit. Das Restpolynom g ist an der Stelle a ungleich null."],
   [65,"Ein Polynom verläuft stetig. In einer hinreichend kleinen Umgebung von a behält g deshalb sein Vorzeichen. Die Zeichen im Bild gehören zum Potenzfaktor."],
   [73,"Eine gerade Vielfachheit hält den Potenzfaktor links wie rechts positiv. Bei einer ungeraden ist er links negativ, rechts positiv."],
   [81,"Ein negatives g dreht beide Vorzeichen zugleich um. Die Entscheidung zwischen Berühren und Wechseln bleibt erhalten."]
 ]},
 {paper:"night",paint:retreat,lines:[
   [91,"Jetzt zoomen wir aus dem Kiesbett heraus. Die durchgezogene Kurve ist das ganze Polynom. Die gestrichelte zeigt nur seine höchste Potenz samt Vorzeichen."],
   [100,"R ist die Entfernung bis zum rechten Fensterrand. Wir teilen waagerecht durch R und senkrecht durch R⁴, damit das Wachstum ins Bild passt."],
   [110,"Die kleinen Hügel um den Ursprung schrumpfen im Vergleich zur Höhe am Rand. Die drei Nullstellen gibt es weiterhin."],
   [119,"Je weiter wir auf beiden Seiten hinaussehen, desto besser stimmt die relative Höhe mit −x⁴ überein. Warum?"]
 ]},
 {paper:"meadow",paint:proof,lines:[
   [129,"Für x ungleich null können wir −x⁴ ausklammern. Prüfe durch Ausmultiplizieren. Das doppelte Minus macht die vier x² wieder positiv."],
   [138,"Vergleiche die beiden Funktionen durch ihren Quotienten. Das misst ihren relativen Unterschied über die Abweichung von eins."],
   [147,"Wenn der Betrag von x wächst, wird 4 durch x² beliebig klein. Der Quotient nähert sich eins, von links wie von rechts."],
   [156,"Der absolute Abstand 4x² wächst sogar weiter. Klein wird nur sein Anteil im Vergleich zur vierten Potenz."],
   [164,"Das gilt für jedes nichtkonstante Polynom. Nach Ausklammern des führenden Terms stehen bei allen niedrigeren Potenzen positive Potenzen von x im Nenner."]
 ]},
 {paper:"linen",paint:ends,lines:[
   [174,"Bei geradem Grad weisen beide Enden in dieselbe Richtung. Ein positiver Leitkoeffizient führt beidseits nach oben, ein negatives nach unten."],
   [182,"Bei ungeradem Grad weisen die Enden in verschiedene Richtungen. Rechts entscheidet das Vorzeichen des Leitkoeffizienten, links gilt das umgekehrte."],
   [190,"Am Kontakt zählt die Vielfachheit. In der Ferne zählen Grad und Leitkoeffizient."]
 ]}
],{cover:108});
