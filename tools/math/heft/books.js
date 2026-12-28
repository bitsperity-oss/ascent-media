import { fieldBook,fieldKeys } from "./field.js";
import { paper } from "../paper.js";
import { yearInfo } from "../years.js";
import { firstRound } from "./entry.js";
import { solutions } from "./keys.js";
import { practice,contents,finalTask,roof,cutouts } from "./tasks.js";
import { page,text,p } from "./layout.js";

export function cards(topics){
  const sheets=[];
  for(let i=0;i<topics.length;i+=4){
    const cards=topics.slice(i,i+4).map(t=>`<section class="card" id="karte-${t.id}">
      <b>${t.id}</b><div><h3>${text(t.title)}</h3>${p(t.recall.task)}<small>Zeige deinen Weg auf einem Blatt. Wie kannst du ihn prüfen?</small></div>
    </section>`);
    sheets.push(page("karten-"+(i+1),"Karten · An einem anderen Tag","Zieh eine Frage",cards.join(""),"deck"));
  }
  return {title:"Karten für später",label:"Karten 6",pages:sheets};
}
export function books(plan){
  const year=plan.years.find(y=>y.grade===6);
  const topics=year.topics.map(t=>({...t,...paper(plan,t)}));
  const {start}=yearInfo(year,year.topics[0]),{end}=yearInfo(year,year.topics.at(-1));
  const {sheets,index}=practice(topics);
  const pages=[contents(start,topics,index,sheets.length+2),...sheets,finalTask(end),roof(),cutouts()];
  const guide=solutions(start,topics,index,end);
  guide.pages.push(...fieldKeys());
  return new Map([
    ["Erste-Runde",firstRound()],
    ["Werkheft-6",{title:"Werkheft",label:"Werkheft 6",pages}],
    ["Karten-6",cards(topics)],
    ["Feldheft-6",fieldBook()],
    ["Loesungswege-6",guide]
  ]);
}
