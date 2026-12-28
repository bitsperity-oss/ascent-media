import { sequence } from "../../shared/math/stage/sequence.js";
import { longDivision } from "../../shared/math/models/long-division.js";
import { writtenDivision } from "../../shared/math/view/written-division.js";
import { sharingTiles } from "../../shared/math/scenes/sharing-tiles.js";

function divide(n,points){
  const work=longDivision(n,24);
  return ({ctx,p,m})=>{
    const stages=[];
    for(const [start,lower,share,leave] of points){
      if(m.t<start)break;
      stages.push({
        open:start===0?1:m.range(start,start+2.2),
        down:start===0?1:m.range(lower,lower+1.6),
        take:m.range(share,share+.72),rest:m.range(leave,leave+1.25)
      });
    }
    const i=stages.length-1;
    writtenDivision(ctx,p,work,stages);
    sharingTiles(ctx,p,work,i,stages[i]);
  };
}

sequence([
  {paint:divide(2957,[[0,0,19.1,22.5],[29.2,36.3,44.2,48.3],[55.2,60.1,67.6,72.7]]),paper:"linen",lines:[
    [0,"2 957 Bohnen für 24 Gärten. Alle sollen gleich viel bekommen. Eine volle Schale rechts reicht für eine Runde an alle 24."],
    [9,"Zwei Tausender reichen für keine Runde. Also packen wir sie in Hunderter um. Mit den neun Hundertern sind es 29.","2 957 = 29 · 100 + 57"],
    [17,"29 Hunderter reichen für eine Runde. Die erste 1 rechts bedeutet einen Hunderter für jeden Garten. Wir nehmen 24 Hunderter weg.","29 − 24 = 5"],
    [26,"Fünf Hunderter bleiben liegen. Öffnest du die Päckchen, bekommst du fünfzig Zehner. Das reicht wieder für alle.","5 · 100 = 50 · 10"],
    [35,"Jetzt holen wir die 5 aus der ersten Zeile herunter. Das sind fünf zusätzliche Zehner.","50 + 5 = 55"],
    [43,"Zwei Runden brauchen 48 Zehner. Drei würden 72 brauchen. Also bekommt jeder Garten zwei Zehner. Sieben Zehner bleiben.","55 − 2 · 24 = 7"],
    [53,"Wir öffnen die sieben Zehner zu siebzig Einern. Welche Ziffer fehlt uns noch?","7 · 10 = 70"],
    [60,"Die letzte 7 liefert sieben weitere Einer. Für wie viele volle Runden reichen jetzt die Bohnen?","70 + 7 = 77"],
    [67,"Drei Runden brauchen 72 Bohnen. Fünf bleiben übrig. Für eine weitere Runde müssten es mindestens 24 sein.","77 − 3 · 24 = 5"],
    [76,"Lies oben die Ziffern ab. Ein Hunderter, zwei Zehner und drei Einer für jeden Garten. Fünf Bohnen bleiben im Vorrat.","2 957 : 24 = 123 Rest 5"],
    [84,"Die Probe zählt wieder alle Bohnen. Wir nehmen den Anteil eines Gartens 24-mal und legen den letzten Rest dazu.","24 · 123 + 5 = 2 957"]
  ]},
  {paint:divide(2457,[[0,0,3.8,5.8],[8.5,11,16.8,20.1],[24.7,27.8,33.9,38]]),paper:"meadow",lines:[
    [94,"Zweiter Vorrat. Diesmal haben wir genau 24 Hunderter. Alle gehen in der ersten Runde weg.","2 457 : 24"],
    [103,"Wir holen nur die fünf Zehner herunter. Reichen die für eine einzige Runde?"],
    [110,"Kein Garten bekommt einen ganzen Zehner. Schreibe dafür die 0. Ohne diese Stelle würde aus dem Hunderter ein Zehner.","5 − 0 · 24 = 5"],
    [118,"Wir öffnen alle fünf Zehner und holen noch sieben Einer herunter. Das ergibt 57 einzelne Bohnen.","50 + 7 = 57"],
    [126,"Zwei Bohnen für jeden Garten, neun übrig. Lies die Null in der Mitte mit. Jeder Garten bekommt 102 Bohnen.","57 − 2 · 24 = 9"],
    [135,"Auch hier ist der Rest kleiner als der Teiler. Mit zwölf statt 102 würde die Probe scheitern.","24 · 102 + 9 = 2 457"]
  ]}
],{cover:21.5});
