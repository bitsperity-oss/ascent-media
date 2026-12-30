import {decode,unzip} from "./open.js";
import {decodeParcel,openWork,SHELL} from "@bitsperity/ascent-engine/window";
import {showValley,finderFor} from "../guide.js";
import {showWalk,showVisits,thumbnail} from "../lernprobe/show.js";
import {showWeeks} from "../wochen/show.js";
import {createPrimer} from "../primer.js";
import {six} from "../primer/06.js";
import {seven} from "../primer/07.js";
import {workbookSession} from "../uebungen/show.js";
import {workCode} from "../work-code.js";
import {localPrint} from "./print.js";
import {home,ending,notebooks,topicView} from "./library.js";
import {routes} from "./route.js";

const get=id=>document.getElementById(id);
const blob=(data,type)=>URL.createObjectURL(new Blob([data],{type}));
const fail=error=>{
  get("wait")?.remove();
  get("error").textContent=error.message??String(error);
};
async function begin(store){
  const course=store.json("course");
  const {topics,weeks,descriptions,titles}=course;
  const print=localPrint(store,course,decodeParcel(store.bytes(topics[0].works[0].id)));
  const shell=blob(SHELL,"text/html;charset=utf-8");
  const map=blob(store.bytes("map"),"text/javascript;charset=utf-8");
  const picture=key=>blob(store.bytes(key),"image/webp");
  for(const t of topics){
    for(const w of t.works)w.cover=picture("cover/"+w.id);
    if(t.year){
      t.topicImage=picture("topic/"+t.id);
      t.cardImage=picture("card/"+t.id);
    }
  }
  await print.ready;
  const root=get("guide");
  let sound=true,voice=true,active,recent,handle,view,closing;
  const preference={get:()=>sound,set:value=>{sound=value;}};
  let lab,find;
  const book={open(raw){
    if(!/^(?:werkstatt$|(?:ende\/)?(?:6[A-L]\d\d|R\d)\/)/.test(raw))return;
    lab??=workbookSession(titles,preference,{linked:true});
    return lab.open(raw);
  }};
  const primer=createPrimer({...six,...seven});
  const resolve=routes(course,book);
  function close(){
    active=undefined;
    handle?.close();handle=undefined;
    view?.destroy();view=undefined;
    root.replaceChildren();
    get("error").textContent="";
  }
  async function play(route,hash){
    const {topic,work,gate}=route;
    recent={title:(workCode(work.id)??topic.id)+" · "+work.title,hash};
    get("current").textContent=recent.title+(route.position?" · "+route.position:"");
    get("leave").textContent="← "+route.label;
    get("skip").textContent=route.action;
    function go(to){
      if(route!==active)return;
      if(route.final&&to===route.next)closing=to;
      location.hash=to;
    }
    get("leave").onclick=()=>go(route.back);
    get("skip").onclick=()=>go(route.skip);
    window.scrollTo(0,0);
    const parcel=decodeParcel(store.bytes(work.id));
    const speech=get("audio-"+work.id);
    if(work.id.startsWith("m06")){
      parcel.files.set("tal.ogg",{type:"audio/ogg",bytes:decode(get("audio-tal").textContent)});
      if(speech){
        const bytes=speech.hasAttribute("data-gzip")?await unzip(speech.textContent):decode(speech.textContent);
        // Rapid changes of title or leaving the reader must win the race.
        if(route!==active)return;
        parcel.files.set("stimme.ogg",{type:"audio/ogg",bytes});
      }
    }
    handle=openWork(get("mount"),parcel,{
      shell,title:work.title,languages:["de"],stored:{"math-sound":sound?"on":"off",...(speech?{"math-voice6":voice?"on":"off"}:{})},
      onStore(data){
        const value=data["math-sound"];
        if(value==="off"||value==="on")sound=value==="on";
        const narration=data["math-voice6"];
        if(speech&&(narration==="off"||narration==="on"))voice=narration==="on";
      },
      onfinished:()=>go(route.next),onclose:()=>go(route.back),
      onerror(message){if(route===active)fail(message);}
    });
    if(gate)primer.consult(gate);
  }
  function render(){
    const hash=location.hash.slice(1);
    const route=resolve(hash);
    const {screen,tab,visit,gate}=route;
    if(screen==="map"&&active?.screen==="map"){
      view.display(route.grade);
      active=route;
      return;
    }
    const before=active,returning=closing===hash;
    closing=undefined;
    close();
    active=route;
    get("library").hidden=screen==="player";
    get("show").hidden=screen!=="player";
    if(screen==="player")return play(route,hash).catch(e=>{if(active===route)fail(e);});
    for(const a of get("overview").querySelectorAll("a")){
      if(a.hash==="#"+tab)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    }
    window.scrollTo(0,0);
    switch(screen){
      case "weeks":showWeeks(root,{...visit,weeks},topics,returning,thumbnail);break;
      case "walk":view=visit.directory?showVisits(root,topics,visit):showWalk(root,visit,preference);break;
      case "prior":view=primer.showPrimer(root,topics,gate,before?.gate?.home===gate.home,preference);break;
      case "map":view=showValley(root,topics,route.grade,map);break;
      case "suche":find??=finderFor(topics,descriptions);find(root);break;
      case "lab":view=route.sheet.show(root);break;
      case "heft":notebooks(root,course);break;
      case "chapter":topicView(root,route.topic,course,before?.work?.id);break;
      case "end":ending(root,course);break;
      default:view=home(root,course,recent);
    }
    print.adapt(root);
  }
  function show(){
    try{render();}catch(e){fail(e);}
  }
  window.addEventListener("hashchange",show);
  window.addEventListener("pagehide",()=>{
    close();
    lab?.destroy();
  });
  window.addEventListener("pageshow",event=>{if(event.persisted)show();});
  show();
}
document.currentScript.readYear=begin;
