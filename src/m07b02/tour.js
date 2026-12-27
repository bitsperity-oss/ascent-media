export default async function({jump,snap,bounds}){
  for(const [t,name] of [[109,"viertel"],[157,"ueber"],[179,"achse"],[213,"summe"]]){
    await jump(t);
    await bounds();
    await snap(name);
  }
}
