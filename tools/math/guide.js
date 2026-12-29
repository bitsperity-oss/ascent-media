import { wordBook } from "./woerter/view.js";
import { workCode } from "./work-code.js";
import { landscape,windowAt } from "./guide-art.js";
import { firstGrade,strands,views,records,search } from "./guide-index.js";

function el(tag,text="",name=""){
  const node=document.createElement(tag);
  node.className=name;node.textContent=text;
  return node;
}
function link(target,text,name){
  const node=el("a",text,name);
  node.href="#"+target;
  return node;
}
function nav(title,name){
  const node=el("nav","",name);
  node.setAttribute("aria-label",title);
  return node;
}
const fmt=value=>value.toLocaleString("de-DE",{maximumFractionDigits:4});
let strand=0;

export function showValley(root,topics,initial,script){
  const layout=el("div","","valley");
  const map=el("section","","atlas");
  const picture=el("div","","landscape");
  const canvas=el("canvas"),inset=el("div","","corners");
  canvas.setAttribute("role","img");
  const scale=el("div","","scale");
  picture.append(canvas,inset,scale);
  const selector=nav("Klasse auf der Jahreskarte","scale-nav");
  const buttons=[];
  for(let grade=firstGrade;grade<firstGrade+views.length;grade++){
    const a=link("tal/"+grade,String(grade));
    a.setAttribute("aria-label","Klasse "+grade);
    selector.append(a);buttons.push(a);
  }
  const measure=el("p","","measure");
  const fact=el("details","","scale-fact");
  map.append(selector,picture,measure,fact);
  const info=el("section","","year-info");
  info.setAttribute("aria-live","polite");
  info.setAttribute("aria-atomic","true");
  layout.append(map,info);
  const journey=el("section","","journey");
  const choices=nav("Eine Idee verfolgen","strand-nav");
  const list=el("ol");
  let current=initial;
  function paintSteps(){
    const children=strands[strand].steps.map(([id,text],index)=>{
      const topic=topics.find(t=>t.id===id);
      const li=el("li");
      const badge=el("b",id);
      const question=el("span",text);
      const a=topic?link(id,""):el("span");
      a.append(badge,question);
      if(topic)a.append(el("small",topic.title));
      if(current===index+firstGrade)li.className="here";
      li.append(a);
      return li;
    });
    list.replaceChildren(...children);
    Array.from(choices.children).forEach((item,i)=>item.setAttribute("aria-pressed",String(i===strand)));
  }
  strands.forEach(({name},i)=>{
    const choice=el("button",name);
    choice.onclick=()=>{strand=i;paintSteps();};
    choices.append(choice);
  });
  journey.append(el("h2","Eine Idee, acht Jahre"),choices,list);
  root.replaceChildren(layout,journey);
  let art;
  function display(grade){
    const index=grade-firstGrade;
    current=grade;
    for(const [i,button] of buttons.entries()){
      if(i===index)button.setAttribute("aria-current","page");
      else button.removeAttribute("aria-current");
    }
    const [title,scene,question,explanation]=views[index];
    const {width,height,area}=windowAt(index);
    const description=fmt(width)+" m × "+fmt(height)+" m = "+fmt(area)+" m²";
    canvas.setAttribute("aria-label",title+". "+scene+" Ausschnitt im Modell. "+description);
    inset.hidden=!index;
    inset.setAttribute("aria-hidden","true");
    scale.textContent=fmt(width/9)+" m";
    measure.replaceChildren(el("span",description),
      el("span",index?"Helle Ecken · Klasse "+(grade-1):"Goldener Rahmen · 1 m²"));
    fact.open=false;
    fact.replaceChildren(el("summary",question),el("p",explanation));
    const first=topics.find(t=>t.id===grade+"A"),last=topics.find(t=>t.id===grade+"L");
    const start=first?.year?.start;
    const actions=nav("In die Klasse","year-actions");
    if(first)actions.append(link(first.id,"Themen der Klasse "+grade+" →","primary"));
    if(last)actions.append(link(last.id,last.title));
    info.replaceChildren(el("small","Klasse "+grade+" · "+title),
      el("h2",start?.title??title),el("p",start?.intro??scene),actions);
    paintSteps();
    if(art)art.go(grade);
    else art=landscape(canvas,grade,script);
  }
  display(initial);
  return {display,destroy:()=>art.destroy()};
}

