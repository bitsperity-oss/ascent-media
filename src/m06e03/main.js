import { sequence } from "../../shared/math/stage/sequence.js";
import { decimalDivision } from "../../shared/math/models/decimal-division.js";
import { writtenDecimals } from "../../shared/math/view/written-decimals.js";

function divide(n,d,times,{first,close,bar,notes}){
  const q=decimalDivision(n,d);
  return ({ctx,p,m,index})=>{
    const rows=times.map(([a,b,c])=>({down:m.arrive(a,1.4),take:m.arrive(b,.74),leave:m.arrive(c,.78)}));
    writtenDecimals(ctx,p,q,{whole:m.arrive(first,.7),zeros:m.t>=close?3:0,
      rows,bar:bar?m.arrive(bar,.8):0,note:notes[index]});
  };
}
const end=divide(3,8,[[17.7,20.6,25.6],[33.4,36.4,40.2],[48,50.6,54]],{
  first:9,close:16,notes:["drei Meter","kein ganzer Meter","30 Zehntel","6 Zehntel übrig",
    "60 Hundertstel","4 Hundertstel übrig","40 Tausendstel","Rest null","endlich"]});
const repeat=divide(2,3,[[7.1,9.5,13.2],[20.45,22.6,25.15],[31,32.7,34.7]],{
  first:1.6,close:6,bar:51,notes:["zwei Meter","20 Zehntel","wieder 2 übrig","wieder 2 übrig",
    "wieder 2 übrig","derselbe Rest","Periode 6","0,666 …"]});
sequence([{paint:end,paper:"linen",lines:[
  [0,"Drei Meter Band, acht gleich lange Stücke. Die Länge eines Stücks ist drei Achtel Meter. Der Bruchstrich bedeutet auch geteilt durch.","3/8 = 3 : 8"],
  [8,"Kein Stück kann einen ganzen Meter lang sein. Schreibe null vor das Komma. Alle drei Meter sind noch zu verteilen."],
  [16,"Wir schreiben 3,000 Meter. Drei Meter sind dreißig Zehntelmeter. Die erste Null kommt herunter. Acht passt dreimal in dreißig."],
  [25,"Dreimal acht sind vierundzwanzig. Von den dreißig Zehnteln bleiben sechs. Rechts steht die Probe für diese Stelle.","30 − 24 = 6"],
  [33,"Die sechs Zehntel werden zu sechzig Hundertsteln. Siebenmal acht ist 56, achtmal acht wäre schon 64."],
  [40,"Ziehe 56 ab. Jetzt sind noch vier Hundertstel zu verteilen. Ohne diesen Rest wäre unser Stück zu kurz.","60 − 56 = 4"],
  [47,"Vier Hundertstel sind vierzig Tausendstel. Wie oft passt acht hinein? Genau fünfmal."],
  [54,"Fünfmal acht sind vierzig. Jetzt bleibt nichts übrig. Bei Rest null können wir aufhören.","40 − 40 = 0"],
  [60,"Drei Achtel Meter sind genau 0,375 Meter. Eine solche Dezimaldarstellung heißt endlich.","3/8 = 0,375"]
]},{paint:repeat,paper:"linen",lines:[
  [67,"Zwei Meter, drei gleiche Stücke. Wieder ist jedes kürzer als ein Meter.","2/3 = 2 : 3"],
  [73,"Die zwei Meter sind zwanzig Zehntel. Sechsmal drei sind achtzehn. Die erste Nachkommastelle ist sechs."],
  [80,"Ziehe achtzehn ab. Zwei Zehntel sind übrig. Die Restzahl ist wieder zwei. Nur die Einheit ist kleiner.","20 − 18 = 2"],
  [87,"Aus zwei Zehnteln werden zwanzig Hundertstel. Wieder passt drei sechsmal hinein, wieder bleiben zwei Hundertstel."],
  [97,"Und noch einmal. Zwanzig Tausendstel, achtzehn verteilt, zwei übrig. Siehst du, was den nächsten Schritt festlegt?"],
  [106,"Gleicher Rest, gleicher Teiler, wieder eine Null herunter. Das ergibt zwingend dieselbe nächste Ziffer und denselben Rest."],
  [116,"Der Strich über der Sechs sagt, dass sie sich ohne Ende wiederholt. Lies „null Komma Periode sechs“."],
  [125,"Zwei Drittel sind also mehr als 0,66. Bei drei Stücken zu je 0,66 m blieben zwei Zentimeter übrig.","3 · 0,66 m = 1,98 m"]
]}],{cover:61});
