// Read-only companions to the local player. The request can only name one
// of the fixed routes below. No PDF engine or document is in a work package.
import { routeMap,triangle } from "./art.js";
import { matchSheet } from "./figures.js";
import { extra } from "./keys.js";
import { fieldTrips } from "./field.js";
import { books } from "./books.js";
import { travel,weather } from "./tasks.js";
import { documentOf } from "./layout.js";

const diagrams=new Map([
  ["6H-4",[routeMap()]],
  ["6I-6",[triangle()]],
  ["6J-8",[matchSheet(),matchSheet(true)]]
]);
const samples=new Map([
  ["6K-6","Falls ein Wetterbericht fehlt, nimm diese erfundenen Tageshöchstwerte der Talstation von Montag bis Sonntag in °C. "+weather.join(", ")+"."],
  ["6K-7","Beispiel für vier gleich gewählte Schultage je Woche in Minuten. Woche 1 mit "+travel[0].join(", ")+". Woche 2 mit "+travel[1].join(", ")+". Vergleiche die Mittelwerte."]
]);
const images=new Map();
for(const [id,figures] of diagrams)figures.forEach((art,i)=>images.set("/heft/bild/"+id+"-"+i+".svg",art));
export function materials(id,tasks){
  if(!id.startsWith("6"))return;
  tasks.forEach((task,i)=>{
    const key=id+"-"+(i+1);
    if(diagrams.has(key))task.figures=diagrams.get(key).map((drawing,j)=>({
      src:"/heft/bild/"+key+"-"+j+".svg",
      alt:drawing.match(/aria-label="([^"]+)"/)[1]
    }));
    if(samples.has(key))task.sample=samples.get(key);
    const detail=extra(key);
    if(detail)task.check+=" "+detail;
  });
  return fieldTrips.filter(s=>s.topic===id);
}

export function printCatalogue(plan){
  const editions=books(plan);
  const {pages,label}=editions.get("Werkheft-6");
  for(const t of plan.years.find(y=>y.grade===6).topics){
    const same=page=>page.id===t.id||page.id.startsWith(t.id+"-")||t.id==="6L"&&["Ziel","Dach"].includes(page.id);
    // Keep references to the original page numbers in these short extracts.
    const extract=pages.flatMap((page,i)=>same(page)?[{...page,folio:label+" · "+(i+1)+" / "+pages.length}]:[]);
    editions.set(t.id,{title:t.title,label,pages:extract});
  }
  editions.set("Faltbogen",{title:"Faltbogen",label:"Faltbogen 6",pages:pages.filter(p=>p.id==="Bau")});
  const field=editions.get("Feldheft-6");
  for(const {start,label,edition} of fieldTrips){
    const offset=field.pages.findIndex(p=>p.id===start);
    if(offset<0)throw Error("Feldheft prüfen · "+start);
    editions.set(edition,{title:label,label:field.label,pages:field.pages.slice(offset,offset+2).map((page,i)=>
      ({...page,folio:field.label+" · "+(offset+i+1)+" / "+field.pages.length}))});
  }
  return editions;
}
export function localSheets(plan){
  let editions;
  return path=>{
    if(images.has(path))return ["image/svg+xml",images.get(path)];
    if(!path.startsWith("/heft/6/"))return;
    editions??=printCatalogue(plan);
    const book=editions.get(path.slice("/heft/6/".length));
    if(!book)return;
    const nav='<nav class="printbar" aria-label="Druck"><button type="button">Drucken</button><span>A4 · Originalgröße (100 %) · Kopf- und Fußzeilen ausschalten</span></nav><script type="module" src="/heft-druck.js"></script>';
    return ["text/html; charset=utf-8",documentOf(book,undefined,nav)];
  };
}