// State lives in this page only. Returning from a work restores the result,
// even if it was far down the list. Neither the query nor the filters leave
// the browser or become part of a URL.
const filters={query:"",grade:"",mode:"",format:"",subject:""};
let limit=12,selected;
export async function makeFinder(topics){
  const response=await fetch("/descriptions");
  if(!response.ok)throw new Error("Die lokalen Werkbeschreibungen fehlen.");
  return finderFor(topics,await response.json());
}
export function finderFor(topics,descriptions){
  const rows=records(topics,descriptions);
  return root=>{
    const heading=el("h2","Mathematik finden");
    const searchbox=el("search","","finder");
    const label=el("label","Suchbegriff");
    const query=el("input");
    query.type="search";
    query.autocomplete="off";
    query.placeholder=topics.some(t=>t.grade==="7")?"Thema, Titel, 6A13, 7F, 97H20 …":"Thema, Titel, 6A13, 6F, 97H20 …";
    query.value=filters.query;query.maxLength=100;
    label.append(query);
    searchbox.append(label);
    const controls=[];
    function filter(key,title,options,name=v=>v){
      const label=el("label",title),sel=el("select");
      sel.append(new Option("Alle",""));
      for(const value of new Set(options))sel.append(new Option(name(value),value));
      sel.value=filters[key];
      sel.name=key;
      controls.push(sel);
      sel.onchange=()=>{filters[key]=sel.value;refresh();};
      label.append(sel);searchbox.append(label);
    }
    filter("grade","Schuljahr",topics.map(t=>t.grade),g=>g==="Brücken"?g:"Klasse "+g);
    filter("mode","Lernziel",rows.map(r=>r.work.mode));
    filter("format","Format",rows.map(r=>r.work.format).sort((a,b)=>a.localeCompare(b,"de")));
    filter("subject","Fachgebiet",rows.map(r=>r.subject).sort((a,b)=>a.localeCompare(b,"de")));
    const book=wordBook(rows,filters,value=>{
      filters.query=query.value=value;
      refresh();
    });
    const counter=el("p","","match-count");
    counter.setAttribute("role","status");
    const reset=el("button","Zurücksetzen");
    const status=el("div","","match-status");
    status.append(counter,reset);
    const hits=el("ul","","matches");
    const more=el("button","Weitere anzeigen","more");
    query.oninput=()=>{filters.query=query.value;refresh();};
    reset.onclick=()=>{
      for(const control of controls)filters[control.name]=control.value="";
      filters.query=query.value="";
      refresh();query.focus();
    };
    function card({work,topic,summary,place,msc}){
      const li=el("li"),a=link("fund/"+work.id,"","hit");
      const img=Object.assign(el("img"),{src:work.cover??"/cover/"+work.id,alt:"",loading:"lazy"});
      const name=el("strong",work.title);
      const note=el("small",(workCode(work.id)??topic.id)+" · "+work.mode+" · "+work.format+" · "+Math.ceil(work.seconds/60)+" min");
      const desc=el("p",summary);
      const field=el("small",place.join(" › ")+" · MSC "+msc,"field");
      a.append(img,note,name,desc);
      a.onclick=()=>{selected=work.id;};
      li.append(a,field,link(topic.id,topic.id+" · "+topic.title+" →","source-theme"));
      return li;
    }
    let results;
    function populate(append=false){
      const offset=append?hits.children.length:0;
      const next=results.slice(offset,limit).map(card);
      if(!append){
        hits.replaceChildren();
        book.show(results);
      }
      hits.append(...next);
      more.hidden=limit>=results.length;
      const n=results.length;
      counter.textContent=n===1?"1 Treffer":n?(n===hits.children.length?n+" Treffer":hits.children.length+" von "+n+" Treffern"):
        "Kein Treffer. Versuche ein kürzeres Wort oder ändere einen Filter.";
      if(append&&next.length)next[0].querySelector(".hit").focus();
    }
    function refresh(){
      limit=12;
      results=search(rows,filters);
      populate();
    }
    more.onclick=()=>{limit+=12;populate(true);};
    root.replaceChildren(heading,searchbox,book.node,status,hits,more);
    results=search(rows,filters);
    populate();
    const previous=selected&&hits.querySelector('[href="#fund/'+selected+'"]');
    if(previous){
      previous.focus({preventScroll:true});
      previous.scrollIntoView({block:"center"});
    }else if(!matchMedia("(pointer:coarse)").matches)query.focus({preventScroll:true});
    selected=undefined;
  };
}
