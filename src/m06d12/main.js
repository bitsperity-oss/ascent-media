import {variations} from "../../shared/math/tasks/variations.js";
import {illustrated} from "../../shared/math/models/practice-book.js";
import {ropeTable} from "../../shared/math/scenes/rope-table.js";
import {ropeSheets} from "./orders.js";

const aims=[undefined,
  "Neue Aufträge, neue Maße. Hier tauchen 5/6 und 1/3 immer wieder auf. Welche Zahl ist eine Länge und welche beschreibt einen Anteil?",
  "Am Markt wechseln die Zahlen bei jedem Stand. Achte auf die gesuchte Größe. Passt die Einheit zu deiner Rechnung?"
];
const sheets=ropeSheets().map(({name,steps},i)=>{
  const scene=ropeTable(i);
  return {name,intent:aims[i],steps:steps.map(({q,...step})=>illustrated({...step,scene:scene(q)}))};
});
variations({sheets});
