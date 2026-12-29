// Sound for the sixth-grade cards and exercises OUTSIDE the work frame.
// Each portable edition carries a single recording. The local player
// serves exactly the same bytes from its own origin, on demand.
import {button,icon} from "../../shared/math/stage/dom.js";
import {contacts} from "../../shared/math/audio/six/desk.js";
import {decode} from "./jahr/open.js";
import {recordings} from "../../shared/math/audio/six/mix.js";

// Only the few responses the student actually uses live in this cache.
const bank=recordings(async()=>{
  const inline=document.getElementById("audio-tal");
  if(inline)return decode(inline.textContent).buffer;
  const r=await fetch("/klasse-6/tal.ogg");
  if(!r.ok)throw Error("Geräusche fehlen.");
  return r.arrayBuffer();
});

export function listenToSix(preference){
  const sound=contacts({enabled:preference.get(),bank});
  const ear=button("Geräusche",()=>{
    sound.toggle();
    preference.set(sound.enabled);
    mark();
    if(sound.enabled)sound.act("tap",{level:.65});
  },null,"round ear");
  function mark(){
    ear.setAttribute("aria-pressed",String(sound.enabled));
    ear.title=sound.enabled?"Ton ausschalten":"Ton einschalten";
    ear.replaceChildren(icon(sound.enabled?"sound":"mute"));
    ear.hidden=!globalThis.AudioContext;
  }
  mark();
  function hide(){if(document.hidden)sound.stop();}
  document.addEventListener("visibilitychange",hide);
  return {sound,ear,retry(){sound.act("again");},close(){
    document.removeEventListener("visibilitychange",hide);
    sound.destroy();
  }};
}
