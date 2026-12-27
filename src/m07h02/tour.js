export default async function({jump,snap,bounds}){
  for(const [t,name] of [[121,"alle"],[156,"gedreht"]]){
    await jump(t);
    await bounds();
    await snap(name);
  }
}
