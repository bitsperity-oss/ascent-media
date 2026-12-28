import { folder } from "./imports.js";
import { exampleImports } from "./example-imports.js";
const key=s=>s.toLowerCase().replaceAll("ß","ss").normalize("NFD").replace(/\p{M}/gu,"");
export const short=path=>path.replace(folder,"");
export const grade=work=>work.topic.startsWith("V")?"V":work.topic.slice(0,-1);
export const groups={material:"Material",scenes:"Szenen",view:"Darstellung",models:"Modelle",
  tasks:"Aufgaben",stage:"Bühne",core:"Grundlagen"};

const highlights=["material/crystal.js","core/motion.js","tasks/handles.js","stage/sequence.js",
  "models/overflow-run.js","view/overflow-trace.js","scenes/roof-journey.js","material/wood.js","scenes/catchment-map.js","core/grid-route.js"];

export function componentSearch(graph) {
  const {trace,users}=exampleImports(graph);
  const items=graph.modules.map(path=>{
    const file=graph.files[path],name=short(path),group=name.split("/")[0];
    const usage=trace([path]).map(({work,route})=>({work,route,
      terms:key([work.title,work.topic,work.subject,work.format,work.id,work.primer?.key,work.field.msc,...work.field.path].join(" "))}));
    const examples=graph.examples.filter(row=>row.names.some(s=>file.exports.includes(s))
      &&(row.demo||usage.some(u=>row.ids.includes(u.work.id))));
    const terms=key([name,...file.exports,groups[group]].join(" "));
    const lessons=key(examples.map(row=>row.title).join(" "));
    const rank=highlights.indexOf(name);
    return {path,name,group,usage,examples,terms,lessons,file,rank:rank===-1?Infinity:rank,
      parents:users.get(path).filter(p=>p.startsWith(folder))};
  });
  const byName=new Map(items.map(item=>[item.name,item]));
  function find({text="",group="",year="",direct=false}={}){
    const words=key(text.trim().replace(folder,"")).split(/\s+/).filter(Boolean);
    const matches=[];
    for(const item of items){
      if(group&&group!==item.group)continue;
      const rest=words.filter(w=>!item.terms.includes(w));
      const extra=rest.filter(w=>!item.lessons.includes(w));
      const usage=item.usage.filter(u=>(!year||grade(u.work)===year)&&(!direct||u.route.length===2)
        &&extra.every(w=>u.terms.includes(w)));
      if(!usage.length&&(extra.length||year||direct||item.usage.length))continue;
      const score=!rest.length?0:!extra.length?1:usage.some(u=>u.route.length===2)?2:3;
      matches.push({item,usage,score});
    }
    return matches.sort((a,b)=>a.score-b.score||
      (a.score>=2?a.item.usage.length-b.item.usage.length:0)||
      a.item.rank-b.item.rank||a.item.name.localeCompare(b.item.name));
  }
  return {find,byName};
}
