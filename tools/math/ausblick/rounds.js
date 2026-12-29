import {seeds} from "./seeds.js";
import {moth} from "./moth.js";
import {winter} from "./winter.js";
import {sail} from "./sail.js";

export const rounds={saat:seeds,falter:moth,frost:winter,segel:sail};

// The first three questions belong to real prerequisite edges. Their
// illustrations, answer parsers and help history are shared with grade 7.
export function crossings(topics,plan,probes){
  const next=plan.years.find(y=>y.grade===7);
  const old=plan.years.find(y=>y.grade===6);
  const last=topics.find(t=>t.id===old.topics.at(-1).id)?.year;
  if(!last?.end)return;
  last.outlook=[];
  for(const [id,round] of Object.entries(rounds)){
    const steps=round.from.map(from=>{
      const target=next.topics.find(t=>t.requires.includes(from));
      const key=target.id+"/"+from,work=probes[key].source;
      const topic=topics.find(t=>t.id===from);
      if(!topic?.works.some(w=>w.id===work))return;
      const item=old.topics.find(t=>t.id===from).works.find(w=>w.id===work);
      return {from,work,key,to:target.id,title:target.title,field:plan.fields[item.field]};
    });
    if(!steps.every(Boolean))continue;
    steps.push({key:"ausblick/6/"+id,field:plan.fields[round.field]});
    last.outlook.push({id,steps});
  }
}
