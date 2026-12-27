import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve,shade } from "../../shared/math/view/plot.js";
import { confluence } from "../../shared/math/scenes/confluence.js";

const pond=confluence(368);
const g=plane([0,2],[0,2.4],[83,60,576,237]);
const rate=t=>t;
exercise({decoration:false,lead:"Seien f und g stetig auf einem Intervall mit u und v darin. Die Zahlen a und b sind fest. Schreibe I(h) für das Integral von h von u bis v. Wir wollen I(af + bg) = a I(f) + b I(g) zeigen.",
  steps:[{tag:"Voraussetzungen",title:"Was dürfen wir benutzen?",
    question:"Früher haben wir gemeinsame Streifen gebildet. Jetzt soll die Regel allein aus dem Hauptsatz und den Ableitungsregeln folgen. Welche Aussagen sichern den neuen Weg?",
    paper:"linen",alt:"Links wird die Summe integriert. Rechts werden die Integrale mit denselben festen Zahlen gewichtet.",
    paint({ctx,p}){
      const I=(body,ink)=>integral("u","v",body,"t",ink);
      integralLine(ctx,p,[I("(af(t) + bg(t))")],380,105,{size:40,height:169});
      integralLine(ctx,p,["= a",I("f(t)",p.other),"+ b",I("g(t)",p.mark)],380,288,{size:40,height:175});
    },
    fields:[choice("exist","Warum gibt es F und G mit F′ = f und G′ = g?",{positive:"Weil alle Integrale positiv sind.",cont:"Die Integralfunktionen ab u liefern wegen der Stetigkeit je eine Stammfunktion.",unique:"Stetige Funktionen haben immer genau eine Stammfunktion."},"cont",
      {wrong:"Erinnere dich an die Ableitung der Integralfunktion. Die Integrationskonstante kann frei gewählt werden."}),
      choice("weight","Warum dürfen a und b auch negativ sein?",{constant:"Beim Ableiten bleibt jeder konstante Faktor erhalten.",absolute:"Beim Integrieren werden die Faktoren durch ihre Beträge ersetzt.",swap:"Negative Faktoren werden beim Ableiten positiv."},"constant",
        {wrong:"Leite etwa −2G ab. Die Ableitung behält das Vorzeichen des Faktors bei."})],
    hint:"Definiere F durch ein Integral von u bis x. Der erste Teil des Hauptsatzes bestimmt seine Ableitung.",
    solution:"Der Hauptsatz liefert zu jeder der beiden stetigen Funktionen eine Stammfunktion. Auch af + bg ist stetig. Die Faktorregel der Ableitung gilt für jede feste reelle Zahl, einschließlich null und negativer Werte."},
  proof({tag:"Beweis",title:"Erst ableiten, dann auswerten",
    question:"Wähle passende Aussagen und ordne sie oder führe einen eigenen Beweis. Verwende die Linearität des Integrals an keiner Stelle als Voraussetzung.",
    cards:{
      split:{text:"Die Differenz ist a(F(v) − F(u)) + b(G(v) − G(u)).",needs:["ends"]},
      assume:{text:"Zerlege zuerst I(af + bg) in a I(f) + b I(g). Die Gleichheit folgt sofort.",error:"Das ist genau die zu beweisende Behauptung. Beginne mit einer Ableitung."},
      choose:{text:"Wähle Stammfunktionen F von f und G von g. Sie existieren wegen der Stetigkeit. Setze H = aF + bG."},
      wrong:{text:"An der unteren Grenze wird nur der erste Beitrag abgezogen. Es bleibt aF(v) + bG(v) − aF(u) + bG(u).",error:"Der ganze Wert von H(u) wird subtrahiert. Benutze Klammern um beide Summanden."},
      diff:{text:"Mit Summenregel und festen Faktoren gilt H′ = aF′ + bG′ = af + bg.",needs:["choose"]},
      apply:{text:"Wende den Hauptsatz auf beide Klammern an. Es ergibt sich a I(f) + b I(g).",needs:["split"]},
      ends:{text:"Der Hauptsatz für die stetige Kombination liefert I(af + bg) = H(v) − H(u).",needs:["diff"]}
    },
    hint:"Leite H = aF + bG ab. Setze dann in H beide Grenzen ein und sortiere nach den festen Faktoren.",
    criteria:["Ich nutze Stetigkeit für die Stammfunktionen und feste Faktoren für die Ableitung.","Ich begründe H′ = af + bg ohne die Behauptung vorwegzunehmen.","Ich ziehe H(u) vollständig ab und ordne beide Differenzen den Einzelintegralen zu."],
    solution:"Seien F′ = f und G′ = g. Für H = aF + bG folgt H′ = af + bg. Also I(af + bg) = H(v) − H(u) = a(F(v) − F(u)) + b(G(v) − G(u)) = a I(f) + b I(g). Vertauscht man u und v, wechseln alle Integrale das Vorzeichen. Bei u = v sind alle drei null."}),
  {tag:"Bilanz",title:"Fünf Leitungen",
    question:"Drei Leitungen mit Rate f führen je 4 l zu. Zwei Leitungen mit Rate g führen je 7 l ab. Alle fünf Raten sind nichtnegativ und stetig. Der Teich enthält anfangs 20 l. Bestimme die Bilanz und den Endbestand. Erzwingt die Bilanz einen durchgehend fallenden Bestand?",
    ...sealed({paper:"night",alt:"Im selben Zeitfenster gilt I(f) = 4 l und I(g) = 7 l. Die Nettorate ist 3f − 2g.",
      explain:"Ein möglicher Verlauf über zwei Minuten hat in den beiden Leitungsgruppen zusammen +6 und −7 Liter pro Minute.",
      paint({ctx,p,model,m}){
        if(!model.open){
          label(ctx,"I(f) = 4 l      ·      I(g) = 7 l",380,105,{size:37,color:p.ink});
          integralLine(ctx,p,[integral("u","v","(3f(t) − 2g(t))","t"),"= ?"],380,257,{size:41,height:163});
        }else pond(ctx,p,m.reduced?0:m.t,[{name:"3f",rate:6},{name:"−2g",rate:-7}],{caption:"Beispiel für 2 min"});
      }}),
    fields:[number("net","Bilanz mit Vorzeichen",-2,{unit:"l",wrong:"Berechne 3 · 4 − 2 · 7. Die beiden Abflüsse zählen negativ."}),
      number("end","Endbestand",18,{unit:"l",wrong:"Addiere die Bilanz zum Bestand von 20 l."}),
      choice("path","Folgt durchgehendes Sinken?",{yes:"Ja, weil der Abfluss insgesamt größer ist.",no:"Nein. Zu Beginn kann der Zufluss überwiegen."},"no",
        {wrong:"Die Mengen beziehen sich auf das ganze Zeitfenster. Sie legen die momentanen Raten nicht fest."})],
    hint:"Bestimme zuerst die beiden Gesamtmengen. Für den zeitlichen Verlauf wäre das Vorzeichen von 3f(t) − 2g(t) an jeder Stelle wichtig.",
    solution:"Es kommen 12 l hinzu und 14 l gehen ab. Die Bilanz ist −2 l, der Endbestand 18 l. Ein Gegenbeispiel auf [0, 2] in Minuten ist f(t) = 2 und g(t) = 3,5t in l/min. Ihre Integrale sind 4 l und 7 l. Die Nettorate 6 − 7t ist zunächst positiv."},
  {tag:"Grenze",title:"Eine Zahl oder eine Funktion?",
    question:"Nun soll ein veränderlicher Faktor vor das Integral. Prüfe auf [0, 2] die Behauptung I(t · 1) = 2 I(1), die den Faktor am rechten Rand festhält. Was wird aus der Ableitung von tF(t), wenn F(t) = t?",
    widget:reveal({paper:"meadow",alt:"Die Diagonale von (0 | 0) bis (2 | 2) und das Rechteck der Höhe 2 haben dieselbe Breite.",
      explain:"Die Diagonale halbiert das Quadrat. Der rechte Randwert verdoppelt hier die tatsächliche Fläche.",
      paint({ctx,p,model,m}){
        coordinateWindow(ctx,p,g,{xTitle:"t",yTitle:"Höhe"});
        const k=model.show?m.range(0,2):0;
        group(ctx,{opacity:.19},()=>shade(ctx,g,()=>2,0,2,p.other));
        group(ctx,{opacity:.46*k},()=>shade(ctx,g,rate,0,2,p.mark));
        line(ctx,[g.point(0,2),g.point(2,2),g.point(2,0)],p.other,3,[8,6]);
        curve(ctx,g,rate,p.mark,{width:5});
        dot(ctx,...g.point(2,2),7,p.glow,p.ink,2);
        label(ctx,"t · 1       und       2 · 1",380,365,{size:31,color:p.ink});
      }}),
    fields:[number("left","I(t · 1)",2,{wrong:"Die Dreiecksfläche hat Grundseite 2 und Höhe 2."}),number("right","2 I(1)",4,{wrong:"Die konstante Höhe 2 gilt hier über der ganzen Breite."}),
      term("derive","(t · F(t))′ für F(t) = t","t","2t",{wrong:"Beim Produkt sind beide Faktoren veränderlich. Setze F(t) ein und leite t² ab."})],
    hint:"Ziehe auf einem Quadrat mit Seitenlänge zwei eine Diagonale. Vergleiche die ganze und die halbe Fläche.",
    solution:"I(t) = 2, aber 2 I(1) = 4. Ein veränderlicher Faktor lässt sich im Allgemeinen nicht an einem Rand festhalten. (tF(t))′ = F(t) + tF′(t), hier t + t = 2t. Für einen festen Faktor wäre der erste Beitrag entfallen."}
  ]});
