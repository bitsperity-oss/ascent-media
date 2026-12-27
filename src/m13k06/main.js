import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,term,number } from "../../shared/math/tasks/answer.js";
import { equivalent } from "../../shared/math/core/expression.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { dot,line } from "../../shared/math/view/draw.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { levelEnvelope } from "../../shared/math/models/level-envelope.js";
import { envelopePlot } from "../../shared/math/view/level-envelope.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const g=plane([0,2],[1,3.5],[95,61,562,251]);
const read=({height=8})=>height/4;
const sketch=handles({paper:"tide",axes:"y",alt:"Die Prognose liegt bei 2 m. Verschiebe die Höhe in der Mitte. Beide Modelle müssen die Randmessungen treffen.",
  controls:[{key:"height",min:4,max:14,start:8,label:"Höhe bei t = 1",format:n=>decimal(n/4)+" m"}],
  describe:v=>"Deine Kurve erreicht nach einer Stunde "+decimal(read(v))+" m.",
  points:v=>[{at:g.point(1,read(v)),pick:(_,y)=>({height:g.model(0,y)[1]*4})}],
  paint({ctx,p,model}){
    chart(ctx,p,g,{dx:.5,dy:.5,xTitle:"t in h",yTitle:"Höhe in m  ·  Ausschnitt"});
    const k=read(model.positions)-2;
    curve(ctx,g,t=>2+k*t*(2-t),p.mark,{width:5});
    line(ctx,[g.point(0,2),g.point(2,2)],p.other,3.5,[9,8]);
    for(const t of [0,2])dot(ctx,...g.point(t,2),8,p.other,p.ink,1.8);
    dot(ctx,...g.point(1,k+2),13,p.glow,p.ink,3.2);
  }});
const bounds=levelEnvelope([{t:0,value:5},{t:4,value:5}],1.5);
const thermal=envelopePlot(bounds, [1,9],{dx:1,dy:2,yTitle:"Temperatur in °C"});
shortTest({decoration:false,lead:"Die Prognose meldet ganztägig 2 m. Zwei exakte Ablesungen um 8 und 10 Uhr zeigen jeweils 2 m. Der Bericht hält den Tageshöchststand von 2 m damit für bewiesen.",
  steps:[{title:"Hält der Beleg?",question:"Zeichne zu der gestrichelten Prognose einen Gegenverlauf, indem du den Punkt in der Mitte ziehst. Widerlege den Schluss schon für diese zwei Stunden. Gib den Term deiner Kurve an. t zählt die Stunden seit 8 Uhr.",
    widget:sketch,validate:v=>read(v)===2?"Noch decken sich die Spuren. Verschiebe die Mitte.":read(v)<2?"Auch diese Kurve hat ihr Maximum bei 2 m. Widerlege genau das Maximum.":null,
    fields:[term("f","Dein Term f(t)","t","",{check:(raw,v)=>equivalent(raw,"2+("+(v.height??8)+"-8)/4*t*(2-t)","t"),
      wrong:"Prüfe außer den beiden Randwerten deinen eigenen Wert in der Mitte. Welcher Faktor vor t(2 − t) liefert ihn?"}),
      choice("claim","Was ist belegt?",{yes:"Die Messungen beweisen den Tageshöchststand.",more:"Es gab sicher einen höheren Wert.",open:"Das Maximum ist offen, schon zwischen 8 und 10 Uhr und auch im übrigen Tagesverlauf."},"open",
        {wrong:"Ein mögliches Gegenbeispiel widerlegt die Begründung. Ist es selbst eine Beobachtung?"}),
      choice("plan","Was könnte eine obere Schranke begründen?",{line:"Eine glattere Zeichnung.",range:"Engere Messabstände über den ganzen Tag und eine begründete Grenze der Änderung in jedem Zeitstück.",twice:"Dieselben zwei Uhrzeiten noch einmal ablesen."},"range",
        {wrong:"Welche Information beschränkt gerade die Lücken im Tagesverlauf?"})],
    hint:"t(2 − t) verschwindet an beiden Rändern und ist bei t = 1 genau eins. Addiere ein geeignetes Vielfaches davon zur Prognose.",
    solution:"Für jede gewählte mittlere Höhe H > 2 ist f(t) = 2 + (H − 2)t(2 − t) ein Gegenbeispiel. Beide Endwerte sind 2, das Maximum ist H. Außerhalb kann die Kurve bei 2 bleiben. Auch die Prognose ist möglich. Zur Absicherung braucht man Daten und begründete Regeln für die Lücken des ganzen Tages."}]},
  {title:"Eine kalte Nacht",question:"Ein Sensor misst um Mitternacht und um 4 Uhr exakt 5 °C. In jeder Zeitspanne beträgt die Änderung höchstens 1,5 °C je Stunde in beide Richtungen. Was ist die tiefste erreichbare Temperatur im vierstündigen Fenster? Und was weißt du über Frost unter 0 °C?",
    widget:reveal({paper:"night",alt:"Zwei Punkte bei 5 Grad Celsius im Zeitabstand von vier Stunden.",
      explain:"Die Schnittmenge der beiden Fächer reicht nach zwei Stunden bis 2 Grad Celsius hinunter.",
      paint({ctx,p,m,model}){thermal.paint(ctx,p,{title:"Mitternacht bis 4 Uhr",intersection:model.show?m.range(0,2):0,fans:model.show?[m.range(0,1),m.range(.7,1.8)]:[]});}}),
    fields:[number("temp","Tiefste mögliche Temperatur",bounds.trough.lo,{unit:"°C",wrong:"Wähle die nähere Messung. Wie groß kann der zeitliche Abstand zu ihr höchstens sein?"}),
      number("time","Zeit des tiefstmöglichen Werts nach Mitternacht",bounds.trough.t,{unit:"h",wrong:"Suche den Zeitpunkt, der von beiden Ablesungen möglichst weit entfernt ist."}),
      choice("cold","Folgerung",{yes:"Frost ist für die ganze Nacht ausgeschlossen.",no:"Im Vierstundenfenster ist Frost ausgeschlossen. Über die restliche Nacht fehlen Angaben.",possible:"Frost ist im Fenster möglich, da vier Stunden für den Rückgang reichen."},"no",
        {wrong:"Die Temperatur muss nach vier Stunden wieder 5 °C erreichen. Halte auch die Grenzen des angegebenen Zeitfensters ein."})],
    hint:"Zeichne von beiden Messpunkten eine fallende Begrenzung zur Mitte. Die höhere der beiden unteren Grenzen entscheidet.",
    solution:"Zur näheren Messung sind es höchstens zwei Stunden. 5 − 2 · 1,5 = 2 °C sind erreichbar, indem die Temperatur bis 2 Uhr mit 1,5 °C pro Stunde fällt und danach genauso schnell steigt. Im Messfenster ist Frost ausgeschlossen. Eine Aussage über die ganze Nacht folgt daraus nicht."});
