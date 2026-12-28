import { el,button } from "../../shared/math/stage/dom.js";
import { sortPreview } from "./sort-preview.js";
import { mapPreview } from "./map-preview.js";
import { paper } from "../../shared/math/material/fibre.js";
import { groups,short,grade,componentSearch } from "./component-search.js";

paper();
const get=id=>document.getElementById(id);
const graph=JSON.parse(get("data").textContent);
const {find,byName}=componentSearch(graph);
const scenes=new Set(graph.scenes);
get("scenes").hidden=!scenes.size;
const query=get("query"),group=get("group"),year=get("year"),direct=get("direct"),list=get("list"),detail=get("detail");
const link=(text,href)=>el("a",{href,target:"_blank",rel:"noopener"},text);
const source=(path,text)=>link(text+" ↗","../../"+path);
const eyebrow=text=>el("p",{class:"eyebrow"},text);
const row=(...content)=>el("div",{class:"row"},...content);
const option=(value,text)=>el("option",{value},text);
const clear=()=>{query.value=group.value=year.value="";direct.checked=false;};
const amount=n=>n===1?"1 Verwendung":n+" Verwendungen";
get("info").textContent=graph.modules.length+" Dateien aus "+graph.works.length+" Werken, "+graph.primers.length+" Einstiegen, der Jahreskarte und der Galerie. Wähle eine Datei, um ihre Verwendung zu sehen.";
for(const [id,title] of Object.entries(groups))group.append(option(id,title));
for(const id of new Set(graph.works.map(grade)))year.append(option(id,id==="V"?"Brücken":"Klasse "+id));

function pathList(paths,separator=" · "){
  const line=el("div",{class:"paths"});
  paths.forEach((path,i)=>{
    const name=short(path);
    if(i)line.append(separator);
    line.append(byName.has(name)?el("a",{href:"#"+name},name):source(path,name));
  });
  return line;
}

function example({work,route}) {
  const q=work.primer;
  const related=button(q?"Bausteine des Einstiegs":"Bausteine des Werks",()=>{
    clear();
    query.value=work.id;
    search();
    query.focus();
    query.select();
  },null,"plain");
  if(q)return el("section",{class:"entry-card","data-primer":work.id},
    eyebrow("Vorwissen · "+q.from+" → "+work.topic),el("h3",{},work.title),
    route.length===2?el("p",{},"Direkt verwendet"):pathList(route.slice(1)," → "),
    el("div",{class:"cross"},source(q.file,q.key+" · Zeile "+q.line),
      scenes.has(work.id)?link("Zum Szenenbuch ↗","scenes.html#"+work.id):"",related));
  const img=el("img",{src:"../../works/"+work.id+"/preview.jpg",width:1280,height:800,loading:"lazy",alt:"Vorschau zu "+work.title});
  const cover=link("","../../works/"+work.id+"/preview.jpg");
  cover.append(img);
  return el("article",{"data-work":work.id},cover,eyebrow(work.topic+" · "+work.format),
    el("h3",{},work.title),route.length===2?el("p",{},"Direkt verwendet"):pathList(route.slice(1)," → "),
    el("div",{class:"cross"},source(route[0],work.id),
      scenes.has(work.id)?link("Zum Szenenbuch ↗","scenes.html#"+work.id):"",related));
}

