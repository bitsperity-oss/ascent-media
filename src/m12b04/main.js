import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { beltMill } from "../../shared/math/scenes/belt-mill.js";
import { chain,stretchBy,shiftBy,squareStep,sineStep } from "../../shared/math/models/chain.js";
import { chainView } from "../../shared/math/view/chain.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,parens } from "../../shared/math/view/notation.js";
import { label,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const mill=beltMill(),turn=Math.PI/4;
const first=[stretchBy(mill.drive.ratio),sineStep],second=[shiftBy(1),squareStep,sineStep];
const roll=track([0,0],[4,0],[19,turn,linear],[25,turn],[38,turn*2,linear],[45,turn*2]);
function wheels({ctx,m}){
  mill.paint(ctx,m.at(roll),{show:m.t>17,time:m.reduced?0:m.t});
}
function pair({ctx,p,m}){
  const x=m.at(track([0,0],[24,0],[31,turn],[39,turn]));
  chainView(ctx,p,chain(first,x),{names:["x","u","y"],actions:["· 2","sin"],factors:["2","cos u"],
    open:i=>m.range(4*i,4*i+1.5),rates:i=>m.range(8+6*i,11+6*i),summary:m.range(20,22)});
}
function identify({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["u = g(x)      y = f(u)"],"erst g, dann f"],
    [7,["z = g(x+h) − g(x)"],"innerer Schritt"],
    [15,[frac("Δy","h"),"=",frac("f(u+z) − f(u)","h")],"h ≠ 0"],
    [23,[frac("Δy","h"),"=",frac("f(u+z) − f(u)","z"),"·",frac("z","h")],"nur für z ≠ 0"]
  ],{size:35});
}
function extend({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["Q(z) =",frac("f(u+z) − f(u)","z")],"z ≠ 0"],
    [9,["Q(0) = f′(u)"],"Lücke schließen"],
    [18,["f(u+z) − f(u) = Q(z) · z"],"auch für z = 0"],
    [27,[frac("Δy","h"),"= Q(z) ·",frac("z","h")],"nur h ≠ 0"]
  ],{size:34});
}
function limit({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[frac("z","h"),"→ g′(x)"],"h → 0"],
    [8,["z = h ·",frac("z","h"),"→ 0"],"g stetig"],
    [15,["Q(z) → f′(u)"],"Q stetig bei 0"],
    [23,["(f ∘ g)′(x) = f′(g(x)) · g′(x)"],"Kettenregel"]
  ],{size:34});
}
function triple({ctx,p,m}){
  const x=m.at(track([0,0],[31,0],[39,-1],[46,-1],[54,.6]));
  chainView(ctx,p,chain(second,x),{names:["x","u","v","y"],
    actions:["+ 1",pow("u",2),"sin"],factors:["1","2u","cos v"],
    open:i=>m.range(5*i,5*i+2),rates:i=>m.range(16+4*i,18+4*i),summary:m.range(28,30)});
}
function collect({ctx,p,m}){
  const v=pow(parens("x + 1"),2);
  mathLines(ctx,p,m,[
    [0,["y = sin",parens(v)],"Bogenmaß"],
    [7,["y′ = cos(v) · 2u · 1"],"außen nach innen"],
    [16,["= 2(x+1) · cos",parens(v)],"einsetzen"],
    [25,["y′(0) = 2 cos(1) ≈ 1,081"],"Probe"]
  ],{size:37});
}
function end({ctx,p,m}){
  const x=turn*(1+m.range(0,7,linear)),q=chain(first,x);
  mill.paint(ctx,x,{time:m.reduced?0:m.t});
  box(ctx,111,343,490,48,"#0f332fed",16,"#fee28b");
  label(ctx,"dy/dx = 2 cos(2x) ≈ "+decimal(q.slope,3),356,367,{size:25,color:p.ink});
}
sequence([
  {paint:wheels,paper:"night",lines:[
    [0,"Am Mühlbach treibt das große Rad ein zweites an. Der Riemen läuft ohne zu rutschen. Wir messen beide Drehwinkel im Bogenmaß."],
    [8,"Die linke Riemenscheibe hat den doppelten Radius der rechten. Dieselbe Riemenlänge dreht die rechte Scheibe um den doppelten Winkel.","R · x = (R/2) · u"],
    [17,"Wenn das erste Rad eine Achteldrehung schafft, hat das zweite schon eine Vierteldrehung hinter sich.","x = π/4     u = π/2"],
    [25,"Am rechten Rad sitzt ein Zapfen. Seine Höhe über der Achse messen wir in Einheiten seines Kreisradius. Oben ist die Höhe eins."],
    [33,"Das erste Rad dreht weiter. Rechts sinkt der Zapfen. Die Drehung allein sagt noch nicht, wie schnell er gerade steigt oder fällt."],
    [42,"Von links nach rechts wirken zwei Funktionen. Erst verdoppeln wir den Winkel. Dann lesen wir seinen Sinus ab.","x → 2x → sin(2x)"]
  ]},
  {paint:pair,paper:"meadow",lines:[
    [49,"Schreibe die beiden Schritte nebeneinander. In der oberen Zeile laufen die Werte von links nach rechts."],
    [57,"Darunter notieren wir die lokalen Änderungsfaktoren. Der erste ist immer zwei. Eine kleine Winkeldifferenz links wird verdoppelt."],
    [63,"Die Steigung des Sinus beim Winkel u am zweiten Rad ist cos u. Zu Beginn beträgt dieser zweite Faktor eins."],
    [69,"Beide Wirkungen zusammen ergeben bei null zweimal eins. Ändert sich x ein wenig, so kommt bei der Höhe ungefähr das Doppelte an."],
    [76,"Am höchsten Punkt läuft der Winkel weiter. Die Höhe ändert sich in diesem Moment mit Rate null."],
  ]},
  {paint:end,paper:"night",lines:[
    [86,"Beim Durchgang nach unten ist der zweite Faktor minus eins. Die Gesamtsteigung wird minus zwei.","y′(x) = 2 cos(2x)"]
  ]},
  {paint:identify,paper:"linen",lines:[
    [96,"Warum multiplizieren wir die Faktoren? Nimm g differenzierbar bei x und f differenzierbar am zugehörigen Zwischenwert u gleich g von x."],
    [103,"Ein Schritt h bei der Eingabe erzeugt einen Schritt z bei der Zwischenzahl."],
    [111,"Den endgültigen Zuwachs teilen wir wie gewohnt durch den ersten Schritt. Der Nenner h darf dabei nie null sein."],
    [119,"Für z ungleich null können wir durch z teilen und mit z multiplizieren. So entstehen zwei bekannte Quotienten."],
    [127,"Doch g könnte in einer ganzen Umgebung konstant sein. Dann ist z selbst für h ungleich null gleich null. Die Rechnung hätte eine Lücke."]
  ]},
  {paint:extend,paper:"tide",lines:[
    [135,"Für z ungleich null geben wir dem äußeren Quotienten den Namen Q von z."],
    [144,"Für z gleich null setzen wir seinen Grenzwert ein. Den gibt es, weil f bei u differenzierbar ist. So wird Q an der Stelle null stetig."],
    [153,"Jetzt ist die äußere Änderung immer Q von z mal z. Auch für z gleich null stimmt es. Dann sind beide Seiten null."],
    [162,"Wir teilen nur noch durch h. Die Formel funktioniert auch dann, wenn der Zwischenschritt stillsteht."],
  ]},
  {paint:limit,paper:"linen",lines:[
    [171,"Schicke h gegen null. Der innere Quotient geht gegen die Ableitung von g bei x."],
    [179,"Der Zwischenschritt z selbst wird klein. Er ist h mal ein Quotient mit endlichem Grenzwert."],
    [186,"Die stetige Ergänzung Q nähert sich deshalb der äußeren Ableitung bei u."],
    [194,"Das Produkt der Grenzwerte ist die gesuchte Steigung. Setze in die äußere Ableitung den inneren Wert ein. Multipliziere dann mit der inneren Ableitung."]
  ]},
  {paint:triple,paper:"night",lines:[
    [204,"Eine dritte Stufe. Die Eingabe x bekommt zuerst eine Eins dazu."],
    [210,"Quadriere das Ergebnis. Erst dann nimmst du den Sinus des Quadrats."],
    [217,"Bei x gleich null stehen vor der Sinusstufe schon der Zwischenwert eins und sein Quadrat eins."],
    [224,"Die Verschiebung hat Steigung eins. Das Quadrieren hat am Zwischenwert u die Steigung zweimal u."],
    [230,"Die letzte Stufe hat die Steigung cos v, wobei v schon das ganze Quadrat ist. Multipliziere alle drei Faktoren."],
    [239,"Bei x gleich minus eins verschwindet der mittlere Faktor. Daher ist das ganze Produkt null."],
    [249,"Bewege die Eingabe weiter. Die letzte Steigung kann ihr Vorzeichen ändern, selbst wenn der mittlere Faktor positiv bleibt."]
  ]},
  {paint:collect,paper:"meadow",lines:[
    [259,"Im fertigen Term stecken die drei Auswertungen ineinander. Lies zum Berechnen von innen nach außen."],
    [266,"Zum Ableiten kannst du außen beginnen. Lass das ganze Argument im Kosinus stehen und nimm jede innere Ableitung genau einmal dazu."],
    [275,"Setze u und v ein. Die Klammer im Kosinus entscheidet, wo seine Steigung gemessen wird."],
    [284,"Bei null ergibt sich zweimal der Kosinus von eins. Das passt zur Anzeige der drei Stufen."]
  ]}
],{cover:20});
