import {el} from "../../../shared/math/stage/dom.js";
import {alpineLake} from "../../../shared/math/material/alpine-lake.js";
import {thumbnail,pictureQueue} from "../lernprobe/shelf.js";
import {workCode} from "../work-code.js";

const link=(text,hash,cls="")=>el("a",{href:"#"+hash,class:cls},text);
const fold=(title,text)=>el("details",{},el("summary",{},title),el("p",{},text));
const print=(name,key)=>el("a",{href:"/heft/6/"+key,rel:"noopener noreferrer",target:"_blank"},name);
const small=text=>el("small",{},text);
const minutes=w=>Math.ceil(w.seconds/60)+" min";
function place(root,page){
  root.replaceChildren(page);
  window.scrollTo(0,0);
  const title=page.querySelector("h1");
  title.tabIndex=-1;
  title.focus({preventScroll:true});
}

// A single, brief ripple on the opening spread. Both this cover and the
// films use the same mountain profile. No loop, and still in reduced motion.
function opening(canvas){
  const paint=alpineLake(),ctx=canvas.getContext("2d");
  ctx.scale(2,2);
  const calm=matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  const start=performance.now();
  function draw(){
    const t=Math.min(4,(performance.now()-start)/1000);
    paint(ctx,calm.matches?0:t-t*t/8);
    if(!calm.matches&&t<4)timer=setTimeout(draw,50);
  }
  draw();
  return {destroy(){clearTimeout(timer);}};
}

export function home(root,{topics,weeks},recent){
  const year=topics.filter(t=>t.year),first=year[0];
  const {start,count}=first.year;
  const page=el("div",{class:"volume"});
  const canvas=el("canvas",{"aria-hidden":"true",width:1520,height:800});
  const actions=el("nav",{"aria-label":"Einsteigen"},link("Mit den Bohnen beginnen →","lernprobe/6A","go"),
    link("Alle Themen","themen"));
  const head=el("div",{},small("Klasse 6 · "+weeks.length+" Wochen"),el("h1",{},"Mathematik im Tal"),
    el("p",{},start.intro),actions);
  const hero=el("section",{class:"opening"},head,canvas);
  const intro=el("details",{class:"first-step"},el("summary",{},"Was brauche ich am Anfang?"),
    el("p",{},start.entry),fold("Nach deinem Versuch",start.solution),
    el("nav",{},link("Das Bündeln noch einmal üben","V1"),print("Zwei Blätter für die erste Runde","Erste-Runde")),
    el("p",{},"Lege einen Stift und ein Blatt bereit. Alle Werke laufen ohne Netz. Merk dir für morgen das Kürzel deiner nächsten Aufgabe. Wenn du diese Datei schließt oder neu lädst, sind deine Eingaben wieder weg."));
  const shelf=el("ol",{class:"try-list"});
  const startAt=el("h2",{tabindex:"-1"},"Zwölf Themen im Tal");
  const section=el("section",{class:"shelf"},el("div",{class:"shelf-title"},startAt,
    link("Jahresplaylist · "+count+" Werke →","jahr/"+first.works[0].id)),shelf);
  if(location.hash!=="#themen")page.append(hero,intro);
  else startAt.replaceWith(el("h1",{},"Zwölf Themen im Tal"));
  if(recent)page.append(el("p",{class:"bookmark"},"Zuletzt geöffnet · ",link(recent.title,recent.hash)));
  page.append(section);
  const art=pictureQueue();
  for(const t of year){
    const {draw,canvas}=thumbnail(t);
    art.add(canvas,draw);
    const a=link("",t.id);
    const months=weeks.filter(w=>w.topic===t.id);
    a.append(el("div",{class:"try-art"},canvas),
      el("div",{class:"try-caption"},small(t.id+" · Woche "+months[0].number+"–"+months.at(-1).number),
        el("h3",{},t.title),el("span",{},t.works.length+" Werke")));
    shelf.append(el("li",{},a));
  }
  page.append(el("div",{class:"last-step"},small("Das ganze Jahr im Blick"),el("h2",{},"Wie viel ist ein Millimeter Regen?"),
    el("p",{},"Auf dem Glasdach treffen Brüche, Messen und Raum zusammen. Zeige an einem einzigen Quadrat, was du jetzt erklären kannst."),
    el("nav",{},link("Zum Jahresbeweis →","beweis/6L","go"),link("Drei Ideen für eine neue Aufgabe","ausblick/6"),link("Vom Glasdach zum ganzen Tal","tal/6"))));
  place(root,page);
  const lake=canvas.isConnected?opening(canvas):undefined;
  return {destroy(){art.destroy();lake?.destroy();}};
}

function information(w,descriptions){
  const {summary,place,msc}=descriptions[w.id];
  const figure=el("img",{src:w.cover,alt:"",loading:"lazy",width:288,height:180});
  const tag=(workCode(w.id)??"V1")+" · "+w.format+" · "+minutes(w);
  const a=link("",w.id,"volume-item");
  a.append(figure,el("div",{},small(tag),el("h3",{},w.title),el("p",{},summary)));
  return el("li",{"data-mode":w.mode},a,el("small",{class:"field"},place.join(" → ")+" · MSC "+msc));
}

