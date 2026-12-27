import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,multi } from "../../shared/math/tasks/answer.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { plane } from "../../shared/math/models/plane.js";
import { stripEdges,strips } from "../../shared/math/models/strips.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { chart } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,line,box } from "../../shared/math/view/draw.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";

const rule=brassRule(-.4,.4,{major:.1});
function sensor({ctx,p,m,model}){
  const k=m.range(.1,2.1);
  rule.paint(ctx,380,211,.2*(1-k),{caption:"Ventil geschlossen   ·   l/min",readout:!model.open?"Anzeige   +0,2":k===1?"Korrigiert   0":"Nullabgleich"});
}
const g=plane([0,6],[0,.3],[84,61,603,205]);
function split({ctx,p,m,model}){
  const n=!model.show?6:m.t<1.6&&!m.reduced?6:m.t<3.2&&!m.reduced?12:60;
  const s=strips(()=>.2,stripEdges(0,6,6/n));
  chart(ctx,p,g,{yTitle:"Fehler in l/min",xTitle:"Zeit in min",dy:.1,dx:1});
  sampleBars(ctx,p,g,s.cells,{ink:p.mark,active:0,mark:n<20});
  if(!model.show)for(let i=1;i<6;i++)box(ctx,g.x(i)+3,g.y(.2)+4,g.sx-6,g.sy*.2-8,p.paper+"a6");
  line(ctx,[g.point(0,.2),g.point(6,.2)],p.ink,3.8);
  const formula=n+" · "+decimal(.2*6/n,2)+" l = "+decimal(s.balance,2)+" l";
  label(ctx,model.show?formula:"6 Minuten   ·   immer 0,2 l/min zu viel",380,356,{size:31,color:p.ink,face:"Fraunces",max:695});
}
exercise({lead:"Ein Durchflusssensor meldet bei jedem Messwert 0,2 l/min zu viel. Sogar mit geschlossenem Ventil. Betrachtet wird nur dieser konstante Fehler. Fehler = Anzeige minus wahrer Wert.",decoration:false,
  steps:[{tag:"Prognose",title:"Der Zeiger steht daneben",
    question:"Sechs Minuten lang ist das Ventil geschlossen. Wie viele Liter Zuwachs würde die Anzeige vortäuschen? Was musst du zu jedem angezeigten Ratenwert addieren, um ihn zu korrigieren?",
    ...sealed({paint:sensor,paper:"night",duration:2.1,alt:"Der Zeiger der Messingplatte steht trotz geschlossenem Ventil auf plus 0,2 Liter pro Minute.",
      explain:"Die Nullmessung liefert den Versatz. Nach Abzug von 0,2 Liter pro Minute steht der Zeiger auf null."}),
    fields:[number("error","Fehler der Bilanz",1.2,{unit:"l",wrong:"Multipliziere den Fehler pro Minute mit der gesamten Dauer."}),
      number("fix","Korrektur der Rate",-0.2,{unit:"l/min",wrong:"Addiere so viel, dass der Zeiger bei geschlossenem Ventil auf null zurückgeht."}),
      choice("move","Bei wechselndem Fluss in denselben sechs Minuten …",{none:"heben sich die Fehler automatisch auf.",same:"kommt derselbe Fehler zur Bilanz hinzu.",less:"ist nur der Fehler am letzten Messpunkt wichtig."},"same",
        {wrong:"Der Fehler hat auch beim Abfluss das gleiche Vorzeichen."})],
    hint:"Im Fehlermodell lautet die Anzeige q(t) + 0,2. Integriere die Differenz zur wirklichen Rate q(t).",
    solution:"Der Fehler beträgt +0,2 l/min · 6 min = +1,2 l. Die wahre Änderung ist hier null. Auch mit wechselndem q bleibt die Differenz der Raten konstant. Korrigiere jede Rate durch Addition von −0,2 l/min."},
  {tag:"Einwand",title:"Zehnmal so oft messen",
    question:"„Dann lese ich alle sechs Sekunden ab. Der Fehler wird zehnmal kleiner.“ Teile die sechs Minuten in 60 gleich breite Abschnitte. Bestimme den Fehler pro Abschnitt und für das Ganze. Wo liegt der Denkfehler?",
    widget:reveal({paint:split,paper:"linen",duration:4.7,alt:"Fehlerdiagramm mit sechs gleich hohen Streifen. Nur der erste ist hervorgehoben.",
      explain:"Sechs, zwölf und sechzig Streifen decken immer dasselbe Rechteck von sechs Minuten mal 0,2 Liter pro Minute ab."}),
    fields:[number("one","Fehler je Abschnitt",.02,{unit:"l",wrong:"Sechs Sekunden sind 6/60 Minuten. Berücksichtige die neue Breite."}),
      number("all","Bilanzfehler",1.2,{unit:"l",wrong:"Alle 60 Abschnitte haben einen positiven Fehler."}),
      choice("reason","Das Argument übersieht …",{sum:"die zehnfache Anzahl von Abschnitten.",root:"die Unabhängigkeit der Abweichungen.",time:"die ungleiche Dauer der 60 Abschnitte."},"sum",
        {wrong:"Die Dauer ist immer gleich. Der Zeiger weicht jedes Mal in dieselbe Richtung ab."})],
    hint:"Verfolge ein Rechteck. Was ändert sich an seiner Gesamtfläche, wenn du mehr senkrechte Trennlinien einzeichnest?",
    solution:"0,2 · 0,1 = 0,02 l pro Abschnitt. 60 · 0,02 l = 1,2 l. Allgemein ist n · 0,2 · 6/n = 1,2. Häufigeres Ablesen kann eine veränderliche Kurve besser auflösen. Der Nullpunktfehler bleibt."},
  {tag:"Kontrolle",title:"Die Richtung im Protokoll",
    question:"Nach sechs Minuten ergibt das unkorrigierte Integral −0,6 l. Der Anfangsbestand von 9 l ist genau bekannt. Bestimme die wirkliche Änderung und den Endbestand. Welche Maßnahmen helfen unter unseren Annahmen? Wähle alle passenden.",
    paper:"meadow",alt:"Anzeige a und wahre Rate q haben die Beziehung a gleich q plus 0,2. Das Integral von a über sechs Minuten ist minus 0,6.",
    paint({ctx,p}){
      label(ctx,"a(t) = q(t) + 0,2",380,99,{size:47,face:"Fraunces",color:p.other});
      integralLine(ctx,p,[integral(0,6,"a(t)","t"),"=","−0,6"],380,250);
    },
    fields:[number("delta","Wirkliche Änderung",-1.8,{unit:"l",wrong:"Die Anzeige war zu hoch. Der wahre Abfluss hat einen größeren Betrag."}),
      number("end","Endbestand",7.2,{unit:"l",wrong:"Addiere die vorzeichenbehaftete Änderung zum Anfang."}),
      multi("actions","Wirksame Korrekturen",{cal:"Den stabilen Versatz per Nullmessung bestimmen und die Rate berichtigen.",avg:"Mit derselben Fehlstellung hundertmal messen und mitteln.",log:"Nach der Integration den zeitlich aufsummierten Versatz abziehen."},["cal","log"],
        {wrong:"Denke an die Linearität des Integrals. Ein gleichbleibender Summand bleibt auch im Mittel erhalten."})],
    hint:"Die Bilanz aus der Anzeige ist um 1,2 l größer als die richtige. Die Korrektur ist vor oder nach der Integration möglich.",
    solution:"Wirklich sind es −0,6 − 1,2 = −1,8 l. Übrig bleiben 7,2 l. Unter der Annahme eines dauerhaft gleichen Versatzes wirken Nullabgleich und nachträglicher Abzug gleich. Bei Drift müsste man den zeitlichen Verlauf eigens untersuchen."}]});
