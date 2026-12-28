import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { rationalTerm } from "../../shared/math/tasks/quotient.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { newton } from "../../shared/math/models/newton.js";
import { fixed } from "../../shared/math/models/roots.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { newtonTrace } from "../../shared/math/view/newton.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { line,box,dot,label } from "../../shared/math/view/draw.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const f=schoolPolynomial("x³-5"),step=newton(f),s0=step(2),s1=step(s0.next),s2=step(s1.next);
const candidate=fixed(s2.next,8),q=step(candidate);
const million=1000000,scaled=s=>fixed(s.y.mul(million),2).replace("−","-");
const lo=step("1,7099759"),hi=step("1,7099760");
const microscope=sealed({paper:"tide",duration:2.5,
  alt:"Ein millionenfach vergrößerter Ausschnitt um x gleich 1,709976. Zwei Prüfpunkte liegen bei −0,1 und 0 auf der verschobenen Skala.",
  explain:"Der Graph wechselt unterhalb des Bezugspunkts von negativen zu positiven Werten. Bei x gleich 1,70997643 ist ein Rest von etwa 4,24 Millionsteln übrig.",
  checkLabel:"Schranken prüfen",
  paint({ctx,p,m,model}){
    const g=plane([-.2,.5],[-2,5],[79,66,585,242]);
    chart(ctx,p,g,{dx:.1,dy:1,size:20,yTitle:"1 000 000 · f(x)",xTitle:"Abstand mit Vorzeichen zu 1,709976 in Millionsteln"});
    line(ctx,[g.point(-.2,0),g.point(.5,0)],p.ink,2.4);
    for(const z of [-.1,0,.43])line(ctx,[g.point(z,-2),g.point(z,5)],p.other,2.5,[6,6]);
    if(model.open){
      box(ctx,g.x(-.1),g.y(5),g.sx*.1,g.sy*7,p.other+"22");
      curve(ctx,g,z=>million*f.value(1.709976+z/million),p.mark,{width:5,end:-.2+.7*m.range(0,2)});
      for(const [z,s] of [[-.1,lo],[0,hi],[.43,q]])dot(ctx,...g.point(z,s.y.number()*million),7,p.glow,p.ink,2.5);
    }else for(const [z,name] of [[-.1,"L"],[0,"R"],[.43,"z"]]){
      box(ctx,g.x(z)-18,g.y(3.9)-19,36,38,p.paper,9);
      label(ctx,name,g.x(z),g.y(3.9),{size:24,color:p.ink});
    }
  }});
const descent=reveal({paper:"linen",duration:4.6,
  alt:"Der Graph von x hoch drei minus fünf zwischen 1,66 und 2,04. Bei x₀ gleich 2 beginnt die Suche.",
  explain:({done})=>done?"Der zweite Schritt landet schon so nah an der Nullstelle, dass der dritte im Bild nicht mehr zu trennen ist.":"Von der Kurve die Tangente hinab zur Achse, dann senkrecht zurück zur Kurve. Und wieder von vorn.",
  paint({ctx,p,m,model}){
    const g=plane([1.66,2.04],[-.6,3.4],[72,50,616,270]);
    chart(ctx,p,g,{dx:.1,dy:1,yTitle:"f(x)",xTitle:"x"});
    line(ctx,[g.point(1.66,0),g.point(2.04,0)],p.ink,2.2);
    curve(ctx,g,f.value,p.mark,{width:5});
    if(model.show)newtonTrace(ctx,p,g,f,s0,{walk:m.range(.2,1.3),back:m.range(1.3,2)});
    if(model.done)newtonTrace(ctx,p,g,f,s1,{tangent:m.range(2,2.4),walk:m.range(2.4,3.4),back:m.range(3.4,4)});
    dot(ctx,...g.point(2,3),8,p.other,p.paper,2);
    for(const [x,name] of [[2,"x₀"],...(model.done?[[s0.next.number(),"x₁"],[s1.next.number(),"x₂"]]:[])])
      label(ctx,name,g.x(x),g.y(0)+24,{size:27,face:"Fraunces",color:p.ink,halo:p.paper});
  }});
