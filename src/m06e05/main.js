import { sequence } from "../../shared/math/stage/sequence.js";
import { columnWork } from "../../shared/math/models/column-work.js";
import { cashDrawer } from "../../shared/math/scenes/cash-drawer.js";

const cash=cashDrawer();
const sale=columnWork(176,"+",48),back=columnWork(sale.answer,"−",48);
function add({ctx,p,m}){
  const [small,big]=sale.steps;
  const put=m.range(20.5,23),a=m.range(28.8,32.5),b=m.range(39.3,42.9);
  const counts=put===0?sale.left:a<1?sale.start:b<1?small.after:big.after;
  const active=m.t<17?-1:m.t<34?0:m.t<44?1:m.t<54?2:-1;
  cash(ctx,p,sale,{counts,active,adding:put<1?put:0,trade:(b>0?big:small).changes[0],
    u:b>0?b:a,written:m.t>=47?3:b===1?2:a===1?1:0,
    notes:[null,a===1?1:null,b===1?1:null]});
}
function subtract({ctx,p,m}){
  const [a,b,c]=back.steps;
  const first=m.range(9.1,12.5),second=m.range(25.6,28.7);
  const moves=[m.range(17.3,19.1),m.range(33.1,35),m.range(38,39.6)];
  const written=moves.filter(u=>u===1).length;
  const counts=written>1?[a,b,c][written-1].after:
    second===1?b.ready:written===1?a.after:first===1?a.ready:back.left;
  const notes=second===1?[14,11,1]:first===1?[14,1,null]:[];
  cash(ctx,p,back,{counts,active:m.t<22?0:m.t<37?1:m.t<43?2:-1,written,
    trade:(second>0?b:a).changes[0],u:second>0?second:first,notes,cross:notes.map(v=>v!==null),
    remove:moves.find(u=>u>0&&u<1)??0});
}
sequence([{paint:add,paper:"linen",lines:[
  [0,"Für die Samen liegen 1 Euro und 76 Cent in der Schale. Das Schild kostet weitere 48 Cent. Reicht ein Zweieurostück?"],
  [8,"Überschlag mit runden Beträgen. Etwa 1,80 Euro und knapp 50 Cent sind rund 2,30 Euro. Zwei Euro reichen wohl kaum."],
  [17,"48 Cent sind 0,48 Euro. Beide Kommas stehen untereinander. So stehen die Centstücke in den passenden Spalten.","1,76 € + 0,48 €"],
  [25,"Rechts liegen sechs und acht einzelne Centstücke. Tausche zehn der vierzehn Cent in ein Zehncentstück. Vier bleiben rechts.","6 + 8 = 14"],
  [34,"In der Mitte liegen jetzt sieben, vier und das neue Zehncentstück. Die kleine Eins oben zeigt den Übertrag.","7 + 4 + 1 = 12"],
  [42,"Zehn Münzen zu zehn Cent ergeben einen Euro. Zwei Zehncentstücke bleiben. Der neue Euro kommt zum ersten dazu."],
  [51,"Zwei Euro, zwei Zehncentstücke, vier einzelne Cent. 2,24 Euro liegen nah an der Schätzung von 2,30 Euro.","1,76 € + 0,48 € = 2,24 €"]
]},{paint:subtract,paper:"linen",lines:[
  [61,"Das Schild geht zurück. Ziehe 48 Cent von 2,24 Euro ab. In der rechten Schale liegen nur vier einzelne Cent. Wir brauchen acht.","2,24 € − 0,48 €"],
  [69,"Wechsle ein Zehncentstück in zehn einzelne Cent. So liegen rechts vierzehn und in der Mitte noch ein Zehncentstück."],
  [77,"Gib acht Cent zurück. Sechs bleiben. Jetzt fehlen noch vier Zehncentstücke. In der Mitte liegt nur eines.","14 − 8 = 6"],
  [85,"Wechsle einen der beiden Euro in zehn Münzen zu zehn Cent. Zusammen mit dem einen sind es jetzt elf. Ein Euro bleibt links."],
  [93,"Von elf Zehncentstücken gehen vier weg. Sieben bleiben. Ganze Euro brauchen wir für die Rückgabe keine.","11 − 4 = 7"],
  [103,"Wir haben wieder 1,76 Euro. Das war der Preis der Samen. An den Münzen siehst du, was ein Übertrag über das Komma bedeutet.","2,24 € − 0,48 € = 1,76 €"]
]}],{cover:56});
