import "./film.css";
import { el, button, icon } from "./dom.js";
import { mount } from "./mount.js";
import { clock, timeline } from "../core/time.js";
import { reel } from "../core/reel.js";
import { picture } from "../view/picture.js";

// Each cut has its own drawing, caption and optional chapter or symbolic line.
// A work is entirely intelligible silently. The transcript is available from the first frame.
export function film({cues,paint,paper="linen",lead,wide=false}) {
  const ui=mount({layout:"cinema"+(wide?" wide":""),lead,decoration:false});
  const {root,content,foot,host,calm}=ui;
  const duration=Number(root.dataset.seconds);
  const at=timeline(cues,duration);
  const player=reel(duration);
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
  const lower=el("div",{class:"film-copy"},formula,caption);
  content.append(block,lower);
  const seek=el("input",{type:"range","aria-label":"Filmzeit",min:0,max:duration,step:0.1,value:0});
  const time=el("output",{class:"time","aria-live":"off"});
  const pause=button("Start",toggle,"play","primary round");
  const slower=el("select",{"aria-label":"Tempo"},
    ...[0.5,0.75,1,1.25,1.5,2].map(n=>el("option",{value:n},String(n).replace(".",",")+" ×")));
  slower.value="1";
  const nav=el("div",{class:"film-nav"},pause,seek,time,slower);
  foot.replaceChildren(nav,script,status);
  const end=button("Weiter",()=>finish(), "next","primary continue");
  function mark() {
    const label=player.playing ? "Pause" : sent ? "Wiederholen":"Start";
    pause.setAttribute("aria-label",label);
    pause.title=label;
    pause.replaceChildren(icon(player.playing?"pause":sent?"reset":"play"));
    root.dataset.playing=String(player.playing);
  }
  function finish() {
    if(sent) return;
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
      if(sent) {host.restart(); sent=false;status.textContent="";}
      player.play(now);
    }
    mark();screen.request();
  }
  const screen=picture(frame,now=>{
    const t=player.read(now);
    const shot=at(t,calm.matches);
    const {index,cue}=shot;
    if(index!==chapter){
      if(parts[chapter]) parts[chapter].removeAttribute("aria-current");
      parts[index]?.setAttribute("aria-current","true");
      chapter=index;
      caption.textContent=cue.say;
      formula.textContent=cue.math??"";
      frame.setAttribute("aria-label",cue.alt??cue.say);
      root.dataset.cue=index;
      host.mark(index);
    }
    if(!dragging) seek.value=String(t);
    if(lastSecond!==Math.floor(t)){
      lastSecond=Math.floor(t);
      time.textContent=clock(t)+" / "+clock(duration);
      seek.setAttribute("aria-valuetext",time.textContent);
    }
    if(t>=duration && !dragging) finish();
    return {t,model:shot,paint:cue.paint??paint,paper:cue.paper??paper,playing:player.playing,
      reduced:calm.matches,width:cue.width,height:cue.height};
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
  for (const [i,c] of cues.entries()){
    if(!c.say?.trim() || !(c.paint??paint)) throw new Error("Unvollständige Einstellung "+i);
    const part=el("button",{type:"button",onclick:()=>{
      jump(c.at,false);
      block.scrollIntoView({block:"nearest"});
    }},el("time",{},clock(c.at)),el("span",{},c.say,c.math?el("strong",{},c.spoken??c.math):""));
    script.append(part);
    parts.push(part);
  }
  script.addEventListener("toggle",()=>{
    if(script.open && player.playing) toggle();
  });
  document.addEventListener("keydown",event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.target.closest("input,button,select,summary")) return;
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
  host.listen(i=>{ if(cues[i]) jump(cues[i].at); });
  player.play(performance.now());
  mark();
  return {player,jump};
}
