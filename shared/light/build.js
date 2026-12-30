import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { films, series } from "./catalogue.js";

const root=fileURLToPath(new URL("../../",import.meta.url));
const shared=root+"shared/light/", assets=root+"shared/together/public/";

export async function bundle(name){
  const film=films.find(item=>item.name===name);
  if(!film)throw new Error("Missing First Light film "+name);
  const from=root+"src/"+name+"/",to=root+"works/"+name+"/";
  const score=JSON.parse(await readFile(from+"score.json","utf8"));
  const icons=film.app==="bitsperity" ? films.slice(1,-1).map(s=>s.app) :
    film.app==="Moonstone" ? ["Moonstone","Ascent","Wave"] : [film.app];
  const images=Object.fromEntries(["bitsperity",...icons].map(app=>
    [app,app==="bitsperity"?"star.webp":app.toLowerCase()+".png"]));
  const about={
    name,title:{en:film.title},summary:{en:film.summary},
    description:{en:film.description+"\n\n"+series+" · An imagined opening night in New York. The people and examples in this film are fictional."},
    kind:"film",place:["Technology",film.place],tags:film.tags,languages:["en"],
    preview:"preview.webp",minutes:Number((score.duration/60).toFixed(5)),
    devices:["phone","desktop"],license:"MIT AND CC-BY-SA-4.0",
  };
  await rm(to,{recursive:true,force:true});
  await mkdir(to,{recursive:true});
  await cp(assets+"fonts",to+"fonts",{recursive:true});
  await Promise.all(["star.webp","read-asset.js"].map(file=>cp(assets+file,to+file)));
  for(const key of icons)await cp(shared+"assets/"+images[key],to+images[key]);
  await cp(from+"mix.mp3",to+"mix.mp3");
  await cp(from+"preview.webp",to+"preview.webp");
  await cp(shared+"style.css",to+"style.css");
  const html=await readFile(shared+"index.html","utf8");
  await writeFile(to+"index.html",html.replaceAll("FILM_TITLE",film.title));
  await writeFile(to+"work.json",JSON.stringify(about,null,2)+"\n");
  await build({
    entryPoints:[from+"main.js"],outfile:to+"main.js",bundle:true,format:"esm",
    minify:true,target:"es2022",legalComments:"eof",
    define:{__FILM__:JSON.stringify({...film,images})},
  });
}
