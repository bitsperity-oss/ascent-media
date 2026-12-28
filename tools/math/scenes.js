import { el,button,icon,announce } from "../../shared/math/stage/dom.js";
import { detailButton,pointInShot } from "../../shared/math/stage/detail.js";
import { clock } from "../../shared/math/core/time.js";
import { reel } from "../../shared/math/core/reel.js";
import { paper } from "../../shared/math/material/fibre.js";
import { picture } from "../../shared/math/view/picture.js";
import { year,phases,swatches,sceneIndex,readStamp } from "./scene-index.js";

const get=id=>document.getElementById(id);
const items=JSON.parse(get("data").textContent);
const {byId,search,parse,address,select}=sceneIndex(items);
const library=get("library"),stage=get("stage"),list=get("results"),board=document.querySelector(".board");
const canvas=get("canvas"),cuts=get("cuts"),clockBar=get("clock"),seek=get("seek"),play=get("play"),calm=get("calm");
const narrow=matchMedia("(max-width:820px)"),quiet=matchMedia("(prefers-reduced-motion: reduce)");
const option=(value,title)=>el("option",{value},title);
const link=(text,href)=>el("a",{href,target:"_blank",rel:"noopener"},text);
const local=path=>"../../"+path;
const plural=(n,a,b)=>n.toLocaleString("de-DE")+" "+(n===1?a:b);
const seconds=t=>Number(t.toFixed(2)).toLocaleString("de-DE",{maximumFractionDigits:2})+" s";
function stamp(t){
  const n=Math.round(100*t);
  return n>=6000?clock(n/100)+(n%100?","+String(n%100).padStart(2,"0"):""):seconds(t);
}
const materials=w=>w.primer?w.format+" · "+w.primer.from+" → "+w.topic:[w.topic,w.format].join(" · ");
const sceneOf=w=>w.primer?globalThis.ascentPrimer(w.id):globalThis.ascentScenes(w.id,w.seconds);
const display=(work,entry)=>[materials(work),swatches[entry.paper]].join(" · ");
const message=text=>announce(get("live"),text);
const blank=()=>{for(const id of ["find","grade","format","color"])get(id).value="";};
const filters=()=>({query:get("find").value,grade:get("grade").value,kind:get("format").value,paper:get("color").value});
const area=items.reduce((s,w)=>s+w.entries.length,0);
function inventory(total,n,count){
  return [total>n||!n?plural(total-n,"Werk","Werke"):"",n?plural(n,"Einstieg","Einstiege"):"",
    plural(count,"Stelle","Stellen")].filter(Boolean).join(" · ");
}
const info=inventory(items.length,items.filter(w=>w.primer).length,area);
paper();
get("inventory").textContent=info;
for(const grade of new Set(items.map(year)))get("grade").append(option(grade,grade==="V"?"Brücken":"Klasse "+grade));
for(const [value,name] of Object.entries(swatches))get("color").append(option(value,name));
library.open=!narrow.matches;
narrow.addEventListener("change",()=>{library.open=!narrow.matches;});
calm.checked=quiet.matches;

