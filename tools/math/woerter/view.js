import {el} from "../../../shared/math/stage/dom.js";
import {fits} from "../guide-index.js";
import {entries,lookup} from "./index.js";

// Work codes and search terms stay in memory. All links below the card
// use the player's normal return path from an actual published work.
export function wordBook(rows,filters,choose){
  const byId=new Map(rows.map(row=>[row.work.id,row]));
  const select=el("select",{name:"wort"});
  const label=el("label",{},el("span",{},"Wörter aus dem Matheheft · Klasse 6"),select);
  const card=el("div",{class:"word-sheet","aria-live":"polite"});
  const node=el("section",{class:"word-book"},label,card);
  let scope;
  select.onchange=()=>choose(select.value);
  function options(){
    const key=[filters.grade,filters.format,filters.mode,filters.subject].join("/");
    if(key===scope)return;
    scope=key;
    select.replaceChildren(new Option("Begriff auswählen …",""));
    const sections=new Map();
    for(const entry of entries){
      const target=entry.ids.map(id=>byId.get(id)).find(row=>row&&fits(row,filters));
      if(!target)continue;
      const topic=byId.get(entry.ids[0])?.topic??target.topic;
      if(!sections.has(topic))sections.set(topic,el("optgroup",{label:topic.id+" · "+topic.title}));
      sections.get(topic).append(new Option(entry.title,entry.title));
    }
    node.hidden=!sections.size;
    select.append(...sections.values());
  }
  function show(results){
    options();
    const entry=lookup(filters.query),source=byId.get(entry?.ids[0]);
    const reading=entry&&source&&entry.ids.includes(results[0]?.work.id);
    select.value=reading?entry.title:"";
    card.hidden=!reading;
    if(!reading){card.replaceChildren();return;}
    const field=source.place.join(" → ")+" · MSC "+source.msc;
    card.replaceChildren(el("div",{},el("h3",{},entry.title),el("p",{},entry.idea),el("small",{},field)),
      el("div",{},el("h4",{},"Zum Ausprobieren"),el("p",{},entry.question),
        el("details",{},el("summary",{},"Mit deiner Idee vergleichen"),el("p",{},entry.answer))));
  }
  return {node,show};
}
