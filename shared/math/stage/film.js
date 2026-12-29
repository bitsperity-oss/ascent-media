import "./film.css";
import "./cinema.css";
import "./detail.css";
import "./formula-reader.css";
import { openDetail,pointInShot,detailButton } from "./detail.js";
import { el, button, icon } from "./dom.js";
import { mount } from "./mount.js";
import { clock } from "../core/time.js";
import { filmClip } from "../models/film-clip.js";
import { reel } from "../core/reel.js";
import { soundtrack } from "../audio/sync.js";
import { picture } from "../view/picture.js";

// Each cut has its own drawing, caption and optional chapter or symbolic line.
// A work is entirely intelligible silently. The transcript is available from the first frame.
export function film({cues,paint,paper="linen",lead,wide=false}) {
  const ui=mount({layout:"cinema"+(wide?" wide":""),lead,decoration:false});
  const {root,content,foot,host,calm}=ui;
  const duration=Number(root.dataset.seconds);
  const clip=filmClip({cues,paint,paper},duration);
  const player=reel(duration);
  const score=soundtrack(ui.sound,JSON.parse(root.dataset.effects??"[]"));
  // A single quiet frame gives the question time. Starting the film
  // is the deliberate gesture that unlocks sound in the Ascent window.
  let opening=true;
  root.dataset.opening="true";
  let chapter=-1, lastSecond=-1, wasPlaying=false, sent=false;
  const frame=el("canvas",{role:"img"});
  const formula=el("div",{class:"symbol"});
  const caption=el("p",{class:"caption"});
  const status=el("div",{class:"sr",role:"status"});
  const script=el("details",{class:"script"});
  const summary=el("summary",{},icon("book"),"Mitlesen");
  const parts=[];
  script.append(summary);
  const block=el("div",{class:"film-panel"},frame);
  const lower=el("div",{class:"film-copy"},ui.aim.intent,formula,caption);
  content.append(block,lower);
  const seek=el("input",{type:"range","aria-label":"Filmzeit",min:0,max:duration,step:0.1,value:0});
  const time=el("output",{class:"time","aria-live":"off"});
  const pause=button("Start",toggle,"play","primary round");
  const slower=el("select",{"aria-label":"Tempo"},
    ...[0.5,0.75,1,1.25,1.5,2].map(n=>el("option",{value:n},String(n).replace(".",",")+" ×")));
  slower.value="1";
  const nav=el("div",{class:"film-nav"},pause,seek,time,slower);
  let detail;
  function enlargeAt(event){
    if(detail?.open)return;
    if(player.playing)toggle();
    const still=pictureAt(opening?Number(root.dataset.still??0):player.read(performance.now()));
    const {cue}=still.model;
    const point=event&&pointInShot(frame,still,event);
    const modal=openDetail(still,{point,stamp:clock(still.t),caption:cue.say,math:cue.math,alt:cue.alt??cue.say});
    detail=modal;
    modal.addEventListener("close",()=>{if(detail===modal)detail=null;},{once:true});
  }
  const enlarge=detailButton(()=>enlargeAt(),"Bildlupe öffnen und Film anhalten");
  frame.addEventListener("click",event=>{
    if(opening)toggle();
    else if(!player.playing&&!dragging)enlargeAt(event);
  });
  const theatre=button("Kinomodus",()=>{
    const active=root.classList.toggle("theatre");
    theatre.setAttribute("aria-pressed",String(active));
    theatre.title=active?"Zum hellen Bild zurück":"Kinomodus";
    root.scrollIntoView({block:"start"});
  },"theatre","cinema-mode round");
  theatre.setAttribute("aria-pressed","false");
  foot.replaceChildren(nav,el("div",{class:"film-options"},ui.ear,theatre,enlarge,script),status);
  if(import.meta.six)ui.voice=ui.sound.attach(root,ui.ear,true);
  ui.aim.recall.addEventListener("click",()=>{
    if(!ui.aim.intent.hidden&&player.playing)toggle();
  });
  function start(){
    if(!opening)return;
    opening=false;
    if(parts[chapter])parts[chapter].removeAttribute("aria-current");
    chapter=-1;
    delete root.dataset.opening;
    ui.aim.open(false);
  }
  const end=button("Weiter",()=>finish(), "next","primary continue");
  function mark() {
    const label=opening?"Film starten":player.playing?"Pause":sent?"Wiederholen":"Start";
    pause.setAttribute("aria-label",label);
    pause.title=label;
    pause.replaceChildren(icon(player.playing?"pause":sent?"reset":"play"));
    if(opening)pause.append("Film starten");
    root.dataset.playing=String(player.playing);
    if(!player.playing)score.reset();
    if(import.meta.six)ui.voice.follow(player.read(performance.now()),player.playing,player.rate);
  }
  function finish() {
    if(sent) return;
    score.reset();
    sent=true;
    mark();
    status.textContent="Filmende";
    // A standalone Ascent window may have no next title. Replay remains possible.
    host.finish().then(ok=>{
      if(!ok){ sent=false; end.hidden=false; }
      else end.hidden=true;
    });
  }
  function jump(t,play=player.playing) {
    start();
    score.reset();
    ui.aim.open(false);
    const now=performance.now();
    if(sent && t<duration) {host.restart();sent=false;status.textContent="";}
    player.seek(t,now);
    if(play && t<duration) player.play(now);
    else player.pause(now);
    mark(); screen.request();
  }
  function toggle() {
    const now=performance.now();
    if(player.playing) player.pause(now);
    else {
      start();
      ui.aim.open(false);
      ui.sound.enable();
      if(sent) {host.restart(); sent=false;status.textContent="";}
      player.play(now);
      score.update(player.read(now),true,player.rate);
    }
    mark();screen.request();
  }
  function pictureAt(t){
    return clip.frame(t,calm.matches,player.playing);
  }
  const screen=picture(frame,now=>{
    const t=player.read(now);
    score.update(t,player.playing,player.rate);
    if(import.meta.six)ui.voice.follow(t,player.playing,player.rate);
    const shot=pictureAt(opening?Number(root.dataset.still??0):t);
    const {index,cue}=shot.model;
    if(index!==chapter){
      if(parts[chapter]) parts[chapter].removeAttribute("aria-current");
      parts[index]?.setAttribute("aria-current","true");
      chapter=index;
      caption.textContent=cue.say;
      formula.textContent=cue.math??"";
      frame.setAttribute("aria-label",cue.alt??cue.say);
      root.dataset.cue=index;
      root.dataset.scene=shot.paper;
      if(!opening)host.mark(index);
    }
    if(!dragging) seek.value=String(t);
    if(lastSecond!==Math.floor(t)){
      lastSecond=Math.floor(t);
      time.textContent=clock(t)+" / "+clock(duration);
      seek.setAttribute("aria-valuetext",time.textContent);
    }
    if(t>=duration && !dragging) finish();
    return shot;
  });
  let dragging=false;
  seek.addEventListener("pointerdown",()=>{
    dragging=true;
    wasPlaying=player.playing;
    player.pause(performance.now());
    mark();
  });
  function release(){
    if(!dragging) return;
    dragging=false;
    jump(Number(seek.value),wasPlaying);
  }
  seek.addEventListener("input",()=>jump(Number(seek.value)));
  seek.addEventListener("change",release);
  seek.addEventListener("pointercancel",release);
  window.addEventListener("pointerup",release);
  slower.addEventListener("change",()=>{player.speed(Number(slower.value),performance.now());screen.request();});
  for (const c of cues){
    const part=el("button",{type:"button",onclick:()=>{
      jump(c.at,false);
      block.scrollIntoView({block:"nearest"});
    }},el("time",{},clock(c.at)),el("span",{},c.say,c.math?el("strong",{},c.spoken??c.math):""));
    if(import.meta.six)ui.voice.quote(c,part);
    script.append(part);
    parts.push(part);
  }
  script.addEventListener("toggle",()=>{
    if(script.open && player.playing) toggle();
  });
  document.addEventListener("keydown",event=>{
    if(detail?.open||event.altKey||event.metaKey||event.ctrlKey||event.target.closest("input,button,select,summary")) return;
    if(event.code==="Space"){event.preventDefault();toggle();}
    if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
      event.preventDefault();
      jump(player.read(performance.now())+(event.key==="ArrowLeft"?-5:5));
    }
  });
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden&&player.playing) toggle();
  });
  end.hidden=true;
  nav.append(end);
  host.listen(i=>{
    if(!cues[i])return;
    if(detail?.open)detail.close();
    jump(cues[i].at);
  });
  mark();
  return {player,jump};
}