const remainder=reveal({paper:"night",duration:2.4,alt:"Eine Skala von −6 bis 6 Millionsteln. Der Bereich zwischen −5 und 5 ist hell.",
  explain:({done})=>done?"Der Rest liegt im erlaubten Bereich. Gemessen ist hier die Höhe der Kurve.":"Der helle Bereich reicht fünf Millionstel nach beiden Seiten. Wo landet z³ − 5?",
  paint({ctx,p,m,model}){
    const X=v=>380+v*52,y=205;
    label(ctx,"1 000 000 · (z³ − 5)",380,62,{size:33,face:"Fraunces",color:p.ink});
    box(ctx,X(-5),y-46,X(5)-X(-5),92,p.other+"38",6);
    line(ctx,[[X(-6),y],[X(6),y]],p.ink,3);
    for(let v=-6;v<=6;v++)line(ctx,[[X(v),y-(v%5?8:46)],[X(v),y+(v%5?8:46)]],p.ink,v%5?1.8:3);
    for(const v of [-5,0,5])label(ctx,String(v).replace("-","−"),X(v),y+75,{size:27,color:p.ink});
    if(model.done)dot(ctx,X(q.y.number()*million*m.range(.2,1.8)),y,12,p.glow,p.paper,3);
    label(ctx,model.done?"im hellen Bereich":"erlaubter Rest",380,y+135,{size:27,color:model.done?p.glow:p.ink});
  }});
