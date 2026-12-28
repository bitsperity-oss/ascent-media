export function approach(hash,topics){
  const [mode,id,prior,work,extra]=hash.split("/");
  if(mode!=="vorwissen"||extra!==undefined||prior===""||work==="")return;
  const topic=topics.find(t=>t.id===id);
  if(!topic?.prepare?.length)return;
  const path=prior?topic.prepare.find(p=>p.from===prior):topic.prepare[0];
  if(!path||work&&work!==path.work&&work!==path.quiz)return;
  return {topic,path,work,home:"vorwissen/"+id+"/"+path.from};
}
