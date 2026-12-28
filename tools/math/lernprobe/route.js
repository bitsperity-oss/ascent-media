// An optional route can only play its assigned work and always returns to
// this topic. The address contains a position, never a learner's answer.
export const directory="lernprobe";
export const home=id=>directory+"/"+id;
export function station(id,index){
  return home(id)+(index?"/"+(index+1):"");
}
export const launch=(id,i,work)=>home(id)+"/"+(i+1)+"/"+work;
export function localRoute(hash,topics){
  const [mode,id,step,work,extra]=hash.split("/");
  if(mode!==directory||extra!==undefined||work==="")return;
  if((hash===directory||hash===directory+"/karten")&&topics.some(t=>t.trial)){
    return {directory:true,cards:id==="karten"};
  }
  const topic=topics.find(t=>t.id===id);
  if(!topic?.trial)return;
  const path=home(id);
  if(step==="karte"&&!work)return {topic,home:path,card:true};
  if(step==="pause"&&!work)return {topic,home:path,rest:true};
  const items=topic.trial.steps;
  const i=step===undefined?0:items.findIndex((_,j)=>String(j+1)===step);
  if(i<0||work&&work!==items[i])return;
  const next=i+1<items.length?station(id,i+1):path+"/pause";
  return {topic,home:path,index:i,work,now:station(id,i),next};
}
