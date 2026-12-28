import { sequence } from "../../shared/math/stage/sequence.js";
import { nines } from "../../shared/math/scenes/nines.js";
import { digitCheck } from "../../shared/math/view/digit-check.js";
import { label } from "../../shared/math/view/draw.js";

function first({ctx,p,m}){
  nines(ctx,p,234,{ends:m.t>6});
  label(ctx,m.t<7?"234 Körner":m.t<15?"23 · 10 + 4":"4 = 2 · 2",380,342,{size:41,color:p.ink});
}
function tail({ctx,p,m}){
  const n=m.t<8?234:m.t<16?235:230;
  const since=m.t-(n===234?0:n===235?8:16);
  digitCheck(ctx,p,n,[2,5,10],{reveal:i=>Number(since>=1.35+.76*i)});
}
function apart({ctx,p,m}){
  nines(ctx,p,234,{openTens:m.range(3.8,5.7),openPlates:m.range(11.6,14.4),
    out:m.range(22.7,25.9),collect:m.range(28.5,29.3)});
}
function compare({ctx,p,m}){
  const n=m.t<16?234:m.t<40?132:135;
  const step=m.after(m.t<16?0:m.t<40?16:40);
  digitCheck(ctx,p,n,n===234?[3,9]:[2,3,9,6],{sum:step.range(.8,2),
    reveal:(i,d)=>d===6?step.range(n===132?11:4.7,n===132?11.8:5.5):step.stagger(i,.7,2.1,.42)});
}

sequence([
  {paint:first,paper:"linen",lines:[
    [0,"Passen 234 Körner in Zweiertüten? „Teilbar“ heißt, alle Tüten werden voll und es bleibt nichts übrig."],
    [7,"Jeder Hunderter besteht aus zehn Zehnern. Zusammen liegen hier 23 volle Zehner und vier einzelne Körner."],
    [15,"Jeder Zehner ergibt fünf Paare. Wir müssen also nur die vier Einzelnen prüfen. Sie bilden zwei Paare.","234 = 23 · 10 + 4"]
  ]},
  {paint:tail,paper:"meadow",lines:[
    [24,"Für Zweier passt am Ende 0, 2, 4, 6 oder 8. So eine Zahl heißt gerade. Vier reicht weder für fünf noch für zehn."],
    [32,"Ein Korn mehr. Jeder Zehner füllt zwei Fünfertüten. Zahlen mit 0 oder 5 am Ende sind durch fünf teilbar."],
    [40,"Nimm die letzten fünf weg. Am Ende steht 0. Jetzt passen alle drei Tütengrößen. Für Zehnertüten geht nur die 0."]
  ]},
  {paint:apart,paper:"linen",lines:[
    [48,"Zurück zu 234. Wie steht es mit Neunertüten? Bei jedem Zehner bleibt genau ein Korn neben einer vollen Tüte.","10 = 9 + 1"],
    [57,"Auch bei hundert bleibt eines. Schau auf die zehn kurzen Reihen und dann auf die letzte Spalte rechts. Das sind elf Neuner.","100 = 11 · 9 + 1"],
    [66,"Von jeder Hunderterplatte und jedem Zehnerstab nehmen wir dieses eine Korn. Die vier Einzelnen kommen mit.","2 + 3 + 4 = 9"],
    [75,"Das ist die Quersumme, die Summe der Ziffern. Hier füllt sie selbst noch eine Neunertüte. Alle 234 gehen auf.","234 = 25 · 9 + 9"]
  ]},
  {paint:compare,paper:"meadow",lines:[
    [84,"Jede Neunertüte lässt sich in drei Dreiertüten aufteilen. Darum muss auch für die 3 nur die Quersumme geprüft werden."],
    [92,"Auch bei 1 000, 10 000 und so weiter stehen nach Abzug von eins lauter Neunen. Sie bilden volle Neunertüten.","999 = 111 · 9"],
    [100,"Bei 132 ist die Quersumme 6. Das reicht für zwei Dreiergruppen. Durch neun geht die 6 nicht.","1 + 3 + 2 = 6"],
    [109,"Für Sechsertüten müssen Zweier und Dreier passen. 132 ist gerade und durch drei teilbar. Zwei Dreier ergeben einen Sechser.","132 = 22 · 6"],
    [117,"Die Dreiertüten müssen paarweise aufgehen. Eine einzelne am Ende würde die Zahl ungerade machen."],
    [124,"135 geht durch drei und neun. Die Endziffer ist ungerade. Eine Dreiertüte findet keinen Partner.","135 = 22 · 6 + 3"]
  ]}
],{cover:70.4});
