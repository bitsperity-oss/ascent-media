import { exercise } from "../../shared/math/tasks/exercise.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { plane } from "../../shared/math/models/plane.js";
import { rational } from "../../shared/math/models/triple.js";
import { chart } from "../../shared/math/view/chart.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub,pow } from "../../shared/math/view/notation.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { line,label,dot } from "../../shared/math/view/draw.js";

const expo=pow("e","−ax"),g=plane([0,5],[1,1.8],[92,62,600,246]);
const field=(key,label,formula,wrong,symbols=["a"])=>expression(key,label,formula,
  {symbols,nonzero:symbols.filter(x=>x!=="x"),wrong});
const a=i=>rational(i).div(6);
const locus=i=>[6/i,1+6/i/Math.E];
const calibrate=handles({paper:"tide",axes:"x",alt:"Im Abschnitt ab null zeigt der Kreis den Hochpunkt. Ziehe ihn nach links oder rechts. Die gestrichelte Senkrechte markiert die vorgegebene Stelle bei drei Vierteln.",
  controls:[{key:"k",label:"Parameter a",min:3,max:18,start:4,format:i=>String(a(i))}],
  points:({k})=>[{at:g.point(...locus(k)),pick:x=>({k:6/Math.max(1/3,g.model(x,0)[0])})}],
  describe:({k})=>"Die Spitze liegt bei x ungefähr "+decimal(6/k,4)+".",
  paint({ctx,p,model}){
    const i=model.positions.k,m=locus(i);
    chart(ctx,p,g,{dx:.5,dy:.2,xTitle:"x",yTitle:"Signal",size:21});
    line(ctx,[g.point(.75,1),g.point(.75,1.8)],p.mark,3,[7,6]);
    label(ctx,"Ziel  x = 3/4",390,39,{size:21,color:p.mark});
    curve(ctx,g,x=>1+x*Math.exp(-i*x/6),p.other,{width:5});
    dot(ctx,...g.point(...m),11,p.glow,p.ink,3.2);
    if(model.done)dot(ctx,...g.point(12/i,1+(12/i)*Math.exp(-2)),8,p.paper,p.mark,3.6);
  }});
