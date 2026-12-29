function outlook(hash,topics){
  const [,grade,id,n,work,extra]=hash.split("/");
  if(grade!=="6"||extra!==undefined||work==="")return;
  const last=topics.find(t=>t.id==="6L");
  const trips=last?.year?.outlook;
  if(!trips?.length)return;
  if(hash==="ausblick/6")return {topic:last,trips};
  const trip=trips.find(t=>t.id===id);
  if(!trip)return;
  const index=trip.steps.findIndex((_,i)=>String(i+1)===n);
  const path=trip.steps[index];
  if(!path||work&&work!==path.work)return;
  const topic=path.from?topics.find(t=>t.id===path.from):last;
  return {topic,trips,trip,index,path,work,home:"ausblick/6/"+id+"/"+n};
}

export function approach(hash,topics){
  if(hash.startsWith("ausblick/"))return outlook(hash,topics);
  const [mode,id,prior,work,extra]=hash.split("/");
  if(mode!=="vorwissen"||extra!==undefined||prior===""||work==="")return;
  const topic=topics.find(t=>t.id===id);
  if(!topic?.prepare?.length)return;
  const path=prior?topic.prepare.find(p=>p.from===prior):topic.prepare[0];
  if(!path||work&&work!==path.work&&work!==path.quiz)return;
  return {topic,path,work,home:"vorwissen/"+id+"/"+path.from};
}