let current,work,definition,player,frame,selected,pin,pinned,elapsed,shown;
const drawing=()=>work.kind==="drawing";
const controls=new Map(),navigation=new Map(),matches=new Map();
const state=()=>({...current,calm:calm.checked});
const view=picture(canvas,now=>{
  if(player?.playing){
    const t=player.read(now);
    current=select(work,{...current,t});
    update();
    if(!player.playing)save();
  }
  return {...frame.shot,playing:player?.playing};
});
function save(){
  const fragment=address(state())+(pin?"~"+address(pin):"");
  history.replaceState(null,"","#"+fragment);
  if(!get("url").hidden)get("url").value=location.href;
}
function stop(){
  if(!player?.playing)return;
  const now=performance.now();
  player.pause(now);
  player.seek(current.t,now);
  update();save();view.request();
}
function move(t){
  stop();
  current=select(work,{...current,t});
  player?.seek(current.t,performance.now());
  update();save();view.request();
}
function toggle(){
  if(!player)return;
  hideJump();
  if(player.playing)return stop();
  const now=performance.now();
  player.play(now);
  current=select(work,{...current,t:player.read(now)});
  update();view.request();
}
function currentTime(){
  const text=stamp(current.t);
  if(indicator.textContent!==text){
    indicator.textContent=text;
    indicator.setAttribute("aria-label",text+" · Zeit genau einstellen");
  }
  seek.setAttribute("aria-valuetext",text+" von "+stamp(elapsed));
  seek.value=String(current.t);
}
function showCut(button){
  if(selected===button)return;
  selected?.removeAttribute("aria-current");
  selected=button;
  selected.setAttribute("aria-current","true");
  const rect=selected.getBoundingClientRect(),holder=cuts.getBoundingClientRect();
  if(rect.top<holder.top||rect.bottom>holder.bottom)cuts.scrollTop+=rect.top-holder.top-3;
}
function update(){
  frame=definition.view({...current,calm:calm.checked});
  const {shot,entry,alt,math,caption}=frame;
  const label=player?.playing?"Anhalten":current.t>=elapsed?"Von vorn":"Abspielen";
  if(play.title!==label){
    play.title=label;play.setAttribute("aria-label",label);
    play.replaceChildren(icon(player?.playing?"pause":"play"));
  }
  if(player)currentTime();
  canvas.dataset.time=String(shot.t);
  if(shown===entry.step)return;
  get("which").textContent=display(work,entry);
  get("subtitle").textContent=work.primer?work.subject:drawing()?entry.title:"";
  get("math").textContent=math??"";
  get("caption").textContent=caption;
  get("count").textContent=(drawing()?"Schritt ":"Abschnitt ")+entry.step;
  canvas.setAttribute("aria-label",alt);
  showCut(controls.get(entry.step));
  shown=entry.step;
  const enabled=entry.duration>0&&(current.phase==="erfolg"||current.phase==="hilfe"&&entry.hintOpens);
  if(drawing())clockBar.hidden=!enabled;
  if(drawing()){
    for(const node of get("phase").children)node.setAttribute("aria-pressed",String(node.dataset.phase===current.phase));
    const q=work.primer;
    get("note").textContent=q?[entry.question,
      current.phase==="hilfe"?q.hint:current.phase==="erfolg"?q.solution+" "+q.transfer:""].join(" ").trim():[entry.question,
      current.phase==="hilfe"&&entry.duration&&!enabled?"Die Bewegung beginnt erst nach einer gelösten Aufgabe.":"",
      "Die drei Ansichten verwenden Musterwerte. Eigene Eingaben und die Bewertung im Werk prüfen."].filter(Boolean).join(" ");
  }

}
function playState(){
  hideJump();
  const entry=work.entries.find(e=>e.step===current.step);
  elapsed=drawing()?entry.duration:work.seconds;
  const fixed=drawing()&&calm.checked;
  if(fixed)current=select(work,{...current,t:elapsed});
  const hidden=!elapsed||fixed;
  player=hidden?null:reel(elapsed);
  if(player){
    const now=performance.now();
    player.seek(current.t,now);
    player.speed(Number(get("rate").value),now);
    seek.max=String(elapsed);
  }
  document.querySelector(".travel").hidden=get("speed").hidden=hidden;
  clockBar.hidden=!elapsed;
  const {width=760,height=400}=drawing()?definition.view(current).shot:{};
  canvas.style.aspectRatio=width+"/"+height;
  shown=undefined;
  update();
}
function sources(){
  get("subject").textContent="Science → Mathematics → "+work.field.path.join(" → ")+" · MSC "+work.field.msc;
  const q=work.primer;
  const refs=q?[link("Einstieg "+q.key+" · Zeile "+q.line+" ↗",local(q.file)),
    link("Ausgangswerk "+q.source+" ↗",local("src/"+q.source+"/main.js"))]:
    [link("Werk "+work.id+" ↗",local("src/"+work.id+"/main.js"))];
  if(q&&byId.has(q.source))refs.push(link("Zum Ausgangswerk im Szenenbuch ↗","scenes.html#"+q.source));
  get("direct").replaceChildren(...refs,
    ...work.modules.map(path=>link(path,"components.html#"+path)));
}
function cutList(){
  controls.clear();
  get("cutHeading").textContent=work.primer?"Voraussetzung":drawing()?"Zeichnungen im Werk":"Alle Filmabschnitte";
  for(const entry of work.entries){
    const step=entry.step;
    const b=button("",()=>{
      if(drawing())open(select(work,{step,phase:current.phase}));
      else move(entry.at);
    });
    b.dataset.step=step;
    const copy=el("span",{},entry.title);
    if(entry.math)copy.append(el("strong",{},entry.math));
    if(drawing()&&entry.duration)copy.append(el("strong",{},"Lösungsweg · "+seconds(entry.duration)));
    b.append(el("time",{},drawing()?"Nr. "+step:clock(entry.at)),copy);
    controls.set(step,b);
  }
  selected=undefined;
  cuts.replaceChildren(...controls.values());
  get("phase").hidden=!drawing();
  get("note").textContent="Die Filmzeit gilt ab dem Beginn des Werks. Lupe oder Vergleich halten das aktuelle Bild an.";
}
function open(next){
  stop();
  const changed=work?.id!==next.id;
  if(next.calm!==undefined)calm.checked=next.calm;
  current=next;
  if(changed){
    work=byId.get(next.id);
    definition=pin?.id===work.id?pinned.source:sceneOf(work);
    get("title").textContent=work.title;
    cutList();sources();showMatches();
    for(const [id,b] of navigation)if(id===work.id)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current");
  }
  playState();save();view.request();
}
function inspect(event){
  stop();
  const {shot,caption,math,alt}=frame;
  const point=event&&pointInShot(canvas,shot,event);
  definition.openDetail(shot,{stamp:stamp(shot.t),caption,math,alt,point});
}

