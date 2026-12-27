import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { waterGate } from "../../shared/math/scenes/water-gate.js";
import { waterParcel } from "../../shared/math/models/water-parcel.js";
import { measuringChannel } from "../../shared/math/scenes/measuring-channel.js";
import { pondBench,pierGauge } from "../../shared/math/scenes/pond-bench.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";
import { box,line,polygon,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const gate=waterGate({seed:210}),channel=measuringChannel(waterParcel(4,0,1,2));
const bench=pondBench(),clock=track([0,0],[4,0],[22,3,linear],[24,3],[30,4,linear]);
const sunlight=m=>m.reduced?0:m.t;
function weir({ctx,m}){
  const u=.02+.81*m.range(1,19,linear),v=u+1/6;
  gate.draw(ctx,sunlight(m),u,{withLeaf:false});
  const edge=k=>Array.from({length:25},(_,i)=>gate.position(u+(v-u)*i/24,k));
  polygon(ctx,[...edge(-1),...edge(1).reverse()],"#ffd459b8");
  for(const s of [u,v])line(ctx,[gate.position(s,-1),gate.position(s,1)],"#fff5ce",3.3);
  const x=gate.position((u+v)/2)[0];
  box(ctx,x-39,178,78,44,"#10342cdf",15,"#ffeb8e");
  label(ctx,"1 l",x,201,{size:29,color:"#ffdd78",face:"Fraunces"});
}
function glass({ctx,p,m}){
  const t=m.reduced?Math.floor(clock(m.t)*2)/2:clock(m.t);
  const zoom=m.reduced?1:1+.078*(m.range(4,10)-m.range(16,21));
  channel.draw(ctx,p,sunlight(m),t,{zoom});
  box(ctx,31,309,178,54,"#113332ea",15);
  label(ctx,decimal(t,2)+" min",120,335,{size:27,color:"#fff2c7"});
}

function panels(coefficients){
  const model=quadraticStock(coefficients,0,4);
  const pair=stockPanels(model,{stockRange:[0,8],rateRange:[-2,2],view:[332,56,359,280]});
  return ({ctx,p,m})=>{
    const t=m.reduced?Math.min(4,Math.max(0,Math.floor((m.t-1)/4))):4*m.range(1,17,linear);
    bench(ctx,p,sunlight(m));
    pierGauge(ctx,107,model.at(t).value,{h:236,y:345,capacity:8,marks:[0,2,4,6,8]});
    box(ctx,247,9,506,382,p.paper,17,p.other);
    pair.paint(ctx,p,t,{rateShow:m.arrive(.2),tangent:m.arrive(.6),areas:1,full:false});
  };
}
sequence([
  {paint:weir,paper:"meadow",lines:[
    [0,"Am Wehr fängt die Sonne ein Stück Bach ein. Die goldene Spur steht für genau einen Liter Wasser."],
    [6,"Wir denken uns den Bach gleich tief. Wo das Wehr den Strom verengt, streckt sich das goldene Band."],
    [13,"Hinter dem Wehr wird es kürzer und breiter. Immer noch derselbe Liter. Wir verfolgen ihn ohne Vermischung bis zum Messglas."]
  ]},
  {paint:glass,paper:"tide",lines:[
    [20,"Das Rohr fasst vier Liter und ist schon voll. Ganz hinten am Eingang liegt unser Liter. Im Glas stehen zwei weitere."],
    [26,"Pro Minute schiebt ein Liter nach. Obwohl das Gold noch im Rohr steckt, steigt der Pegel sofort."],
    [35,"Vorn weichen erst drei Liter klares Wasser ins Glas aus. An der Skala sind es dann schon fünf."],
    [42,"Jetzt berührt das Gold den Auslass. Eine Minute lang tritt es unten ein und hebt das Wasser darüber an."],
    [48,"Die beiden goldenen Mengen ergeben zusammen stets einen Liter. Am Ende steht die Skala auf sechs."]
  ]},
  {paint:panels([2,1]),paper:"linen",lines:[
    [52,"Noch einmal dieselben vier Minuten. Die Wasserlinie aus Klasse 8 wird zur Kurve des Vorrats."],
    [58,"Dazu kommt die Steigung aus Klasse 11. Die untere Spur bleibt waagerecht. Jede Minute bringt genau gleich viel Wasser."],
    [65,"Der Streifen wächst vier Minuten lang. Zu den zwei Litern vom Anfang kommen vier hinzu.","2 l + 4 l = 6 l"]
  ]},
  {paint:panels([6,2,-.5]),paper:"linen",lines:[
    [70,"Jetzt startet die Uhr neu. Sechs Liter sind da. Der Zufluss beginnt bei zwei Litern pro Minute und lässt stetig nach."],
    [77,"Bei Minute zwei liegt die Tangente waagerecht. Dann kehrt sich der Strom um."],
    [84,"Die Skala sinkt. Unter der Zeitachse taucht ein zweites Dreieck auf."],
    [89,"Wieder sechs Liter. Wie viel Bewegung kann sich in einer unveränderten Anzeige verbergen?"]
  ]}
],{cover:32});
