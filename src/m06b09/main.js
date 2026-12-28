import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { recoverWhole } from "../../shared/math/models/equal-parts.js";
import { lostCord } from "../../shared/math/scenes/lost-cord.js";

function order(known,count,parts){
  const q=recoverWhole(known,count,parts);
  const total=q.unit.number();
  return {widget:reveal(lostCord(known,count,parts)),fields:[
    number("whole","Ursprüngliche Länge",total,{unit:"cm",
      wrong:v=>+v<=known?"Das Seil war vor dem Abschneiden länger als das Stück, das du siehst.":"Prüfe, ob "+count+" von "+parts+" gleich langen Teilen wieder "+known+" cm ergeben."}),
    number("cut","Abgeschnittenes Stück",total-known,{unit:"cm",
      wrong:v=>+v===q.piece.number()?"So lang ist ein Teil. Wie viele dieser Teile fehlen?":"Der Rest und die "+known+" cm müssen zusammen deine ganze Länge ergeben."})
  ]};
}
shortTest({decoration:false,steps:[
  {title:"Das Seil am Fenster",
    question:"18 cm sind noch da. Das sind 3/5 der ursprünglichen Länge. Wie lang war das ganze Seil? Wie viel wurde abgeschnitten?",
    ...order(18,3,5),
    hint:"Zeichne drei gleich lange Teile für die 18 cm. Wie viele Teile gehören zum ganzen Seil?",
    solution:"Drei Fünftel sind 18 cm. Ein Fünftel ist deshalb 18 cm : 3 = 6 cm. Fünf davon sind 30 cm. Die übrigen zwei ergeben 12 cm. Zur Probe passt 18 cm + 12 cm = 30 cm."}
]},{
  title:"Noch ein Windspiel",
  question:"Vom zweiten Seil bleiben 20 cm. Das sind 4/7 der ursprünglichen Länge. Finde die ganze Länge und die Länge des abgeschnittenen Stücks.",
  ...order(20,4,7),
  hint:"Wie lang ist eines von vier gleichen Stücken, die zusammen 20 cm lang sind?",
  solution:"Ein Siebtel ist 20 cm : 4 = 5 cm. Sieben Siebtel ergeben 35 cm. Es fehlen drei Siebtel, also 15 cm. 20 cm und 15 cm ergeben wieder 35 cm."
});
