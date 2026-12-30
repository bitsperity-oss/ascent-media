import { films } from "../../shared/light/catalogue.js";
export const home="Filme/First Light";
export const names=films.map((film,i)=>String(i+1).padStart(2,"0")+" - "+film.title.replace(" · "," - ").replace("?",""));
export const folders={wide:"Widescreen",phone:"Portrait",posters:"Covers"};
export function select(){
  const requested=process.argv.slice(2);
  if(requested.some(s=>!films.some(f=>f.name===s)))throw Error("Use a First Light work name");
  return films.map((film,i)=>({...film,id:i,file:names[i]})).filter(film=>!requested.length||requested.includes(film.name));
}
