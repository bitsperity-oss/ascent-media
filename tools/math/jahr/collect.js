import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {encodeParcel} from "@bitsperity/ascent-engine/window";
import {readWork} from "../read-work.js";
import {paper} from "../paper.js";
import {yearInfo} from "../years.js";
import {prepare} from "../primer/index.js";
import {prepareTrials} from "../lernprobe/walks.js";
import {timetable} from "../wochen/plan.js";
import {titles} from "../uebungen/export.js";
import {fieldTrips} from "../heft/field.js";
import {printCatalogue} from "../heft/serve.js";
import {documentOf} from "../heft/layout.js";

const source=id=>new URL("../../../works/"+id+"/",import.meta.url);

// The SDK compiles all of our scripts and styles into index.html. The files
// table also contains their source and the *catalogue* JPEG. Leave the packed
// page and its CSP intact. Fail closed if our self-contained format changes.
export function forReading({pages,files}){
  const html=pages.get("index.html");
  if(pages.size!==1||!html?.includes('<script type="module">')||!html.includes("<style>"))
    throw Error("Das Werk braucht eine eigene Prüfung für die Offline-Ausgabe.");
  const keep=new Map(files);
  const refs=html.replace(/\/\/ work:(?:main|sound)\.js\r?\n/g,"").replace("/* entry:style.css */","")
    .replaceAll(".style.cssText","");
  for(const name of ["main.js","sound.js","style.css","preview.jpg"]){
    if(!files.has(name)||refs.includes(name))throw Error("Eine Ressource wird separat benötigt · "+name);
    keep.delete(name);
  }
  for(const [path,file] of keep){
    if(path.startsWith("fonts/"))continue;
    if((path==="stimme.ogg"||path==="tal.ogg")&&file.type==="audio/ogg"&&
      keep.has("tal.ogg"))continue;
    throw Error("Weitere Ressource · "+path);
  }
  return {pages,files:keep};
}

export function school(plan){
  const year=plan.years.find(y=>y.grade===6);
  const before=plan.bridges.filter(t=>year.topics.some(s=>s.requires.includes(t.id)));
  const topics=[...year.topics,...before].map(t=>{
    const bridge=before.includes(t);
    const works=t.works.map(({id,title,format,seconds})=>{
      if(!Object.hasOwn(plan.status.completed,id))throw Error("Unfertiges Werk · "+id);
      const {name,mode}=plan.formats[format];
      return {id,title,format:name,mode,seconds};
    });
    let sheet;
    if(!bridge){
      const {tasks,recall}=paper(plan,t);
      sheet={tasks:tasks.map(({task})=>({task})),recall,fields:fieldTrips.filter(f=>f.topic===t.id)};
    }
    return {id:t.id,title:t.title,grade:bridge?"Brücken":"6",scope:t.scope,requires:t.requires,works,
      year:bridge?undefined:yearInfo(year,t),paper:sheet};
  });
  prepare(topics,plan);
  prepareTrials(topics,plan);
  for(const t of topics.filter(t=>t.year))if(!t.trial||!t.prepare)throw Error("Fehlender Einstieg · "+t.id);
  return {topics,weeks:timetable(plan),titles:titles(plan),descriptions:{}};
}

export async function collect(plan){
  const course=school(plan);
  const entries=new Map(),hashes=new Set(),recordings=new Map();
  for(const {id} of course.topics.flatMap(t=>t.works)){
    const dir=source(id);
    const info=JSON.parse(await readFile(new URL("work.json",dir),"utf8"));
    course.descriptions[id]={summary:info.summary.de,description:info.description.de,
      place:info.place,msc:info.tags.find(tag=>tag.startsWith("msc2020-")).slice(8).toUpperCase()};
    const parcel=forReading(await readWork(fileURLToPath(dir)));
    const scripts=parcel.pages.get("index.html").match(/'sha256-[a-zA-Z0-9+/=]+'/g);
    if(!scripts?.length)throw Error("Fehlende Prüfsummen · "+id);
    for(const s of scripts)hashes.add(s);
    if(parcel.files.has("tal.ogg")){
      if(!id.startsWith("m06"))throw Error("Unerwartete Stimme · "+id);
      const bank=Buffer.from(parcel.files.get("tal.ogg").bytes);
      if(recordings.has("tal")&&!bank.equals(recordings.get("tal")))throw Error("Andere Geräusche · "+id);
      recordings.set("tal",bank);
      if(parcel.files.has("stimme.ogg"))recordings.set(id,Buffer.from(parcel.files.get("stimme.ogg").bytes));
      parcel.files.delete("tal.ogg");parcel.files.delete("stimme.ogg");
    }
    entries.set(id,encodeParcel(parcel));
  }
  const paper=printCatalogue(plan);
  paper.delete("Loesungswege-6"); // The adult booklet stays separate.
  course.editions=Array.from(paper,([key,{title,pages}])=>[key,title,pages.length]);
  for(const [id,book] of paper){
    const nav='<nav class="printbar" aria-label="Druck"><button type="button">Drucken</button><span>A4 · Originalgröße (100 %) · Kopf- und Fußzeilen ausschalten</span></nav>';
    entries.set("heft/"+id,Buffer.from(documentOf(book,"<!--STYLE-->",nav)));
  }
  entries.set("course",Buffer.from(JSON.stringify(course)));
  return {entries,hashes,recordings};
}
