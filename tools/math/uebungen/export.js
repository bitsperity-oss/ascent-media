import {fileURLToPath} from "node:url";
import {load} from "../../../vision/mathematik/plan.mjs";
import {workCode} from "../work-code.js";
import {portableBook,saveBook} from "../portable.js";
import {books} from "./plan.js";
import {further} from "./further.js";

export const filename="Werkstatt-6.html";

export function titles(plan){
  const keep=new Set([...Object.keys(books),...Object.values(further).map(([code])=>code)]);
  const year=plan.years.find(y=>y.grade===6),result={};
  for(const w of year.topics.flatMap(t=>t.works)){
    const code=workCode(w.id);
    if(!keep.delete(code))continue;
    const field=plan.fields[w.field];
    result[code]={title:w.title,path:["Science","Mathematics",...field.path].join(" → ")+" · MSC "+field.msc.toUpperCase()};
  }
  if(keep.size)throw Error("Titel fehlen für "+[...keep].join(", "));
  return result;
}

export function workbook(plan=load()){
  const contents='import { mountWorkbook } from "./uebungen/show.js"; mountWorkbook('+JSON.stringify(titles(plan))+');';
  return portableBook({contents,title:"Werkstatt für Klasse 6",extra:["./uebungen/desk.css"],
    help:"Du kannst dir eine Aufgabe auch auf Papier vornehmen."});
}

if(process.argv[1]===fileURLToPath(import.meta.url))await saveBook(filename,await workbook());
