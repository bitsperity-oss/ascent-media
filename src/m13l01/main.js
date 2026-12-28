import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { roofJourney } from "../../shared/math/scenes/roof-journey.js";
import { spillBench } from "../../shared/math/scenes/spill-bench.js";
import { overflowRun } from "../../shared/math/models/overflow-run.js";
import { overflowTrace } from "../../shared/math/view/overflow-trace.js";
import { box,group,label } from "../../shared/math/view/draw.js";

const garden=roofJourney(),run=overflowRun(),bench=spillBench(run),trace=overflowTrace(run);
const clock=decimalTrack(2,[0,0],[6,0],[20,2,linear],[28,run.first,linear],[33,3,linear],[45,4,linear],[49,4],[61,6,linear]);
const focus=track([0,0],[19,0],[23,1],[26,1],[28,0],[55,0],[58,1],[65,1],[68,0]);
function valley({ctx,p,m}){
  const t=m.at(clock),r=run.at(t),k=m.at(focus);
  const panel=k===1?trace:overflowTrace(run,{x:245-159*k});
  if(k<1){
    const time=m.reduced?0:m.t;
    bench.draw(ctx,p,t?r:{...r,q:0},time,{golden:true,measure:1-k,labels:t>0&&k<.18,clock:t>0&&k<.18,cap:k<.18?"12 l":"",
      point:(bench.edge-10)*(1-k)+panel.g.x(t)*k});
    if(t===0){
      box(ctx,142,267,381,46,"#15332fed",7);
      label(ctx,"Am Anfang    ·    5 l",333,290,{size:31,color:"#fff2d6"});
    }
  }
  if(k>0)group(ctx,{opacity:k},()=>{
    box(ctx,0,0,760,400,p.paper);
    panel.paint(ctx,p,t,{compare:t>4,spill:true,head:k>.65,focus:k===1});
  });
}
sequence([
  {paint:({ctx,m})=>garden.bead(ctx,m),lines:[
    [0,"Im Tropfen hängt ein ganzes Tal. Entdeckst du das Dach aus Klasse sieben?"]]},
  {paint:({ctx,m})=>garden.roof(ctx,m),lines:[
    [7,"Folge dem goldenen Punkt. Auf dem Glas beginnt sein Weg zur Rinne."],
    [14,"Regenhöhe mal waagerechte Auffangfläche. So fanden wir damals das Volumen."],
    [21,"Im Rohr mischt sich das Wasser. Die Spur eines einzelnen Tropfens verlieren wir. Seine Menge können wir weiterverfolgen."]]},
  {paint:valley,paper:"night",lines:[
    [30,"Heute untersuchen wir ein neues Becken am Teich. Fünf Liter warten unter dem Rohr. Zwölf passen hinein."],
    [36,"Die Uhr läuft. Wasser strömt hinein. Der Pegel steigt an der vertrauten Messlatte."],
    [43,"Der Strahl wird dünner. Noch wächst der Vorrat. Mit jeder Minute ein wenig langsamer."],
    [51,"Die Höhe wird zur oberen Zeitkurve. Darunter siehst du die äußere Rate. Sie ist noch positiv."],
    [58,"Jetzt erreicht der Wasserspiegel den Rand. Vom nächsten Tropfen an zählt ein zweites Glas mit."],
    [65,"Schau nach rechts. Im großen Becken rührt sich die Wasserlinie nicht. Nebenan steigt sie."],
    [73,"Der Zulauf versiegt bei Minute vier. Das kleine Glas hält fest, was über den Rand ging."],
    [79,"Die Strömung kehrt sich um. Links läuft Wasser ab. Rechts bleibt das Glas gefüllt."],
    [87,"Die gestrichelte Spur über der durchgezogenen Kurve gehört zum Gedankenexperiment ohne Rand. Woher kommt der Abstand?"],
    [94,"In unserem Becken fehlt ein Liter gegenüber dieser Rechnung. Wie früh hättest du seinen Weg vorhersagen können?"]]}
],{cover:2.4});