// Freeze by retaining a pure sampled state, never by stretching a bitmap.
function compare(state){
  pinned?.view.destroy();
  get("pinned")?.remove();
  pin=state;pinned=undefined;
  get("compare").textContent=state?"Vergleich ersetzen":"Bild festhalten";
  if(!state)return;
  const item=byId.get(state.id);
  const source=item.id===work?.id?definition:sceneOf(item);
  pin={...state,calm:state.calm??calm.checked};
  const still=source.view(pin);
  const {shot,caption,math,alt}=still;
  const frozen=el("canvas",{role:"img","aria-label":alt});
  frozen.style.aspectRatio=(shot.width??760)+"/"+(shot.height??400);
  const detail=event=>source.openDetail(shot,{caption,math,alt,stamp:stamp(shot.t),
    point:event&&pointInShot(frozen,shot,event)});
  frozen.onclick=detail;
  const clear=button("Lösen",()=>{
    compare(null);save();get("compare").focus();message("Vergleich beendet");
  });
  const swap=button("Tauschen",()=>{
    stop();
    const previous={...current,calm:calm.checked},other=pin;
    open(other);compare(previous);save();get("title").focus();
  });
  const card=el("article",{id:"pinned"},
    el("div",{class:"head"},
      el("div",{class:"small"},"Festgehalten · "+item.topic+" · "+
        (item.kind==="drawing"?phases[state.phase]+" · ":"")+stamp(shot.t)),
      el("h2",{},item.title),item.kind==="drawing"&&!item.primer?el("p",{},still.entry.title):""),
    el("div",{class:"art"},frozen),
    el("div",{class:"copy"},el("strong",{},math??""),el("p",{},caption)),
    el("div",{class:"bar"},detailButton(()=>detail(),"Vergleich vergrößern"),swap,clear));
  board.append(card);
  pinned={view:picture(frozen,()=>({...shot,playing:false})),source};
}

