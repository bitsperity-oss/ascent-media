import { sequence } from "../../shared/math/stage/sequence.js";
import { measureCups } from "../../shared/math/models/cup-measure.js";
import { measuringShelf } from "../../shared/math/scenes/measuring-shelf.js";

const q=measureCups([3,4],[2,5]),rack=measuringShelf(q);
function measure({ctx,m,index}){
  let passed=0;
  for(let i=0;i<q.total;i++){
    const first=i<q.steps;
    passed+=m.stagger(first?i:i-q.steps,1.1,first?47:75,.95);
  }
  const header=["3/4 l im Krug","2/5 l pro Becher","Viertel und Fünftel","1 Streifen = 1/20 l",
    "3/4 l = 15/20 l","2/5 l = 8/20 l","8 Streifen im Becher","7 Streifen im Krug",
    "noch ein Becher","7/20 l übrig","7 von 8 im Becher","1 + 7/8 Füllungen",
    "nur ein voller Becher","es fehlt 1/20 l"][index];
  const caption=["Wie viele Becher werden voll?","Die Größe steht fest.","Welche Einheit passt zu beiden?",
    "zwanzig gleiche Teile pro Liter","drei Gruppen mit je fünf Streifen",
    "ein voller Becher hat acht Streifen","der erste Becher ist voll","15 − 8 = 7",
    "Reicht es für einen zweiten?","Bezug auf einen Liter","Bezug auf einen Becher",
    "die gesamte Saftmenge","am Stand zählt nur der volle Becher","es fehlt 1/8 Becher"][index];
  const tags=m.t<46?["2/5 l"]:m.t>=84?["voll","fast voll"]:m.t>=56&&m.t<74?["voll"]:[];
  rack(ctx,{count:m.t<72?1:2,fine:m.range(26,29),passed,header,caption,tags,mark:m.range(94,96)});
}
sequence([{paint:measure,paper:"linen",lines:[
  [0,"Drei Viertel Liter Apfelsaft sind noch da. Am Stand darfst du nur für einen vollen Becher einen Bon nehmen."],
  [8,"In jeden Becher passen zwei Fünftel Liter. Hier steht die Portion fest. Gesucht ist, wie oft sie in den Vorrat passt.","3/4 l : 2/5 l"],
  [17,"Wir könnten die Höhe vergleichen. Die Gefäße sind gleich breit und tief. Aber wie zählen wir Viertel und Fünftel in derselben Einheit?"],
  [26,"Teile den Liter in zwanzig gleiche Schichten. Vier mal fünf ergibt zwanzig. Beide Mengen passen auf diese Skala.","1/4 = 5/20"],
  [35,"Im Krug besteht jedes der drei Viertel aus fünf Streifen. Zusammen sind das fünfzehn.","3/4 l = 15/20 l"],
  [44,"Ein Fünftel hat vier Streifen. Für zwei Fünftel brauche ich acht. Zähl mit, wie sie in den Becher wandern.","2/5 l = 8/20 l"],
  [56,"Acht Streifen haben genau gepasst. Einen Bon dürfen wir schon nehmen. Wie viel bleibt im Krug?"],
  [64,"Fünfzehn Streifen waren es, acht haben wir abgefüllt. Bleiben sieben Streifen im Krug.","15/20 l − 8/20 l = 7/20 l"],
  [72,"Jetzt kommt der zweite Becher. Die letzten sieben Streifen wandern hinein. Schau genau auf die Lücke oben."],
  [83,"Gemessen am Liter sind es sieben von zwanzig Streifen. Das ist der Rest in Litern.","7/20 l"],
  [92,"Und gemessen am Becher? Der fasst acht Streifen. Sieben füllen also sieben Achtel des Bechers.","7/20 l : 8/20 l = 7/8"],
  [102,"Der ganze Saft entspricht einer vollen und sieben Achteln einer weiteren Füllung. Wir zählen in Bechergrößen.","15 : 8 = 1 + 7/8"],
  [112,"Für den Verkauf zählt jeder ganz volle Becher. Wir dürfen nur einen Bon annehmen. Aufrunden würde zu viel versprechen."],
  [122,"Zum zweiten vollen Becher fehlt ein Streifen. Das ist ein Zwanzigstel Liter und zugleich ein Achtel des Bechers.","1/8 · 2/5 l = 1/20 l"]
]}],{cover:100});