const board=plane([-.25,4],[.4,1.6],[91,54,608,252]);
function curves({ctx,p}){
  chart(ctx,p,board,{dx:1,dy:.2,yTitle:"Funktionswert",xTitle:"x",size:21});
  line(ctx,[board.point(0,.4),board.point(0,1.6)],p.ink,2.1);
  line(ctx,[board.point(-.25,1),board.point(4,1)],p.ink,2,[3,4]);
  for(const [a,ink,dash] of [[1,p.other,[]],[2,p.mark,[9,5]]]){
    curve(ctx,board,x=>1+x*Math.exp(-a*x),ink,{dash,width:4});
    label(ctx,"a = "+a,392+145*(a-1),33,{color:ink,size:25});
  }
}
exercise({lead:"Ein Messsignal steigt über seinen Grundwert 1 und fällt wieder. Für x ≥ 0 erproben wir das Modell fₐ(x) = 1 + x · exp(−ax). Die mathematische Funktion betrachten wir auf ganz ℝ. Dabei ist a > 0 fest. Alle Größen sind normiert.",decoration:false,
  steps:[{tag:"Ableiten",title:"Ein Faktor bleibt immer positiv",
    question:"Berechne beide Ableitungen. Schreibe sie jeweils als Produkt von exp(−ax) und einem Vorfaktor. Gib nur diese beiden Vorfaktoren in x und a an. Was entscheidet über das Vorzeichen?",
    paint:curves,paper:"meadow",alt:"Zwei Signalverläufe für a = 1 durchgezogen und a = 2 gestrichelt. Beide gehen durch (0 | 1).",
    fields:[field("p","Vorfaktor von f′","1-ax","Die Ableitung von exp(−ax) bringt den inneren Faktor −a mit.",["x","a"]),
      field("q","Vorfaktor von f″","a²x-2a","Für den ersten Faktor P der Ableitung wird der neue Vorfaktor P′ − aP.",["x","a"]),
      choice("sign","Vorzeichen der Ableitungen",{zero:"Für große x wird der Exponentialfaktor exakt null.",p:"Der jeweilige Vorfaktor entscheidet, weil exp(−ax) für alle reellen x positiv ist.",x:"Es zählt nur, ob x positiv ist."},"p",
        {wrong:"Sehr kleine Exponentialwerte können auf einem Bildschirm wie null aussehen. Werden sie wirklich null?"})],
    hint:"Erst das Produkt aus x und dem Exponentialterm ableiten, dann das neue Produkt. Behandle a als Konstante.",
    solution:"f′(x) = (1−ax) exp(−ax). Noch einmal die Produktregel liefert f″(x) = (−a − a(1−ax)) exp(−ax) = a(ax−2) exp(−ax). Der Exponentialterm ändert kein Vorzeichen."},
  {tag:"Lage",title:"Hochpunkt und Wendepunkt",
    question:"Gib jeweils x- und y-Koordinate als Term mit a und gegebenenfalls e für die Eulersche Zahl an. Schreibe einen mehrteiligen Nenner in Klammern. Welche Wechsel folgen aus a > 0?",
    paper:"linen",alt:"Die Faktoren der Ableitungen sind 1 minus ax und a mal (ax minus 2).",
    paint:({ctx,p,m})=>mathLines(ctx,p,m,[[0,[sub("f","a"),"(x) = 1 + x ·",expo]],
      [0,["f′(x) = (1 − ax) ·",expo]], [0,["f″(x) = a(ax − 2) ·",expo]]]),
    fields:[field("hm","Hochstelle","1/a","Setze 1 − ax gleich null."),
      field("hy","Höchstwert","1+1/(a*e)","An der Hochstelle ist der Exponent −1. Der Grundwert 1 gehört dazu.",["a","e"]),
      field("wx","Wendestelle","2/a","Löse ax − 2 = 0 nach x auf."),
      field("wy","Wert am Wendepunkt","1+2/(a*e²)","Hier ist der Exponent −2. Vor dem Exponentialterm steht die Wendestelle.",["a","e"]),
      choice("switch","Nachweis",{only:"Die Nullstellen allein beweisen beide Behauptungen.",up:"f′ wechselt von − nach +, f″ von + nach −.",down:"f′ wechselt von + nach −, f″ später von − nach +. Es gibt keine weiteren Wechsel."},"down",
        {wrong:"Die erste Klammer fällt streng, die zweite steigt streng. Die übrigen Faktoren sind positiv."})],
    hint:"An der ersten Nullstelle gilt ax = 1, an der zweiten ax = 2. Die Höhe beider Punkte berechnest du mit f selbst.",
    solution:"H(1/a | 1 + 1/(ae)) ist der einzige globale Hochpunkt, weil f davor streng steigt und danach streng fällt. Die Krümmung wechselt bei W(2/a | 1 + 2/(ae²)) von f″ < 0 zu f″ > 0. Die Wendestelle liegt doppelt so weit rechts wie die Hochstelle."},
  proof({tag:"Grenzwert",title:"Ein Faktor wächst, der andere schrumpft",
    question:"Beweise die rechte Asymptote y = 1. Nutze eᵘ ≥ 1 + u aus dem Kurztest mit u = ax/2 oder begründe die Grenze auf einem anderen Weg. Warum gibt es links keine waagerechte Asymptote?",
    cards:{
      finish:{text:"Für x → +∞ geht die obere Schranke gegen null. Also nähert sich fₐ der Höhe 1 von oben.",needs:["bound"]},
      easy:{text:"Der Faktor exp(−ax) geht gegen null, daher geht auch sein Produkt mit jeder wachsenden Funktion gegen null.",error:"Ein Gegenbeispiel ist exp(ax) · exp(−ax) = 1. Die Geschwindigkeit des Wachstums muss in die Abschätzung eingehen."},
      setup:{text:"Für x > 0 gilt exp(ax/2) ≥ 1 + ax/2 > ax/2 > 0."},
      left:{text:"Für x < 0 ist exp(−ax) > 1 und daher fₐ(x) < 1+x. Links strebt fₐ gegen −∞."},
      bound:{text:"Damit ist 0 < x/exp(ax) < 4/(a²x).",needs:["square"]},
      square:{text:"Beide Seiten sind positiv. Quadrieren ergibt exp(ax) > a²x²/4.",needs:["setup"]}},
    criteria:["Ich habe erklärt, warum das Produkt trotz wachsendem x gegen null geht.","Ich nenne Richtung und Höhe der rechten Asymptote.","Ich untersuche den linken Grenzfall getrennt und beachte das negative x."],
    hint:"Die einfache Schranke mit u = ax wäre zu schwach. Erzeuge erst durch Quadrieren einen Nenner, der wie x² wächst.",
    solution:"Für x > 0 gilt exp(ax) = exp(ax/2)² > a²x²/4. Daher liegt fₐ(x) − 1 zwischen 0 und 4/(a²x). Bei festem a > 0 schrumpft diese Schranke gegen null. Rechts ist y = 1 die waagerechte Asymptote. Links fällt 1 + x · exp(−ax) sogar unter 1+x und damit gegen −∞. Im Signalmodell werden nur Zeiten ab null genutzt."}),
  {tag:"Messung",title:"Passt ein einziger Parameter?",
    question:"Die Spitze wird genau bei x = 0,75 gemessen. Stelle a am Regler ein oder ziehe den goldenen Punkt dorthin. Berechne die zugehörige Wendestelle. Eine zweite, als exakt angenommene Messung ergibt eine Wendestelle bei 1,3. Lässt sich beides mit demselben a erklären?",
    widget:calibrate,validate:({k=4})=>k===8?null:k>8?"Die Spitze ist zu weit links. Verkleinere a.":"Die Spitze liegt rechts vom Ziel. Erhöhe a.",
    fields:[number("turn","Vorhergesagte Wendestelle","1,5",{wrong:"Bilde das Verhältnis von 2/a zu 1/a."}),
      number("other","a aus der zweiten Messung","20/13",{wrong:"Löse 2/a = 1,3. Gib einen Bruch an."}),
      choice("fit","Urteil",{fit:"Jede Messung kann einen eigenen Wert für a erhalten. Beide beschreiben dann denselben Verlauf.",no:"Nein. Das feste Verhältnis 2 der beiden Stellen widerspricht der Messung.",height:"Ja, wenn wir den Grundwert 1 anheben."},"no",
        {wrong:"Ein anderer Grundwert verschiebt nur die Höhe. Welche horizontale Bedingung muss für jedes a gelten?"})],
    hint:"Die Hochstelle legt a fest. Prüfe danach, ob der beobachtete Wendepunkt an der erlaubten Stelle liegt.",
    solution:"Aus 1/a = 3/4 folgt a = 4/3 und damit die Wendestelle 3/2. Die zweite Messung verlangt dagegen a = 2/1,3 = 20/13. Kein einziger Parameter passt zu beiden exakten Messungen. Bei gerundeten Messdaten müssten wir zunächst die Unsicherheiten vergleichen."}]});
