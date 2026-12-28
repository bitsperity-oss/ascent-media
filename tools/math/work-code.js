// Public lesson codes survive insertions in a playlist. V1–V9 already
// address their respective bridge topics, so only year works get aliases.
const short=/^([6-9]|1[0-3])([A-L])(\d{2})$/i;
export function workCode(id){
  const match=/^m0?([6-9]|1[0-3])([a-l])(\d{2})$/.exec(id);
  return match?match[1]+match[2].toUpperCase()+match[3]:undefined;
}
export function workId(code){
  const match=short.exec(code);
  if(match)return "m"+match[1].padStart(2,"0")+match[2].toLowerCase()+match[3];
}
