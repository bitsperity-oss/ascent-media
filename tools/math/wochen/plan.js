import { sixthYear } from "../../../vision/mathematik/wochen/06.js";
import { paper } from "../paper.js";
import { practice } from "../heft/tasks.js";
import { workId } from "../work-code.js";

// One pass through the playlist. Codes identify the last work of a section,
// not a numeric range. A new film inserted in the middle stays with its topic.
export function timetable(plan){
  const year=plan.years.find(y=>y.grade===6);
  const topics=year.topics.map(t=>({...t,...paper(plan,t)}));
  const {index}=practice(topics);
  const weeks=[],due=new Map();
  let n=0,cursor=0;
  for(const [code,items,title,explore,question,solution] of sixthYear){
    const number=weeks.length+1;
    const week={number,title,explore,question,solution,works:[],sheets:[],recall:due.get(number)};
    weeks.push(week);
    if(!code)continue;
    const topic=topics[n],stop=workId(code);
    const last=topic?.works.findIndex(w=>w.id===stop);
    if(!topic||last<cursor)throw Error("Reihenfolge der Wochen prüfen bei "+code);
    week.topic=topic.id;
    week.works=topic.works.slice(cursor,last+1).map(w=>w.id);
    week.sheets=items.map(no=>{
      const key=topic.id+"-"+no,folio=index.get(key);
      if(!folio)throw Error("Unbekannte Aufgabe im Werkheft "+key);
      return {no,folio};
    });
    cursor=last+1;
    if(cursor===topic.works.length){
      due.set(number+3,topic.id);
      n++;cursor=0;
    }
  }
  if(n!==topics.length)throw Error("Die Wochen reichen noch nicht bis zum Jahresende.");
  // A later visit to the final question can fall into the following year.
  const after=Array.from(due).filter(([number])=>number>weeks.length);
  if(after.length!==1)throw Error("Rückblick am Jahresende prüfen");
  weeks.at(-1).later=after[0][1];
  return weeks;
}
