// Read-only local player. Only the catalogue, built packages and the SDK window are served.
import { readFile,readdir } from "node:fs/promises";
import { createServer } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { readWork } from "./read-work.js";
import { SHELL,SHELL_HEADERS,encodeParcel } from "@bitsperity/ascent-engine/window";
import { load } from "../../vision/mathematik/plan.mjs";
import { paper } from "./paper.js";
import { localSheets,materials } from "./heft/serve.js";
import { yearInfo } from "./years.js";
import { prepareTrials } from "./lernprobe/walks.js";
import { prepare as prepareProbes } from "./primer/index.js";

const sdk=import.meta.resolve("@bitsperity/ascent-engine/window");
const root=fileURLToPath(new URL("../../works/",import.meta.url));
const staticFiles=new Map([
  ["/",["text/html","./player.html"]],
  ["/klasse-6/tal.ogg",["audio/ogg","../../shared/math/audio/six/tal.ogg"]],
  ["/walk-route.js",["text/javascript","./lernprobe/route.js"]],
  ["/walk.css",["text/css","./lernprobe/walk.css"]],
  ["/wochen.css",["text/css","./wochen/weeks.css"]],
  ["/work-code.js",["text/javascript","./work-code.js"]],
  ["/player.js",["text/javascript","./player.js"]],
  ["/heft.css",["text/css","./heft/book.css"]],
  ["/heft-druck.js",["text/javascript","./heft/press.js"]],
  ["/player.css",["text/css","./player.css"]],
  ["/approach.js",["text/javascript","./primer/approach.js"]],
  ["/primer.css",["text/css","./primer.css"]],
  ["/detail.css",["text/css","../../shared/math/stage/detail.css"]],
  ["/formula-reader.css",["text/css","../../shared/math/stage/formula-reader.css"]],
  ["/illustration.css",["text/css","../../shared/math/stage/illustration.css"]],
  ["/guide.css",["text/css","./guide.css"]],
  ["/window.js",["text/javascript",sdk]],
  ["/parcel.js",["text/javascript",new URL("parcel.js",sdk)]],
  ["/fraunces.woff2",["font/woff2","../../shared/math/type/fraunces.woff2"]],
  ["/plex-sans.woff2",["font/woff2","../../shared/math/type/plex-sans.woff2"]]
]);

// The overview is optional. Only build fixed entry points on first
// use. No source path, arbitrary import or user search term comes from a URL.
const guides=new Map([["/guide.js","./guide.js"],["/guide-map.js","./guide-map.js"],["/primer.js","./primer/all.js"],["/walk.js","./lernprobe/show.js"],
  ["/wochen.js","./wochen/show.js"]]);
async function compile(entry){
  const source=fileURLToPath(new URL(entry,import.meta.url));
  const result=await build({entryPoints:[source],bundle:true,format:"esm",target:"es2022",
    external:["/guide-map.js"],write:false});
  return result.outputFiles[0].contents;
}
async function describe(ids){
  const data={};
  const items=Array.from(ids);
  for(let i=0;i<items.length;i+=24){
    await Promise.all(items.slice(i,i+24).map(async id=>{
      const info=JSON.parse(await readFile(join(root,id,"work.json"),"utf8"));
      data[id]={summary:info.summary.de,description:info.description.de,
        place:info.place,msc:info.tags.find(tag=>tag.startsWith("msc2020-")).slice(8).toUpperCase()};
    }));
  }
  return JSON.stringify(data);
}

async function prepare(id) {
  return encodeParcel(await readWork(join(root,id)));
}

