import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { intervalStrands } from "../../shared/math/view/interval-strands.js";
import { meanProcedure,meanTrials } from "../../shared/math/models/mean-interval.js";
import { label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const sensor=meanTrials(12,meanProcedure(16,2),20,{seed:147});
const lengths=meanTrials(35,meanProcedure(9,3),8,{seed:1});
function rehearsal(sample,limits,unit,step){
  const {rows,mu,hits,count}=sample;
  const plot=intervalStrands(rows,mu,{limits,view:[55,48,650,243]});
  const list=rows.map(({lo,hi},i)=>(i+1)+". "+decimal(lo,2)+" bis "+decimal(hi,2)).join(". ");
  return reveal({paper:"night",duration:2.4,
    alt:"Senkrechte bei μ = "+mu+" "+unit+". Intervalle von oben nach unten, Grenzen gerundet. "+list+".",
    explain:hits+" von "+count+" Intervallen erreichen den festen Wert "+mu+".",
    paint({ctx,p,m,model}){
      plot.paint(ctx,p,{miss:model.show?p.mark:p.other,pin:p.mark,dashed:model.show,
        opacity:({i,hit})=>hit&&model.show?1-.56*m.stagger(i,1.3/count,0,.82):1});
      plot.scale(ctx,p,{step});
      label(ctx,"μ = "+mu+" "+unit,plot.x,25,{size:25,color:p.mark,weight:600});
      label(ctx,model.show?hits+" von "+count+" enthalten μ":count+" unabhängige Reihen",380,365,{size:26,color:p.ink});
    }});
}
shortTest({decoration:false,lead:"Wir simulieren unabhängige Normalmessungen mit bekanntem σ. Das Verfahren für μ verwendet das exakte 95-%-Quantilpaar mit je 2,5 % Randfläche.",
  steps:[{title:"Gilt das Niveau für jeden Block?",
    question:"In der Simulation ist μ = 12 °C. Jedes der 20 Intervalle stammt aus einer neuen Reihe. Wie viele erreichen die Linie? Was verändert sich bei den Wiederholungen und was sagen die 95 %?",
    widget:rehearsal(sensor,[9.5,14.5],"°C",1),fields:[
      number("hits","Treffer unter 20",sensor.hits,{wrong:"Zähle die Intervalle, die vollständig neben der Linie liegen. Ziehe diese Zahl von 20 ab."}),
      choice("move","Was variiert?",{both:"Die wahre Temperatur und die Lage des Intervalls.",band:"Der Stichprobenmittelwert und damit die Grenzen. Der Parameter bleibt fest.",
        line:"Das Intervall bleibt fest, die senkrechte Linie wandert."},"band",
        {wrong:"Bei jeder neuen Reihe ändert sich die Stichprobe. Welche Größe haben wir in der Simulation fest vorgegeben?"}),
      choice("meaning","Bedeutung des Niveaus",{long:"Unter diesen Voraussetzungen enthalten langfristig etwa 95 % der so gebildeten Intervalle den wahren Mittelwert.",
        block:"Genau 19 Intervalle in jedem Block aus 20 müssen die Linie erreichen.",
        single:"In jedem berechneten Intervall liegen 95 % der Einzelmessungen."},"long",
        {wrong:"Die Trefferzahl eines kurzen Versuchs ist zufällig. Auf welche Größe zielt das ganze Verfahren?"})],
    hint:"Zähle die Ausnahmen und vergleiche die beobachtete Quote mit dem langfristigen Zielwert.",
    solution:"Reihe 13 und 18 verfehlen die Linie. 18 von 20 ergeben hier 90 %. Die Grenzen entstehen aus zufälligen Daten, μ bleibt fest. Unter dem Modell überdecken langfristig etwa 95 % der Intervalle den Parameter. Auch ein Block mit 18 Treffern kommt vor."}]},
  {title:"Eine neue Längenmessung",
    question:"Acht neue Reihen bei μ = 35 mm. Dasselbe Verfahren hat unter dem Modell exakt 95 % Überdeckung. Wie viele Intervalle verfehlen hier die Linie? Wie viele Fehlschläge sind bei 200 weiteren unabhängigen Reihen zu erwarten? Was gilt für das bereits berechnete sechste Intervall?",
    widget:rehearsal(lengths,[30,40],"mm",2),fields:[
      number("miss","Fehlschläge unter acht",lengths.misses,{wrong:"Gesucht sind die Abschnitte, die 35 nicht erreichen."}),
      number("expected","Erwartete Fehlschläge unter 200",10,{wrong:"Nimm das Gegenereignis zum Treffer und multipliziere seinen Anteil mit 200."}),
      choice("six","Intervall Nummer sechs",{prior:"Nach der Berechnung liegt μ mit 95 % Wahrscheinlichkeit darin.",
        blocked:"Nach so einem Fehlschlag muss das nächste Intervall treffen.",
        fixed:"Es enthält den festen Wert 35 nicht. Das Niveau beschreibt das Verfahren bei Wiederholungen."},"fixed",
        {wrong:"Vergleiche die untere Grenze des sechsten Intervalls mit der bekannten Linie. Was steht nach der Berechnung schon fest?"})],
    hint:"Zähle von oben. Für den Erwartungswert der Fehlschläge unter 200 brauchst du die Modellwahrscheinlichkeit für einen Fehlschlag.",
    solution:"Genau das sechste Intervall liegt vollständig rechts von 35. Sein linker Rand ist etwa 35,23 mm. Die erwartete Zahl der Fehlschläge in 200 neuen Reihen ist 200 · 0,05 = 10. Das ist ein Erwartungswert. Die konkrete Zahl kann davon abweichen."});
