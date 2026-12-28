// One local document for the twelve later questions. Only the full player
// serves Ascent works, with the original SDK window and response headers.
import { fileURLToPath } from "node:url";
import { load } from "../../../vision/mathematik/plan.mjs";
import { paper } from "../paper.js";
import { portableBook,saveBook } from "../portable.js";
import { prepareTrials } from "./walks.js";

export const filename="Lernkarten-6.html";
export function cardTopics(plan){
  const year=plan.years.find(y=>y.grade===6);
  const topics=year.topics.map(t=>({...t,paper:paper(plan,t)}));
  prepareTrials(topics,plan);
  return topics.map(({id,title,trial,paper:{recall}})=>{
    if(!trial||!recall)throw Error("Fehlende Lernkarte in "+id);
    return {id,title,trial,paper:{recall}};
  });
}

export async function cardBook(plan=load()){
  const contents='import { mountCards } from "./lernprobe/cards.js"; mountCards('+JSON.stringify(cardTopics(plan))+');';
  return portableBook({contents,title:"Lernkarten für Klasse 6",
    help:"Zum Ausdrucken eignet sich die Datei Karten-6.pdf."});
}

if(process.argv[1]===fileURLToPath(import.meta.url))await saveBook(filename,await cardBook());