export async function player({preview=[],port=0}={}) {
  const plan=load(), ids=new Set();
  const topics=[];
  const existing=new Set(await readdir(root));
  for(const topic of [...plan.years.flatMap(year=>year.topics),...plan.bridges]){
    const works=topic.works.filter(w=>(Object.hasOwn(plan.status.completed,w.id)||preview.includes(w.id))&&existing.has(w.id))
      .map(({id,title,format,seconds})=>{
        ids.add(id);
        const {name,mode}=plan.formats[format];
        return {id,title,format:name,mode,seconds};
      });
    if(!works.length) continue;
    topics.push({id:topic.id,title:topic.title,grade:topic.id.startsWith("V")?"Brücken":topic.id.slice(0,-1),
      scope:topic.scope,requires:topic.requires,works,
      year:yearInfo(plan.years.find(g=>g.topics.includes(topic)),topic),
      paper:works.length===topic.works.length?paper(plan,topic):undefined});
  }
  const sheet=localSheets(plan);
  for(const t of topics)if(t.paper)t.paper.fields=materials(t.id,t.paper.tasks);
  prepareProbes(topics,plan);
  prepareTrials(topics,plan);
  const recent=new Map(),bundles=new Map();
  let descriptions,cards,weeks,workbookFile,portableYear;
  function open(id) {
    if(!recent.has(id)){
      if (recent.size>=4) recent.delete(recent.keys().next().value);
      recent.set(id,prepare(id));
    }
    return recent.get(id);
  }
  const server=createServer(async(req,res)=>{
    const host="127.0.0.1:"+server.address().port;
    if(req.headers.host!==host||req.method!=="GET") return res.writeHead(403).end();
    const path=new URL(req.url,"http://"+host).pathname;
    res.setHeader("x-content-type-options","nosniff");
    res.setHeader("referrer-policy","no-referrer");
    res.setHeader("cross-origin-resource-policy","same-origin");
    const send=(kind,body)=>res.setHeader("content-type",kind).end(body);
    try {
      if(path==="/wochen/6"){
        if(!weeks){
          const {timetable}=await import("./wochen/plan.js");
          const list=timetable(plan);
          if(list.some(w=>w.works.some(id=>!ids.has(id))))return res.writeHead(404).end();
          weeks=JSON.stringify(list);
        }
        return send("application/json",weeks);
      }
      // Only a deliberate request from our own player starts the bigger
      // export with Chromium. Share one build between tabs, retry on error.
      if(path==="/heft/6/Klasse-6.html"){
        if(req.headers["x-ascent-export"]!=="6")return res.writeHead(404).end();
        const {filename,year}=await import("./jahr/export.js");
        portableYear??=year(plan).then(html=>Buffer.from(html)).catch(error=>{
          portableYear=undefined;
          throw error;
        });
        res.setHeader("content-disposition",'attachment; filename="'+filename+'"');
        return send("text/html; charset=utf-8",await portableYear);
      }
      if(path==="/heft/6/Lernkarten-6.html"){
        const {filename,cardBook}=await import("./lernprobe/export.js");
        res.setHeader("content-disposition",'attachment; filename="'+filename+'"');
        return send("text/html; charset=utf-8",await (cards??=cardBook(plan)));
      }
      if(path==="/heft/6/Werkstatt-6.html"){
        const {filename,workbook}=await import("./uebungen/export.js");
        res.setHeader("content-disposition",'attachment; filename="'+filename+'"');
        return send("text/html; charset=utf-8",await (workbookFile??=workbook(plan)));
      }
      if(path.startsWith("/heft/")){
        const doc=sheet(path);
        if(doc){
          res.setHeader("content-security-policy","default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
          return send(...doc);
        }
      }
      if(path==="/shell") return res.writeHead(200,SHELL_HEADERS).end(SHELL);
      if(path==="/catalogue") return send("application/json",JSON.stringify(topics));
      if(path==="/descriptions")return send("application/json",await (descriptions??=describe(ids)));
      if(guides.has(path)){
        if(!bundles.has(path))bundles.set(path,compile(guides.get(path)));
        return send("text/javascript",await bundles.get(path));
      }
      if(path==="/") res.setHeader("content-security-policy","default-src 'self'; img-src 'self' data:; frame-src http://"+host+"/shell; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'");
      if(staticFiles.has(path)){
        const [type,file]=staticFiles.get(path);
        return send(type,await readFile(new URL(file,import.meta.url)));
      }
      const [_,route,id,extra]=path.split("/");
      if(extra===undefined&&ids.has(id)){
        if(route==="play") return send("application/octet-stream",await open(id));
        if(route==="cover") return send("image/jpeg",await readFile(join(root,id,"preview.jpg")));
      }
      res.writeHead(404).end();
    } catch (error) {
      console.error(error);
      res.writeHead(500).end();
    }
  });
  await new Promise((ok,fail)=>server.once("error",fail).listen(port,"127.0.0.1",ok));
  return {server,address:"http://127.0.0.1:"+server.address().port+"/"};
}

if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const {address}=await player({port:Number(process.env.PORT??0)});
  console.log("Ascent Mathematics · "+address);
}