const keep=button("Bild festhalten",()=>{
  stop();compare(state());save();
  message("Festgehalten · "+work.title+" · "+stamp(current.t));
});
keep.id="compare";
const permalink=button("Adresse zeigen",()=>{
  stop();save();
  const field=get("url");
  field.hidden=!field.hidden;
  permalink.textContent=field.hidden?"Adresse zeigen":"Adresse schließen";
  permalink.setAttribute("aria-expanded",String(!field.hidden));
  if(!field.hidden){
    field.value=location.href;
    field.focus();field.select();
  }
});
permalink.id="permalink";
permalink.setAttribute("aria-controls","url");
permalink.setAttribute("aria-expanded","false");
const loupe=detailButton(()=>inspect());
get("actions").append(loupe,keep,permalink);
canvas.onclick=inspect;
play.onclick=toggle;
seek.oninput=()=>move(seek.valueAsNumber);
seek.onpointerdown=stop;
get("rate").onchange=event=>{
  if(!player)return;
  const now=performance.now(),running=player.playing;
  player.speed(Number(event.target.value),now);
  if(running&&!player.playing)move(player.read(now));
};
const jump=get("jump"),field=get("time"),indicator=get("stamp");
function hideJump(){
  jump.hidden=true;indicator.setAttribute("aria-expanded","false");
  get("warning").textContent="";
}
function enterTime(){
  field.value=String(current.t).replace(".",",");
  get("interval").textContent="Von 0 bis "+seconds(elapsed)+" · Esc schließt die Eingabe.";
  get("warning").textContent="";
}
indicator.onclick=()=>{
  if(!jump.hidden)return hideJump();
  stop();enterTime();
  indicator.setAttribute("aria-expanded","true");
  jump.hidden=false;field.focus();field.select();
};
jump.onkeydown=e=>{
  if(e.key==="Escape"){e.preventDefault();hideJump();indicator.focus();}
};
jump.onsubmit=e=>{
  e.preventDefault();
  let t;
  try{t=readStamp(field.value,elapsed);}
  catch(error){get("warning").textContent=error.message;field.focus();return;}
  move(t);hideJump();indicator.focus();
};
for(const [id,d] of [["earlier",-1],["later",1]]){
  get(id).onclick=()=>{move(Number((current.t+d/10).toFixed(12)));enterTime();};
}
seek.addEventListener("input",hideJump);
calm.onchange=()=>{stop();playState();save();view.request();};
quiet.addEventListener("change",()=>{calm.checked=quiet.matches;calm.onchange();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
for(const [phase,name] of Object.entries(phases)){
  const b=button(name,()=>open(select(work,{step:current.step,phase})));
  b.dataset.phase=phase;
  get("phase").append(b);
}
function goTo(item,chosen){
  const show=get("format").value==="clip";
  open(select(item,{step:chosen.step,t:show?undefined:chosen.at,phase:show?"erfolg":"start"}));
}
function showMatches(){
  const hits=matches.get(work.id)??[];
  const row=get("matches");
  row.hidden=!hits.length||hits.length===work.entries.length;
  for(const [step,b] of controls)b.toggleAttribute("data-hit",!row.hidden&&hits.some(e=>e.step===step));
  if(!row.hidden){
    const another=button("Nächster Treffer",()=>{
      const next=hits.find(e=>e.step>current.step)??hits[0];
      goTo(work,next);
    });
    row.replaceChildren(el("span",{},plural(hits.length,"Treffer","Treffer")+" im Werk"),another);
  }
}
function searchFor(){
  const found=search(filters()),count=found.reduce((s,q)=>s+q.entries.length,0);
  get("amount").textContent=inventory(found.length,found.filter(r=>r.work.primer).length,count);
  navigation.clear();matches.clear();
  for(const {work:item,entries} of found){
    const chosen=entries[0],id=item.id;
    matches.set(id,entries);
    const b=button("",()=>{
      goTo(item,chosen);
      if(narrow.matches){
        library.open=false;
        get("title").focus({preventScroll:true});
        stage.scrollIntoView({block:"start"});
      }
    });
    b.dataset.id=id;
    const image=item.primer?el("span",{class:"pair","aria-hidden":"true"},
      item.primer.from,el("b",{},"→ "+item.topic)):
      el("img",{loading:"lazy",width:59,height:53,src:local("works/"+id+"/preview.jpg"),alt:""});
    b.append(image,
      el("span",{},el("small",{},materials(item)),item.title));
    if(item.id===current.id)b.setAttribute("aria-current","true");
    navigation.set(id,b);
  }
  list.replaceChildren(...navigation.values());
  if(!found.length)list.append(el("p",{class:"instruction"},"Kein Treffer. Probiere einen anderen Begriff oder leere die Filter."));
  list.scrollTop=0;
  showMatches();
}
function visit(){
  const [now,other]=parse(location.hash);
  compare(null);open(now);
  if(other){compare(other);save();}
  blank();searchFor();
  const chosen=navigation.get(now.id);
  if(chosen)list.scrollTop=chosen.offsetTop-list.firstChild.offsetTop;
}
for(const id of ["find","format","grade","color"])get(id).oninput=searchFor;
get("clear").onclick=()=>{blank();searchFor();get("find").focus();};
window.addEventListener("hashchange",visit);
visit();
