export const directory="wochen/6";
export const home=n=>directory+"/"+n;

export function weekRoute(hash,weeks,topics){
  if(hash===directory)return {directory:true};
  const [kind,grade,n,entry,extra]=hash.split("/");
  if(kind+"/"+grade!==directory||extra!==undefined||entry==="")return;
  const week=weeks.find(w=>String(w.number)===n);
  if(!week)return;
  const now=home(n);
  if(!entry)return {week,now};
  if(entry==="karte"||entry==="danach"){
    const id=entry==="karte"?week.recall:week.later;
    const topic=topics.find(t=>t.id===id);
    if(!topic?.trial)return;
    return {week,now,topic,card:true};
  }
  const i=week.works.indexOf(entry);
  if(i<0)return;
  const after=week.works[i+1];
  return {week,now,work:entry,pos:i,next:after?now+"/"+after:now};
}
