import { sequence } from "../../shared/math/stage/sequence.js";
import { columnWork } from "../../shared/math/models/column-work.js";
import { columnTrades } from "../../shared/math/scenes/column-trades.js";

const sum=columnWork(178,"+",225),difference=columnWork(sum.answer,"−",178);
function together({ctx,p,m}){
  const [ones,tens]=sum.steps;
  const join=m.range(16.4,18.3),roll=m.range(30.4,34.6),fold=m.range(46.9,51);
  const counts=join===0?sum.left:roll<1?sum.start:fold<1?ones.after:tens.after;
  const active=m.t<6?-1:m.t<15?1:m.t<37?0:m.t<54?1:m.t<62?2:-1;
  const u=fold>0?fold:roll;
  const trade=(fold>0?tens:ones).changes[0];
  const notes=[null,roll===1?1:null,fold===1?1:null];
  columnTrades(ctx,p,sum,{counts,active,notes,written:m.t>=57?3:fold===1?2:roll===1?1:0,
    add:join<1?join:0,trade,u});
}
function apart({ctx,p,m}){
  const [ones,tens,hundreds]=difference.steps;
  const age=m.t,first=m.range(15.6,20),second=m.range(25.3,29.8);
  const drop=[m.range(38.7,40.5),m.range(46.4,48.2),m.range(54.2,56)];
  const written=drop.filter(t=>t===1).length;
  const active=age<9?0:age<23?1:age<45?0:age<53?1:age<61?2:-1;
  const trade=ones.changes[second>0?1:0];
  const u=second>0?second:first;
  const notes=second===1?ones.ready:first===1?[null,10,3]:[];
  const counts=written?[ones,tens,hundreds][written-1].after:
    second===1?ones.ready:first===1?ones.changes[0].after:difference.start;
  const cross=notes.map(n=>n!==null);
  const remove=drop.find(t=>t>0&&t<1)??0;
  columnTrades(ctx,p,difference,{counts,active,written,notes,cross,trade,u,remove});
}

sequence([
  {paint:together,paper:"linen",lines:[
    [0,"Woher kommen die 403? Im ersten Vorrat sind 178. Links stehen H für Hunderter, Z für Zehner und E für Einer."],
    [8,"Ein kleines rotes Plättchen zählt eins. Ein grüner Stab ist zehn wert. Eine goldene Platte enthält hundert."],
    [16,"Jetzt kommt der zweite Vorrat mit 225 dazu. Rechts in der Rechnung stehen Einer unter Einern und Zehner unter Zehnern."],
    [23,"Wir beginnen ganz rechts. Acht Einer und fünf Einer ergeben dreizehn. Auf den Einerplatz passt nur eine Ziffer.","8 + 5 = 13"],
    [30,"Zehn Plättchen werden zu einem Stab. Drei bleiben einzeln. Wir schreiben die 3 unten hin."],
    [37,"Die kleine 1 über der nächsten Spalte erinnert an den neuen Zehner. Das ist der Übertrag.","7 Zehner + 2 Zehner + 1 Zehner"],
    [45,"Jetzt liegen zehn Stäbe in der Mitte. Zusammen bilden sie eine Hunderterplatte. Kein einzelner Zehner bleibt.","10 Zehner = 1 Hunderter"],
    [53,"Darum steht im Ergebnis eine Null bei den Zehnern. Zu den drei Hundertern kommt ein vierter.","1 + 2 + 1 = 4"],
    [62,"Nun liegen vier Platten und drei einzelne Plättchen da. Zusammen sind das 403.","178 + 225 = 403"]
  ]},
  {paint:apart,paper:"meadow",lines:[
    [71,"Nun geben wir die 178 wieder ab. Dazu brauchen wir acht einzelne Plättchen. Wir haben aber nur drei."],
    [79,"Aus einem Zehner könnten wir zehn Einer machen. Doch in der Mitte ist kein Stab. Links liegen noch vier Platten."],
    [86,"Wir öffnen eine Platte. Jetzt haben wir drei Hunderter und zehn Zehner. Die Menge bleibt gleich.","403 = 300 + 100 + 3"],
    [94,"Einen der zehn Zehner tauschen wir in zehn Einer. Neun Stäbe bleiben. Bei den Einern liegen jetzt dreizehn.","403 = 300 + 90 + 13"],
    [103,"Die kleinen Zahlen oben zeigen den umgepackten Vorrat. Davon dürfen wir jetzt acht Einer wegnehmen.","13 − 8 = 5"],
    [113,"Von den neun Zehnern nehmen wir sieben weg. Zwei bleiben.","9 − 7 = 2"],
    [122,"Zum Schluss geben wir eine der drei Hunderterplatten ab. Zwei Hunderter bleiben bei uns.","3 − 1 = 2"],
    [131,"Zwei Hunderter, zwei Zehner und fünf Einer. Das ist genau der zweite Vorrat.","403 − 178 = 225"],
    [140,"Zur Probe können wir die abgegebenen 178 wieder dazulegen. Die Rechnung führt zurück zum Anfang.","225 + 178 = 403"]
  ]}
],{cover:42.8});
