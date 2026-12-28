import { button,el,icon } from "./dom.js";
import { contacts } from "./sound.js";

// Optional host setting, isolated from the work's mathematics. The local
// playlist carries this one switch in memory. An unauthorised storage
// access or an absent Web Audio implementation must never block a task.
const key="math-sound";
export function listening({get=()=>localStorage.getItem(key)!=="off",
  set=value=>localStorage.setItem(key,value?"on":"off")}={}){
  let enabled=true;
  try{enabled=get();}catch{}
  const sound=contacts({enabled});
  const ear=button("Geräusche",()=>{
    sound.toggle();
    try{set(sound.enabled);}catch{}
    show();
    if(sound.enabled)sound.act("tap",{level:.6});
  },"sound","round ear");
  function show(){
    ear.setAttribute("aria-pressed",String(sound.enabled));
    ear.title=sound.enabled?"Ton ausschalten":"Ton einschalten";
    ear.replaceChildren(icon(sound.enabled?"sound":"mute"));
    ear.hidden=!globalThis.AudioContext;
  }
  show();
  function hide(){if(document.hidden)sound.stop();}
  function close(){sound.destroy();}
  document.addEventListener("visibilitychange",hide);
  window.addEventListener("pagehide",close);
  return {sound,ear,close(){
    document.removeEventListener("visibilitychange",hide);
    window.removeEventListener("pagehide",close);
    close();
  }};
}

// The first question lives next to the object. Later it can be recalled
// without restarting, losing the student’s draft or revealing a solution.
export function orientation(text){
  const intent=el("p",{class:"intent",id:"leitfrage"},text??"");
  const recall=button("Worum geht’s?",()=>{
    intent.hidden=!intent.hidden;
    recall.setAttribute("aria-expanded",String(!intent.hidden));
  },null,"recall-intent");
  recall.setAttribute("aria-controls",intent.id);
  function open(first=true){
    recall.hidden=first||!text;
    intent.hidden=!first||!text;
    recall.setAttribute("aria-expanded",String(!intent.hidden));
  }
  open();
  return {recall,intent,open};
}
