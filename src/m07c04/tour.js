export default async function({jump,bounds,snap}){
  for(const [t,name] of [[115.8,"verteilen"],[126,"vorzeichen"],[149,"widerspruch"],[226,"allgemein"],[242.5,"beispiele"]]){
    await jump(t);
    await bounds();
    await snap(name);
  }
}
