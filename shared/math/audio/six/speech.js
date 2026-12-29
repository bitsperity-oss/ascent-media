import {button,el,icon} from "../../stage/dom.js";
import {clock as stamp} from "../../core/time.js";

// Short breaks are for looking or working something out. A long stretch
// of pictures on its own deserves a cue on the opening frame.
export function voiceTimes(lines,duration){
  const first=lines[0][0],last=Math.round(lines.at(-1)[2]);
  const start=first>=14,end=duration-last>=14;
  const gap=lines.findIndex((line,i)=>i>0&&line[0]-lines[i-1][2]>=14);
  if(gap>0)return "Erzählung bis "+stamp(Math.round(lines[gap-1][2]))+" und ab "+stamp(lines[gap][0]);
  if(start&&end)return "Erzählung von "+stamp(first)+" bis "+stamp(last);
  if(start)return "Erzählung ab "+stamp(first);
  if(end)return "Erzählung bis "+stamp(last);
  return "";
}

// The picture clock owns time. A media element keeps the pitch of the
// German voice when the student slows the film down. No synthesis, network
// service, answer text or device voice is needed during playback.
const key="math-voice6";
export function narrator({root,ear,film,duck,hidden,on}){
  const lines=JSON.parse(root.dataset.voice);
  const control=button(film?"Erzählstimme":"Einstieg anhören",choose,null,"voice");
  const wave=icon("sound");
  wave.firstChild.setAttribute("d","M3 11v2 M7.5 7v10 M12 3v18 M16.5 8v8 M21 10v4");
  const timing=film?voiceTimes(lines,Number(root.dataset.seconds)):"";
  let note,track,failed=false,chosen=true,playing=false,closed=false,attempt=0;
  let clock=0,running=false,rate=1;
  if(film){
    try{chosen=localStorage.getItem(key)!=="off";}catch{}
    ear.after(control);
    if(timing){
      note=el("small",{class:"voice-times",id:"voice-times"},wave.cloneNode(true),timing);
      root.querySelector(".film-copy").prepend(note);
      control.setAttribute("aria-describedby",note.id);
    }
  }else{
    const description=el("span",{id:"spoken-intent",class:"sr"},lines[0][3]);
    control.setAttribute("aria-describedby",description.id);
    ear.before(control,description);
  }
  ear.setAttribute("aria-label","Ton");
  function refresh(){
    control.disabled=!on();
    control.hidden=failed;
    if(note)note.hidden=failed;
    if(film){
      control.setAttribute("aria-label","Erzählstimme");
      control.setAttribute("aria-pressed",String(chosen));
      control.title=(chosen?"Erzählstimme ausschalten":"Erzählstimme einschalten")+(timing?" · "+timing:"");
      control.replaceChildren(wave,"Stimme");
    }else{
      control.setAttribute("aria-label",playing?"Stimme anhalten":"Einstieg anhören");
      control.replaceChildren(playing?icon("pause"):wave,playing?"Stopp":"Anhören");
    }
    if(!on())control.title="Zuerst den Ton einschalten";
    else if(!film)control.title=control.getAttribute("aria-label");
  }
  function pause(){
    ++attempt;
    if(playing){
      playing=false;
      track.pause();
      if(!film)refresh();
    }
    duck(false);
  }
  function unavailable(){
    if(closed)return;
    failed=true;
    pause();refresh();
  }
  function start(time,speed){
    if(failed||closed||hidden()||!on())return;
    try{
      track.playbackRate=speed;
      track.currentTime=time;
      const token=++attempt;
      playing=true;
      track.play().catch(()=>{
        if(token===attempt)unavailable();
      });
      if(!film){duck(true);refresh();}
    }catch{unavailable();}
  }
  function follow(t,live,speed){
    clock=t;running=live;rate=speed;
    if(!running||!chosen||hidden()||!on()||failed){
      if(playing)pause();
      return;
    }
    if(!playing)start(t,speed);
    else{
      if(track.playbackRate!==speed)track.playbackRate=speed;
      if(track.readyState>=2&&!track.seeking&&Math.abs(track.currentTime-t)>.18*speed+.035)track.currentTime=t;
    }
    duck(playing&&lines.some(([,a,b])=>t>=a-.13&&t<b));
  }
  function choose(){
    if(!film){
      if(playing)pause();
      else start(0,1);
      return;
    }
    chosen=!chosen;
    try{localStorage.setItem(key,chosen?"on":"off");}catch{}
    refresh();follow(clock,running,rate);
  }
  function quote(cue,part){
    const text=lines.find(([at])=>at===cue.at)?.[3];
    if(text&&text!==cue.say)part.lastChild.append(el("small",{class:"spoken"},wave.cloneNode(true),text));
  }
  try{
    track=new Audio("stimme.ogg");
    track.preload="auto";
    track.preservesPitch=true;
    track.addEventListener("ended",pause);
    track.addEventListener("error",unavailable);
  }catch{failed=true;}
  refresh();
  return {follow,quote,pause,
    update(){
      refresh();
      // A master switch can also be the first gesture that enables
      // playback. Ask the browser inside that gesture, not a frame later.
      if(film)follow(clock,running,rate);
    },
    leaveQuestion(){if(!film)pause();},
    destroy(){
      pause();closed=true;
      track?.removeAttribute("src");
      track?.load();
    }};
}
