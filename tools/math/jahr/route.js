import {workId} from "../work-code.js";
import {localRoute} from "../lernprobe/route.js";
import {weekRoute} from "../wochen/route.js";
import {approach} from "../primer/approach.js";

// A visit, a week, a reference and the annual playlist have different
// stopping points. A short code opens a single work, just as in the player.
export function routes({topics,weeks},book){
  const years=topics.filter(t=>t.year);
  const all=years.flatMap(t=>t.works);
  const last=years.at(-1),proof="beweis/"+last.id;
  const index=new Map(topics.flatMap(t=>t.works.map(w=>[w.id,{topic:t,work:w}])));
  const home={screen:"year",tab:"jahr"};
  function play(id,back,label,opts={}){
    const row=index.get(id);
    return row?{screen:"player",...row,back,label,skip:back,next:back,action:"Zurück",...opts}:home;
  }
  return hash=>{
    if(hash==="suche"||hash==="heft")return {screen:hash,tab:hash};
    if(hash===proof)return {screen:"end",tab:"jahr"};
    if(hash.startsWith(proof+"/")){
      const id=hash.slice(proof.length+1);
      return last.year.end.paths.includes(id)?play(id,proof,"Jahresbeweis"):home;
    }
    const map=/^tal\/(6|7|8|9|10|11|12|13)$/.exec(hash);
    if(map)return {screen:"map",tab:"tal/6",grade:Number(map[1])};
    const week=weekRoute(hash,weeks,topics);
    const visit=week??localRoute(hash,topics);
    if(visit){
      if(!visit.work)return {screen:week&&!week.card?"weeks":"walk",tab:week?"wochen/6":"lernprobe",visit};
      const final=week&&week.next===week.now;
      return play(visit.work,visit.now,week?"Woche "+week.week.number:"Lernprobe",{
        next:visit.next,skip:visit.next,final,
        position:week?(week.pos+1)+"/"+week.week.works.length:undefined,
        action:final?"Zur Schlussfrage →":week?"Weiter →":"Zur nächsten Frage →"
      });
    }
    const gate=approach(hash,topics);
    if(gate)return gate.work?play(gate.work,gate.home,"Zur Frage",{gate,skip:gate.topic.id,action:"Zum Thema →"}):
      {screen:"prior",tab:"jahr",gate};
    if(hash.startsWith("ansehen/")){
      const back=hash.slice(8),item=book.open(back);
      return item?.recall?play(workId(item.recall),back,"Aufgabe"):home;
    }
    const sheet=book.open(hash);
    if(sheet)return {screen:"lab",tab:"werkstatt",sheet};
    const topic=topics.find(t=>t.id===hash);
    if(topic)return {screen:"chapter",tab:"jahr",topic};
    const found=hash.startsWith("fund/"),annual=hash.startsWith("jahr/");
    const direct=workId(hash);
    const id=found||annual?hash.slice(5):direct??hash;
    const row=index.get(id);
    if(!row)return home;
    const {id:back,works}=row.topic;
    if(found)return play(id,"suche","Suche",{skip:back,action:"Zum Thema →"});
    if(direct)return play(id,back,"Thema");
    const list=annual?all:works;
    const i=list.indexOf(row.work);
    if(i<0)return home;
    const after=list[i+1];
    const next=after?(annual?"jahr/":"")+after.id:annual?proof:back;
    return play(id,back,"Thema",{next,skip:next,position:(i+1)+"/"+list.length,
      action:after?"Weiter →":annual?"Zum Jahresbeweis →":"Ende"});
  };
}
