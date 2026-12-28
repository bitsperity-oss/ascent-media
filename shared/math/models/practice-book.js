import {solutionClip} from "./solution-clip.js";
import {evaluate} from "../tasks/answer.js";

// One column per mathematical idea, in a different order on each sheet.
// Drafts, errors, requests for help and successes only concern a single
// problem. Bookmarks contain a position, never a mark or a draft answer.
export function practiceBook(sheets){
  if(!Array.isArray(sheets)||sheets.length<2)throw RangeError("Mindestens zwei Übungsblätter angeben.");
  const length=sheets[0]?.steps?.length;
  if(!length)throw RangeError("Ein leeres Übungsblatt.");
  const ideas=new Set(sheets[0].steps.map(s=>s.idea));
  const names=new Set();
  for(const sheet of sheets){
    const row=sheet.steps?.map(s=>s.idea);
    if(!sheet.name||names.has(sheet.name)||row?.length!==length||new Set(row).size!==length||
        row.some(key=>!key||!ideas.has(key)))throw RangeError("Jedes Blatt braucht einen eigenen Namen und jede Idee genau einmal.");
    names.add(sheet.name);
  }
  const pages=sheets.flatMap(({steps},sheet)=>steps.map((step,i)=>{
    const fields=step.fields??[];
    if(!step.title||!step.question||!step.hint||!step.solution||!fields.length||
        fields.some(f=>!f.id||!["choice","multi","number","term"].includes(f.type))||
        new Set(fields.map(f=>f.id)).size!==fields.length)throw RangeError("Eine Aufgabe oder ein überprüfbares Feld fehlt.");
    const index=sheet*length+i;
    const record={assisted:false,done:false,seen:false,hint:false,values:{},attempts:0,last:null};
    function edit(values){
      if(record.done||record.seen)record.assisted=true;
      record.values={...values};
      record.done=false;record.seen=false;record.last=null;
    }
    function check(values){
      edit(values);
      const result=evaluate(fields,record.values);
      record.last=result;
      record.done=result.accepted;
      // A repeated empty submission or a spelling problem is not an
      // attempt. Partial mathematical feedback, including confirmation
      // of one entry, is help on a subsequent independent try.
      if(result.evidence.some(x=>x.state==="ok"||x.state==="retry")){
        record.attempts++;
        if(!record.done)record.assisted=true;
      }
      return result;
    }
    function help(solution=false){
      if(record.done)return;
      record.assisted=true;record.hint=true;
      if(solution){record.seen=true;record.last=null;}
    }
    return {index,sheet,position:i,step,record,edit,check,help};
  }));
  function similar(index){
    const origin=pages[index];
    if(!origin)return;
    for(let i=1;i<sheets.length;i++){
      const target=(origin.sheet+i)%sheets.length;
      const match=pages.find(page=>page.sheet===target&&page.step.idea===origin.step.idea);
      const r=match.record;
      if(!r.done&&!r.assisted&&!r.last&&!Object.values(r.values).some(v=>Array.isArray(v)?v.length:v!=null&&v!==""))
        return match.index;
    }
  }
  return {pages,length,similar};
}

export function illustrated({scene,...step}){
  const clip=solutionClip({...scene,requireAnswer:true});
  // Opening a worked example starts the player, with no change to the
  // actual result. The ordinary clip, detail tool and calm frame all agree.
  const visual=r=>r.seen?{...r,done:true}:r;
  return {...step,clip:{...clip,visible:r=>clip.visible(visual(r)),
    frame:(r,...args)=>clip.frame(visual(r),...args)}};
}