const scratch={example:"(1,2^3 − 5) * 1000000",digits:14};
exercise({lead:"Gesucht ist die positive Zahl r mit r³ = 5. Verwende f(x) = x³ − 5 und den Startwert 2. Die Eingaben erlauben ^ für Potenzen und das Dezimalkomma.",decoration:false,
  steps:[{tag:"Herleitung",title:"Achsenschnitt der Tangente",
    question:"Gib die Tangente bei x = 2 als Term in u an. Löse dann allgemein 0 = f(x) + f′(x) · (u − x) nach u auf. Schreibe den nächsten Wert N(x) als einen einzigen Bruch für x ≠ 0.",
    alt:"Die Kurve von x hoch drei minus fünf und die Tangente im Punkt (2 | 3).",paper:"meadow",
    paint({ctx,p,model}){
      const g=plane([1.5,2.1],[-2,4],[90,54,557,274]);
      chart(ctx,p,g,{dx:.1,dy:1,yTitle:"f(u)",xTitle:"u"});
      line(ctx,[g.point(1.5,0),g.point(2.1,0)],p.ink,2.2);
      curve(ctx,g,f.value,p.mark,{width:5});
      newtonTrace(ctx,p,g,f,s0,{walk:+model.done||0,back:+model.done||0});
    },
    fields:[term("t","T(u) beim Start","u","3+12*(u-2)",{wrong:"Die Ausgangshöhe ist 2³ − 5. Multipliziere die Änderung u − 2 mit der Steigung 3 · 2²."}),
      rationalTerm("rule","N(x) als Bruch","(2x^3+5)/(3x^2)",{exclude:[0],wrong:"Bringe x − (x³ − 5)/(3x²) auf einen gemeinsamen Nenner. Das Minus wirkt auf beide Summanden in der Klammer."})],
    hint:"Ziehe die bekannte Höhe ab und teile durch die Steigung. Das Ergebnis ist u − x. Addiere x und ziehe alles auf einen Bruch.",
    solution:"T(u) = 3 + 12(u − 2) = 12u − 21. Für x ≠ 0 gilt u − x = −(x³ − 5)/(3x²). Daraus folgt N(x) = (2x³ + 5)/(3x²). Bei x = 0 wäre die Tangente waagerecht auf Höhe −5."},
  {tag:"Drei Schritte",title:"Immer mit dem letzten Wert",
    question:"Wende N dreimal an. Gib den ersten Wert exakt und die beiden weiteren auf acht Nachkommastellen gerundet an. Behalte beim Weiterrechnen zusätzliche Stellen oder verwende Brüche.",
    widget:calculation(descent,{example:"(2*2^3 + 5)/(3*2^2)",digits:14}),
    fields:[number("one","x₁",String(s0.next),{wrong:"Der erste Treffpunkt löst 12u − 21 = 0."}),
      rounded("two","x₂",fixed(s1.next,8),{wrong:"Setze jetzt 7/4 an beiden Stellen der Formel ein. Beachte die Klammern um den Nenner."}),
      rounded("three","x₃",candidate,{wrong:"Rechne mit x₂ weiter. Prüfe, wie die neunte Nachkommastelle die achte beeinflusst."})],
    hint:"Jedes Mal gilt N(x) = (2x³ + 5)/(3x²). Der zweite Wert ist als Bruch 503/294.",
    solution:"x₁ = 7/4 = 1,75. Dann x₂ = 503/294 ≈ 1,71088435. Der dritte Schritt ergibt 190793987/111576969 ≈ 1,70997643. Acht angegebene Nachkommastellen sagen noch nichts darüber, wie viele davon zur wahren Wurzel passen."},
  {tag:"Rest",title:"Einsetzen statt weiterrechnen",
    question:"Verwende jetzt genau z = 1,70997643. Berechne 1 000 000 · (z³ − 5) auf zwei Nachkommastellen. Bleibt der absolute Rest unter fünf Millionsteln?",
    widget:calculation(remainder,scratch),
    fields:[rounded("value","Rest in Millionsteln",scaled(q),{wrong:"Ziehe zuerst fünf ab. Multipliziere erst die gesamte Differenz mit einer Million. Setze z mit genau acht Nachkommastellen ein."}),
      choice("test","Folgerung",{a:"Ja, und damit stimmen acht Nachkommastellen der Wurzel.",b:"Ja. Geprüft ist der Abstand von z³ zu 5.",c:"Nein. Der berechnete Wert ist größer als eins."},"b",
        {wrong:"Vergleiche die Millionstel mit fünf. Unterscheide die Höhe der Kurve von der Entfernung zur gesuchten Stelle."})],
    hint:"Bei fünf Millionsteln wäre der angezeigte Wert genau 5. Die Gleichung verwendet die dritte Potenz der gesuchten Stelle.",
    solution:"Der Rest ist ungefähr 0,000004239739. Also ist |z³ − 5| < 0,000005. Wie genau z selbst ist, hängt auch vom Verlauf der Funktion ab."},
  {tag:"Beleg",title:"Wie viele Stellen sind gesichert?",
    question:"Prüfe L = 1,7099759 und R = 1,7099760. Gib beide vorzeichenbehafteten Funktionswerte in Millionsteln auf zwei Nachkommastellen an. Auf wie viele Nachkommastellen gerundet stimmen z und die wahre Wurzel höchstens überein?",
    ...microscope,widget:calculation(microscope.widget,scratch),
    fields:[rounded("low","1 000 000 · f(L)",scaled(lo),{wrong:"Die linke Grenze liegt unter der Wurzel. Behalte das Vorzeichen von L³ − 5."}),
      rounded("high","1 000 000 · f(R)",scaled(hi),{wrong:"R liegt etwas über der Wurzel. Setze die Zahl vollständig ein, bevor du rundest."}),
      number("digits","Zahl der übereinstimmenden Nachkommastellen",6,{wrong:"Vergleiche zunächst beide Grenzen und z auf sechs Nachkommastellen gerundet, danach auf sieben."}),
      choice("why","Warum schließt das Intervall genau eine Lösung ein?",{sign:"Jeder Vorzeichenwechsel garantiert genau eine Lösung.",proof:"Die Funktion ist stetig und streng steigend. Die Randwerte haben verschiedene Vorzeichen."},"proof",
        {wrong:"Stetigkeit liefert bei Vorzeichenwechsel mindestens eine Stelle. Was schließt weitere Nullstellen aus?"})],
    hint:"Die Skala zeigt die Differenz zur Zahl 1,709976 in Millionsteln. Bei entgegengesetzten Vorzeichen liegt r zwischen L und R. Runde L und R separat.",
    solution:"Die Werte in Millionsteln sind etwa −0,41 und +0,47. Daher liegt r zwischen 1,7099759 und 1,7099760. Der gesamte Bereich und z runden auf sechs Nachkommastellen zu 1,709976. Auf sieben ergibt z schon 1,7099764 und liegt damit über jeder möglichen Rundung von r. Sechs Stellen sind gesichert."}]});