function show({item,usage}){
  const {name,group,file,parents,examples}=item;
  const title=el("h2",{tabindex:"-1"},name);
  const box=el("div",{},eyebrow(groups[group]),row(title,source(item.path,"Quelltext")));
  const selector=file.exports.length?"{ "+file.exports.join(", ")+" } from ":"";
  if(name==="stage/style.css")box.append(el("p",{},"Diese Datei ist der gemeinsame Anfang jedes Stylesheets. Der Build setzt sie automatisch ein."));
  else box.append(el("code",{},'import '+selector+'"../../'+item.path+'";'));
  for(const [i,{title,note}] of examples.entries()){
    if(!i)box.append(el("div",{class:"note"},el("strong",{},title),el("p",{},note)));
    else box.append(el("details",{class:"note"},el("summary",{},title),el("p",{},note)));
  }
  if(examples.some(e=>e.demo==="sort")){
    box.append(sortPreview(),row(source("tools/math/sort-preview.js","Vorschau"),
      source("tools/math/route-board.js","Kieselbrett")));
  }
  const map=examples.some(e=>e.demo==="map");
  if(map){
    box.append(mapPreview(),row(source("tools/math/map-preview.js","Vorschau"),
      source("tools/math/guide-art.js","Kamerafahrt"),source("tools/math/guide-map.js","Hintergrundzeichnung")));
  }
  const relations=el("div",{class:"related"});
  for(const [label,paths] of [["Verwendet selbst",file.imports],["In anderen Bausteinen",parents]]){
    if(paths.length)relations.append(el("details",{},el("summary",{},label+" ("+paths.length+")"),pathList(paths)));
  }
  const total=item.usage.length;
  const summary=usage.length===total?amount(total):usage.length+" von "+total+" Verwendungen";
  const n=usage.filter(v=>v.work.primer).length;
  const labels=[n===usage.length?"":(usage.length-n)+(usage.length-n===1?" Werk":" Werke"),
    n?n+(n===1?" Einstieg":" Einstiege"):"",usage.filter(u=>u.route.length===2).length+" direkt"].filter(Boolean);
  const head=row(el("h3",{id:"total"},summary),el("small",{},labels.join(" · ")));
  const grid=el("div",{id:"results"});
  // Show different applications first, then the remaining chronological list.
  const scenes=new Set(),first=[],more=[];
  for(const use of usage){
    const key=use.route.length===2?use.work.topic:use.route.at(-2);
    (scenes.has(key)?more:first).push(use);
    scenes.add(key);
  }
  const queue=first.concat(more);
  const samples=queue.filter(u=>!u.work.primer).slice(0,2).map(({work})=>{
    const url="../../works/"+work.id+"/preview.jpg", open=link("",url);
    open.append(el("img",{src:url,alt:"Titelbild öffnen · "+work.title}));
    return open;
  });
  get("sample").replaceChildren(...samples);
  const extra=button("Weitere Beispiele",append);
  function append(){
    grid.append(...queue.splice(0,12).map(example));
    extra.hidden=!queue.length;
  }
  append();
  const helper=el("p",{class:"helper"},[
    n?"Für einen Einstieg im lokalen Player #vorwissen/ und das angegebene Themenpaar an die Adresse anhängen.":"",usage.length>n?
    "Die Werkvorschau zeigt das Titelbild. Der Pfad nennt die beteiligten Dateien vor dem Entfernen ungenutzten Codes. Zum Abspielen im lokalen Player die Werk-ID mit # an die Adresse anhängen.":""
  ].filter(Boolean).join(" "));
  if(name==="scenes/tasting.js")grid.append(el("a",{href:"gallery.html"},"In der Galerie ansehen →"));
  if(map&&!total)detail.replaceChildren(box,relations,el("p",{class:"helper"},
    "Im lokalen Player mit npm run mathematics öffnen. Hänge #tal/7 an die Adresse an. Die Jahreskarte verbindet die Playlists und ist kein eigenes Werk."));
  else detail.replaceChildren(box,relations,head,grid,extra,helper);
}

let selected;
function choose(found,node) {
  selected?.removeAttribute("aria-current");
  selected=node;
  node.setAttribute("aria-current","true");
  show(found);
}

function search(name=""){
  const results=find({text:query.value,group:group.value,year:year.value,direct:direct.checked});
  const buttons=results.map(found=>{
    const b=button(found.item.name,()=>{
      choose(found,b);
      history.replaceState(null,"","#"+found.item.name);
    });
    b.append(el("span",{"aria-label":amount(found.usage.length)},String(found.usage.length)));
    return b;
  });
  list.replaceChildren(...buttons);
  get("count").textContent=results.length===1?"1 Baustein":results.length+" Bausteine";
  if(!results.length){
    get("sample").replaceChildren();
    detail.replaceChildren(el("h2",{},"Kein Treffer"),el("p",{class:"lead"},"Probiere ein anderes Wort oder lösche einen Filter."));
    return;
  }
  const index=Math.max(0,results.findIndex(r=>r.item.name===name));
  const result=results[index],node=buttons[index];
  choose(result,node);
  list.scrollTop=node.offsetTop-buttons[0].offsetTop;
  history.replaceState(null,"","#"+result.item.name);
}
function visit(){
  clear();
  search(location.hash.slice(1));
}
get("reset").onclick=()=>{clear();search();query.focus();};
for(const input of [query,group,direct,year])input.oninput=()=>search();
window.addEventListener("hashchange",()=>{
  visit();
  detail.querySelector("h2").focus();
});
visit();
