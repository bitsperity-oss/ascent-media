import { createFilm, clamp } from "../../shared/together/film.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { spoken, told } from "./words.js";
import { picture } from "./picture.js";
import { renderer } from "./stage.js";
import { hear } from "./score.js";
import { take } from "./timing.js";
import times from "./voice.json";

// One clock, including while the viewer reads the transcript or rotates the device.
const lens=await picture();
const state={key:"stars",since:Infinity,span:1,ready:false,over:false};
const film=createFilm({
  resize:lens.fit,
  draw(){
    if(film.isBlind || film.reading)return;
    const t=Math.max(0,film.time-state.since);
    state.view=lens.stage({...state,t,k:clamp(t/state.span),language:words.language},film);
  },
});
const words=createWords(film,sound,spoken);
const teller=createTeller(film,sound,words,times);
const width=()=>Math.min(film.W,film.H);

globalThis.film=Object.assign(film,{
  words, state,
  // Projections also used by the tour to verify that the two lights meet.
  cabLight:()=>lens.city.taxi(film.W,film.H),
  belt:()=>lens.city.sky.projection(film.W,film.H),
  async to(test,limit=260){
    film.isBlind=true;
    try {
      for(let elapsed=0;elapsed<limit;elapsed+=.05){
        if(test())return true;
        await film.run(.05,.05);
      }
      return Boolean(test());
    } finally {film.isBlind=false;}
  },
});
Object.defineProperties(film,{
  act:{get:()=>state.key},
  line:{get:()=>document.getElementById("together-line").dataset.key},
  isOver:{get:()=>state.over},
});
async function play(){
  await film.start(renderer);
  await opening(film,{hold:.49,seconds:1.58,bend:0,to:()=>({...film.cabLight(),size:width()*.032})});
  state.ready=true;
  for(const key of told){
    const wordsAt=words.of("cues")[key];
    const shot=take(key,times[words.language][key],which=>teller.at(key,wordsAt[which]));
    Object.assign(state,shot,{key,since:film.time});
    if(!film.seeking)hear(key,shot,shot.span);
    await teller.tell(key,{rest:shot.rest});
    if(key==="midnight")await film.until(()=>film.time-state.since>=shot.span);
  }
  await words.end({from:()=>({...film.belt()[0],size:width()*.026})});
  state.over=true;
}
await play();