export function topicView(root,t,{topics,weeks,descriptions},from){
  const others=topics.filter(q=>q.year),index=others.indexOf(t);
  const schedule=weeks.filter(w=>w.topic===t.id);
  const label=t.year?t.id+" · "+t.works.length+" Werke":"Vor Klasse 6 · "+t.id;
  const links=el("nav",{"aria-label":"Einstiege"},link(t.year?"Thema starten →":"Zur Brücke →",t.works[0].id,"go"));
  if(t.prepare)links.append(link("Vorwissen prüfen","vorwissen/"+t.id));
  if(t.trial)links.append(link("Am Tisch ausprobieren","lernprobe/"+t.id),link("Karte für später","lernprobe/"+t.id+"/karte"));
  const intro=t.year?.question?[el("p",{},t.year.question),fold("Mathematische Begriffe",t.scope)]:[el("p",{},t.scope)];
  const page=el("div",{class:"volume"},link("← Alle Themen","themen","back"),
    el("header",{class:"chapter"},small(label),el("h1",{},t.title),...intro,links));
  if(schedule.length){
    const line=el("nav",{class:"editions","aria-label":"Plan und Papier"});
    for(const w of schedule)line.append(link("Woche "+w.number,"wochen/6/"+w.number));
    line.append(print("Zeichenblätter "+t.id,t.id));
    if(t.id==="6J")line.append(print("Faltbogen","Faltbogen"));
    for(const sheet of t.paper.fields)line.append(print(sheet.label,sheet.edition));
    page.append(line);
  }
  const list=el("ol",{class:"works"});
  for(const w of t.works)list.append(information(w,descriptions));
  page.append(list);
  if(t.requires.length){
    const prior=el("nav",{"aria-label":"Frühere Themen"},"Daran knüpfen wir an");
    for(const id of t.requires)prior.append(link(id+" · "+topics.find(q=>q.id===id).title,id));
    page.append(prior);
  }
  const change=el("nav",{class:"turn","aria-label":"Im Buch blättern"});
  if(index>0)change.append(link("← "+others[index-1].title,others[index-1].id));
  const next=others[index+1];
  change.append(next?link(next.id+" · "+next.title+" →",next.id,"go"):link("Zum Jahresbeweis →","beweis/6L","go"));
  page.append(change);
  place(root,page);
  const previous=t.works.find(w=>w.id===from);
  if(previous){
    const a=list.children[t.works.indexOf(previous)].querySelector("a");
    a.focus({preventScroll:true});
    a.scrollIntoView({block:"center"});
  }
}

export function ending(root,{topics}){
  const last=topics.find(t=>t.year?.end),e=last.year.end;
  const recaps=el("nav",{"aria-label":"Zur Erklärung"});
  for(const id of e.paths){
    const w=last.works.find(w=>w.id===id);
    recaps.append(link(w.title,"beweis/"+last.id+"/"+id));
  }
  const {canvas,draw}=thumbnail(last);
  const page=el("div",{class:"volume proof"},el("div",{},small("Klasse 6 · Zum Abschluss"),
    el("h1",{},"Dein Jahresbeweis"),el("p",{},e.proof),fold("Ein erster Gedanke",e.hint),
    fold("Den eigenen Beweis vergleichen",e.solution),fold("Was du jetzt von oben siehst",e.zoom),recaps,
    el("nav",{},link("Drei Ideen für eine neue Aufgabe →","ausblick/6","go"),link("Auf der Jahreskarte herauszoomen","tal/6"),link("Zurück zu 6L",last.id))),canvas);
  place(root,page);
  draw();
}

export function notebooks(root,{topics,editions}){
  const page=el("div",{class:"volume notebooks"},small("Klasse 6 · Auf Papier"),el("h1",{},"Zum Zeichnen, Falten und Messen"),
    el("p",{},"Wähle ein Heft oder nur die Seiten für heute. Sie öffnen sich in einem neuen Tab. Drucke in Originalgröße auf A4 und prüfe vor dem Messen die Kontrollstrecke."));
  const list=el("ul",{class:"editions"});
  for(const id of ["Erste-Runde","Werkheft-6","Karten-6","Feldheft-6","Faltbogen"]){
    const [,title,n]=editions.find(([key])=>id===key);
    list.append(el("li",{},print(title+" · "+n+(n===1?" Seite":" Seiten"),id)));
  }
  page.append(list,el("h2",{},"Einzelne Themen"));
  for(const t of topics.filter(t=>t.year))page.append(el("section",{},el("h3",{},t.id+" · "+t.title),
    el("nav",{},print("Zeichenblätter",t.id),...t.paper.fields.map(f=>print(f.label+" · Feldheft",f.edition)))));
  place(root,page);
}
