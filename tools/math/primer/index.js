import { crossings } from "../ausblick/rounds.js";
import { bridges } from "./bridges.js";
import { six } from "./06.js";
import { seven } from "./07.js";
import { eight } from "./08.js";
import { nine } from "./09.js";
import { ten } from "./10.js";
import { eleven } from "./11.js";
import { twelve } from "./12.js";
import { thirteen } from "./13.js";

export const probes={...bridges,...six,...seven,...eight,...nine,...ten,...eleven,...twelve,...thirteen};

// A prerequisite points to a specific work in the preceding topic.
// Enable the shortcut only when all of the topic's references exist.
export function prepare(topics,plan){
  const all=[...plan.bridges,...plan.years.flatMap(t=>t.topics)];
  const works=new Map(all.flatMap(t=>t.works.map(w=>[w.id,w])));
  const lookup=new Map(topics.map(t=>[t.id,t]));
  for(const topic of topics){
    const paths=topic.requires.map(from=>{
      const key=topic.id+"/"+from;
      const spec=probes[key];
      const prior=lookup.get(from);
      const resource=prior?.works.find(w=>w.id===spec?.source);
      if(!resource)return;
      const quiz=prior.works.find(w=>works.get(w.id).format==="P"&&w.id!==resource.id);
      const field=plan.fields[works.get(resource.id).field];
      return {from,work:resource.id,quiz:quiz?.id,field};
    });
    if(paths.length&&paths.every(Boolean))topic.prepare=paths;
    else delete topic.prepare;
  }
  crossings(topics,plan,probes);
}
