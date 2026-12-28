// The editorial document, workbook and actual lesson links share the player data.
import assert from "node:assert/strict";
import {fieldBook,fieldTrips} from "../heft/field.js";
import {seedbed} from "../heft/art.js";
import {timetable} from "../wochen/plan.js";
import {probes} from "../primer/index.js";
import {workCode} from "../work-code.js";

// Single organizing emphasis in the workbook. The exact subject and MSC code
// live on each individual work and need not be the same throughout a topic.
const focus={
  V:"ZZZZMRRFD",6:"ZZZZZZFRMMDM",7:"ZZZFZZZRRDDM",8:"FZFFZZRRDDMF",
  9:"RRZFZMMZFDRM",10:"FZFFFFDDDZFF",11:"ZFFFFRRDDZFF",12:"FFFFFMRRRDDM",13:"FMFZRDDZZFDM"
};

export function learningRows(years){
  return years.flatMap(y=>y.topics.map(t=>{
    const title=t.track==="Jahresblick"?"★ "+t.title.replace(/^Jahresblick · /,""):t.title;
    return ["",t.id,title,t.scope,t.requires.join(", "),""].join(" | ").trim();
  }));
}
function fieldLine(field){
  const suffix=field.unit?" ("+field.unit+")":"";
  const choices=field.options?"\n"+Object.values(field.options).map(label=>"• "+label).join("\n"):"";
  return field.label+suffix+choices;
}

export function project(plan,markdown){
  const {years,bridges,formats,standards,root}=plan;
  const rows=markdown.split("\n").filter(s=>/^\| \d+[A-L] \|/.test(s));
  assert.deepEqual(rows,learningRows(years),"Die Jahrespläne in vision/Mathematik.md und im Player weichen voneinander ab.");
  const tables=[["V",bridges],...years.map(y=>[y.grade,y.topics])];
  const topics=[],works=new Map(),edges=[];
  for(const [grade,groups] of tables){
    assert.equal(groups.length,focus[grade].length);
    for(const [i,t] of groups.entries()){
      const {id,title,scope,requires,track}=t;
      const task=t.recall??{...t.works[0],task:t.works[0].brief};
      topics.push({id,title,scope,requires,track,grade,focus:focus[grade][i],
        count:t.works.length,task:task.task,hint:task.hint,solution:task.solution});
      for(const [j,w] of t.works.entries()){
        const {name,kind,mode}=formats[w.format], {path,msc}=plan.fields[w.field];
        const code=workCode(w.id)??id;
        assert.ok(!works.has(w.id));
        works.set(w.id,{topic:id,n:j+1,code,title:w.title,brief:w.brief,name,mode,
          path:root.concat(path).join(" → "),msc,seconds:w.seconds,film:kind==="film"});
      }
    }
  }
  for(const t of topics)for(const from of t.requires){
    const key=t.id+"/"+from,probe=probes[key];
    const {source,task,fields,solution,hint,transfer,goal}=probe;
    const sourceWork=works.get(source);
    assert.equal(sourceWork.topic,from);
    edges.push({from,to:t.id,key:"#vorwissen/"+key,source:sourceWork.code,goal,
      task:[task,...fields.map(fieldLine)].join("\n"),hint,solution,transfer});
  }
  assert.equal(edges.length,Object.keys(probes).length);
  const book=fieldBook();
  const weeks=timetable(plan).map(w=>{
    const items=w.works.map(id=>works.get(id));
    const duration=isFilm=>items.reduce((sum,item)=>sum+(item.film===isFilm?item.seconds:0),0);
    const fields=fieldTrips.filter(s=>s.works.some(id=>w.works.includes(id))).map(trip=>{
      const offset=book.pages.findIndex(p=>p.id===trip.start);
      assert.ok(offset>=0&&offset+1<book.pages.length);
      return [offset+1,offset+2];
    });
    return {...w,works:items.map(item=>item.code),fixed:duration(true),estimate:duration(false),fields};
  });
  return {years:years.map(({topics,...intro})=>intro),works:[...works.values()],weeks,topics,edges,standards,
    beans:[5,10].map(seedbed),markdown};
}
