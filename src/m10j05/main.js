import { sequence } from "../../shared/math/stage/sequence.js";
import { stairTiles } from "../../shared/math/view/figurate.js";
import { label,arrow,box,group,line } from "../../shared/math/view/draw.js";
import { notation,parens,frac,sub,tint } from "../../shared/math/view/notation.js";

const S=n=>sub("S",n);
const formula=frac("n(n + 1)",2),next=frac("(n + 1)(n + 2)",2);
function stair({ctx,p,m,index}){
  const turn=m.range(11,17),join=m.range(19,24);
  stairTiles(ctx,5,{x:196+184*join,unit:46,mode:"pearl",visible:(i,j)=>m.stagger(j,.95,0,1.08)});
  stairTiles(ctx,5,{x:564-184*join,unit:46,angle:turn*Math.PI,opacity:m.range(9,11),mode:"blue"});
  if(index===0)notation(ctx,p,["1 + 2 + 3 + 4 + 5"],548,204,{size:35,width:334});
  if(index>=2)group(ctx,{opacity:m.range(23,25)},()=>{
    label(ctx,"6",380,56,{size:31,color:p.ink});
    label(ctx,"5",550,200,{size:31,color:p.ink});
  });
  if(index>=3)notation(ctx,p,["2 ·",S(5),"= 5 · 6"],380,359,{size:34});
}
function goal({ctx,p,index,m}){
  const base=index>=2;
  notation(ctx,p,base?[S(1),"= 1"]: [S("n"),"= 1 + 2 + … + n"],380,61,{size:37});
  if(!base)stairTiles(ctx,5,{x:216,y:230,unit:45,mode:"pearl"});
  else stairTiles(ctx,1,{x:245,y:211,unit:89,mode:"amber"});
  notation(ctx,p,base?[frac("1 · (1 + 1)",2),"= 1"]:[S("n"),"=",formula],526,217,{width:349,size:39});
  group(ctx,{opacity:base?m.range(21,24):1},()=>label(ctx,base?"Anfang   A(1)":"Behauptung   A(n)",380,363,{size:26,color:p.other}));
}
function extend({ctx,p,m,index}){
  const add=m.range(12,18);
  stairTiles(ctx,6,{x:189,y:209,unit:42,mode:(i,j)=>j===5?"amber":"pearl",visible:(i,j)=>j===5?m.stagger(i,.8,11,1.2):1});
  notation(ctx,p,[S("n"),"=",formula],539,116,{size:37,width:386});
  label(ctx,"Annahme",526,40,{color:p.other,size:26});
  group(ctx,{opacity:add},()=>{
    notation(ctx,p,[S("n + 1"),"=",S("n"),tint("+ (n + 1)",p.mark)],530,236,{size:32,width:389});
    label(ctx,"neue Reihe",523,315,{size:28,color:p.mark});
    arrow(ctx,[436,315],[315,315],p.mark,3);
  });
  if(index>=3)label(ctx,"Bild für n = 5",183,44,{size:26,color:p.ink});
}
function algebra({ctx,p,m,index}){
  const rows=[
    [S("n"),"+ (n + 1)"],
    [formula,"+ (n + 1)"],
    [frac("n(n + 1) + 2(n + 1)",2)],
    [frac(["(n + 1)",parens("n + 2")],2)],
    [frac(["(n + 1)",parens("(n + 1) + 1")],2)]
  ];
  const i=Math.min(3,index);
  const links=["Annahme für n","auf den Nenner 2 bringen","n + 1 ausklammern","n + 2 als (n + 1) + 1 lesen"];
  notation(ctx,p,[S("n + 1"),"=",...rows[i]],380,83,{size:41,width:688,height:115});
  label(ctx,links[i],380,189,{size:27,color:p.other});
  line(ctx,[[59,218],[701,218]],p.grid,2);
  const u=m.range([0,10,20,30][i],[3,13,23,33][i]);
  group(ctx,{opacity:u},()=>notation(ctx,p,["=",...rows[i+1]],380,300,{size:42,width:666,height:122,ink:p.mark}));
}
function bridge({ctx,p,m,index}){
  const gap=index===3?-1:index===4?2:0;
  const start=[0,0,0,34,44,55][index];
  for(let i=0;i<6;i++){
    const x=75+i*121;
    const ok=gap!==-1&&(gap===0||i<=gap);
    const lit=ok&&m.range(start+i*.66,start+i*.66+.7);
    box(ctx,x-39,190,78,78,lit?p.other:p.soft,17,p.other);
    label(ctx,String(i+1),x,229,{color:lit?p.paper:p.ink,size:34});
    if(i<5&&!(gap>0&&i===gap))arrow(ctx,[x+41,229],[x+80,229],p.mark,3.8,12);
  }
  label(ctx,"…",731,228,{size:33,color:p.ink});
  if(!index)notation(ctx,p,[S("n + 1"),"=",next],380,80,{size:39});
  else label(ctx,index===3?"Kein Anfang":index===4?"Schritt von 3 zu 4 fehlt":"A(1)   und   A(n) ⇒ A(n + 1)",380,85,{color:p.ink,size:37,max:660});
  label(ctx,["Ziel erreicht","Für jedes n ≥ 1","Jede feste Stufe ist erreichbar","Nur Brücken, kein Start","Nur bis 3 gesichert","Alle positiven ganzen Zahlen"][index],380,336,{color:p.ink,size:30});
}
sequence([
 {paper:"meadow",paint:stair,lines:[
   [0,"Lege eine Treppe. Die erste Reihe hat einen Stein, die nächste zwei, die letzte fünf. Wie viele sind es zusammen?"],
   [9,"Fertige eine zweite, gleich große Treppe an und drehe sie um eine halbe Umdrehung."],
   [19,"Füge die Treppen zusammen. Die Zeilen ergänzen sich zu sechs Steinen. Es gibt fünf solcher Zeilen."],
   [29,"Das Rechteck enthält die Summe zweimal. Teile seine Fläche durch zwei.","1 + 2 + 3 + 4 + 5 = 5 · 6 / 2 = 15"]
 ]},
 {paper:"linen",paint:goal,lines:[
   [39,"Bei n Reihen ergänzt sich die i-te Reihe mit n + 1 − i Steinen. So entstehen n Reihen der Länge n + 1.","Sₙ = n(n + 1)/2"],
   [49,"Diesen Satz über die Summe nennen wir A(n). Wir geben einen zweiten Beweis, der auch ohne passendes Flächenbild funktioniert.","Vollständige Induktion für n ≥ 1"],
   [59,"Am Anfang steht A(1). Vergleiche die wirkliche Summe mit der Formel. Beide ergeben eins.","S₁ = 1 = 1 · 2/2"],
   [68,"Der Anfang alleine würde nur den ersten Fall sichern. Jetzt brauchen wir einen Übergang, der an jeder Stelle funktioniert.","A(n) ⇒ A(n + 1)"]
 ]},
 {paper:"meadow",paint:extend,lines:[
   [79,"Wähle ein beliebiges, festes ganzes n ab eins. Für den Übergang nehmen wir an, die Behauptung gelte bei diesem n.","Induktionsannahme   Sₙ = n(n + 1)/2"],
   [90,"Was kommt beim nächsten Fall wirklich dazu? Die alte Treppe bleibt. Eine Reihe mit n + 1 Steinen wird angefügt.","Sₙ₊₁ = Sₙ + (n + 1)"],
   [100,"Diese Gleichung folgt aus der Bedeutung der Summe. Für sie brauchen wir die Formel noch gar nicht."],
   [110,"Die Zeichnung zeigt fünf alte Reihen. Das n in der Rechnung bleibt beliebig. Wir dürfen an keiner Stelle auf die Fünf angewiesen sein."],
   [120,"Das Ziel ist die gleiche Formel mit n + 1 an jeder Stelle von n. Die Annahme gilt vorerst nur für die alte Treppe.","Ziel   (n + 1)(n + 2)/2"]
 ]},
 {paper:"tide",paint:algebra,lines:[
   [131,"Jetzt nutzen wir genau einmal die Induktionsannahme und ersetzen die alte Summe. Der neue Summand bleibt stehen."],
   [141,"Schreibe auch den neuen Summanden als Bruch mit Nenner zwei. Dazu gehört der Faktor zwei im Zähler."],
   [151,"Beide Teile im Zähler enthalten n + 1 als Faktor. Klammere ihn aus. In der Klammer bleiben n und zwei."],
   [161,"Lies n + 2 als eins mehr als n + 1. Rechts steht genau die Formel des nächsten Falls.","Damit ist A(n + 1) unter der Annahme A(n) bewiesen."]
 ]},
 {paper:"linen",paint:bridge,lines:[
   [172,"Wir haben die Brücke gebaut. Es war erlaubt, A(n) vorübergehend anzunehmen, weil wir gerade eine Wenn-dann-Aussage bewiesen haben."],
   [184,"Die Rechnung hat für jedes ganze n ab eins funktioniert. Der Anfang liefert A(1), die erste Anwendung dann A(2), die nächste A(3)."],
   [195,"Jede fest gewählte positive ganze Zahl ist nach endlich vielen solchen Übergängen erreicht. Das ist das Induktionsprinzip."],
   [206,"Lass probeweise den Anfang weg. Alle Übergänge können korrekt sein und trotzdem fehlt eine wahre Aussage, mit der wir starten.","n = n + 1 ⇒ n + 1 = n + 2. Doch der Start 1 = 2 ist falsch."],
   [216,"Fehlt dagegen eine einzige Brücke, etwa von drei zu vier, reichen die bisherigen Schritte nur bis drei. Spätere Fälle sind dadurch noch offen."],
   [227,"Erst der bewiesene Anfang und der lückenlose Übergang ergeben den Schluss. Für jedes ganze n ab eins gilt die Summenformel.","1 + … + n = n(n + 1)/2"]
 ]},
 {paper:"meadow",paint:stair,lines:[
   [239,"Sieh dir die Steine noch einmal an. Jeder neue Fall enthält den alten vollständig."],
   [248,"Die Kopie liefert eine direkte Begründung aus der Form der ganzen Treppe."],
   [258,"Die Induktion dagegen nutzt die feste Beziehung zwischen alter und neuer Reihe."],
   [268,"Welche Beziehung könnte bei Potenzen die Rolle der nächsten Reihe spielen?"]
 ]}
],{cover:32});
