// Sound for the sixth-grade cards and exercises OUTSIDE the work frame.
// Each portable edition carries a single recording. The local player
// serves exactly the same bytes from its own origin, on demand.
import {button,icon} from "../../shared/math/stage/dom.js";
import {contacts} from "../../shared/math/audio/six/desk.js";
import {decode} from "./jahr/open.js";

let bank,reading;
async function recording(){
  const inline=document.getElementById("audio-tal");
  if(inline)return decode(inline.textContent);
  const r=await fetch("/klasse-6/tal.ogg");
  if(!r.ok)throw Error("Geräusche fehlen.");
  return new Uint8Array(await r.arrayBuffer());
}
// AudioBuffers can cross contexts. Avoid decoding the whole bank for each
// new question, without keeping 20 MiB alive when the student leaves.
async function load(decoder){
  const cached=bank?.deref();
  if(cached)return cached;
  if(!reading)reading=recording().then(bytes=>decoder.decodeAudioData(bytes.buffer)).then(decoded=>{
    if(globalThis.WeakRef)bank=new WeakRef(decoded);
    return decoded;
  }).finally(()=>{reading=undefined;});
  return reading;
}

export function listenToSix(preference){
  const sound=contacts({enabled:preference.get(),load});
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
