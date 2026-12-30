import { asset } from "../together/assets.js";
import { group, scene, canvas, renderer, camera, world, shoot, setSize, clamp, expose } from "./scene.js";
import { printRoom, readMarks } from "./ink.js";

const pick=selector=>document.querySelector(selector);
const short=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const house=pick("#house"),begin=pick("#begin"),deck=pick("#controls");
const toggle=pick("#toggle"),cc=pick("#cc"),mute=pick("#sound"),trial=pick("#try"),lab=pick("#lab");
const subtitles=pick("dialog"),slider=pick("#track input"),stamp=pick("#time"),ink=pick("#ink");
const info=__FILM__;

function frame(score,t,w,h,calm){
  const shot=score.shots.find(q=>q.until>t)??score.shots.at(-1);
  const local=t-shot.at,span=shot.until-shot.at;
  const seek=key=>score.shots.find(q=>q.key===key);
  const k=clamp(local/span);
  return {film:info,w,h,a:w/h,tall:w/h<1.12,short:Math.min(w,h),t,shot,key:shot.key,local,k,
    span,left:score.duration-t,calm,rest:shot.until-t,
    travel:calm?.57:k,motion:calm?shot.at+span*.57:t,
    word:(i=0)=>t-shot.words.at(i),since:key=>t-seek(key).at,
    at:key=>seek(key).at,after:key=>t-seek(key).off,
    speech:score.captions.find(s=>t>=s.start&&t<s.end)};
}

export async function play(score,cast,direct,{experiment,notes}={}){
  const duration=score.duration;
  const fonts=Promise.all(["480 24px Fraunces","500 24px Plex","400 24px Mono"].map(s=>document.fonts.load(s)));
  const marks=readMarks(info.images);
  const data=asset("mix.mp3").then(r=>r.arrayBuffer());
  let audio,master,track,source;
  try {
    audio=new AudioContext();
    master=audio.createGain();master.connect(audio.destination);
    track=await audio.decodeAudioData(await data);
  }catch{
    // A device without an audio output can still play the captioned film.
    audio=null;mute.disabled=true;mute.textContent="Silent";mute.setAttribute("aria-pressed","false");
  }
  await fonts;
  const p=printRoom(ink,await marks);
  const stages={};
  let active,lit=false,W=0,H=0,density=1,full=false;
  for(const [name,create] of Object.entries(cast)){
    const root=group();root.visible=false;
    stages[name]={root,show:create(root)};
  }
  function show(name,settings={},grade={}){
    const set=stages[name];
    if(!set)throw new Error("Missing scene "+name);
    if(active)active.visible=false;
    active=set.root;active.visible=true;
    shoot([0,0,6],[0,0,0]);
    const fit=p.M/Math.min(p.W,p.H);
    if(fit<1){
      // A moon, its ink trail and the rim of the astrolabe must use the
      // very same scale. The effect also keeps the tabletop props clear
      // of the legends on tablets and narrow desktop panes.
      if("r" in settings && name!=="saturn")settings={...settings,r:settings.r*fit};
      if(name==="tickets"&&p.tall)settings={...settings,size:settings.size*fit};
      if(name==="coast"&&settings.aim?.[0]===0&&!p.tall)settings={...settings,angle:settings.angle/fit};
    }
    set.show(settings);
    expose(grade);lit=true;
  }
  const timeNow=()=>audio?audio.currentTime:performance.now()/1000;
  let position=0,base=0,playing=false,done=false,printed=false,silent=false,showText=true,edit=false;
  let session,raf=0,readAt,playingBefore=false,release,still=false;
  let tickCount=0,sampleStart=0;
  function fit(w=innerWidth,h=innerHeight,proof=false){
    W=w;H=h;full=proof;
    const density2d=full?1:Math.min(2.5,devicePixelRatio||1,Math.sqrt(4.3e6/(W*H)));
    density=full?1:Math.min(density2d,Math.sqrt(1.75e6/(W*H)));
    setSize(W,H,density,full);p.scale(W,H,density2d);
    tickCount=0;
  }
  function draw(t,letters=showText,calm=reduced.matches){
    const f=frame(score,clamp(t,0,duration),W,H,calm);
    world.time.value=f.motion;
    p.clear();lit=false;
    if(session)session.draw(f,p,show);
    else{
      direct(f,p,show);
      if(letters&&f.speech)p.caption(f.speech,(!still&&playing&&!deck.classList.contains("hide"))?Math.max(0,68-H*.071):0);
    }
    if(!lit)throw new Error("No picture at "+t);
    return f;
  }
  function controls(){
    stamp.textContent=short(position);
    slider.value=position;slider.setAttribute("aria-valuetext",short(position)+" of "+short(duration));
    const label=done?"Replay":playing?"Pause":"Play";
    if(toggle.textContent!==label)toggle.textContent=label;
    trial.hidden=still||!experiment||Boolean(session)||duration-position>6.02||!house.hidden;
  }
  function bringUp(){
    if(still||!house.hidden||session)return;
    clearTimeout(release);
    deck.classList.remove("hide");
    if(playing)release=setTimeout(()=>{
      if(deck.contains(document.activeElement)&&!document.activeElement.matches(":focus-visible"))document.activeElement.blur();
      deck.classList.add("hide");
    },1760);
  }
  function stop(){
    if(source){
      source.onended=null;
      try{source.stop()}catch{}
      source.disconnect();source=undefined;
    }
    cancelAnimationFrame(raf);
    playing=false;
  }
  function focus(t){
    position=clamp(t,0,duration);
    controls();draw(position);
  }
  function pause(){
    if(playing)position=clamp(timeNow()-base,0,duration);
    stop();bringUp();controls();
    if(!session)draw(position);
  }
  function finish(){
    stop();done=true;position=duration;
    draw(position);controls();bringUp();
    if(printed)return;
    printed=true;
    globalThis.ascent?.finished().catch(err=>console.warn(err.message));
  }
  function advance(){
    if(!playing)return;
    if(document.hidden){pause();return}
    const t=timeNow()-base;
    if(t>=duration-.004){finish();return}
    focus(t);raf=requestAnimationFrame(advance);
    if(full||still||reduced.matches)return;
    if(tickCount++===0)sampleStart=t;
    if(tickCount>22||t-sampleStart>2.65){
      const seconds=(t-sampleStart)/(tickCount-1);
      const min=Math.min(.91,Math.sqrt(230000/(W*H)));
      if(seconds>.059&&density>min+.02){
        density=Math.max(min,density*.728);
        setSize(W,H,density);
      }
      tickCount=0;
    }
  }
  async function resume(t=position){
    if(session||subtitles.open)return;
    still=false;stop();
    if(audio&&audio.state!=="running"){
      await Promise.race([audio.resume().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,260))]);
      if(audio.state!=="running"){
        house.hidden=false;begin.hidden=false;pick("#opening").hidden=true;
        return;
      }
    }
    if(t>=duration-.005)t=0;
    if(t===0)printed=false;
    house.hidden=true;deck.classList.add("hide");
    position=t;playing=true;done=false;tickCount=0;
    if(audio){
      source=audio.createBufferSource();source.buffer=track;source.connect(master);
      const start=audio.currentTime+.046;
      base=start-t;
      source.onended=()=>{if(playing&&timeNow()-base>=duration-.15)finish()};
      source.start(start,t);
    }else base=timeNow()-t;
    advance();
  }
  function jump(t){
    const restart=playing;
    stop();done=t>=duration;focus(t);
    if(restart&&!done)void resume(position);else bringUp();
  }
  function switchState(){
    if(session||subtitles.open||edit)return;
    if(playing)pause();else void resume(done?0:position);
  }
  function captioning(){
    showText=!showText;cc.setAttribute("aria-pressed",String(showText));
    draw(position);bringUp();
  }
  function volume(){
    if(!audio)return;
    silent=!silent;master.gain.setTargetAtTime(silent?0:1,audio.currentTime,.018);
    mute.setAttribute("aria-pressed",String(!silent));
    mute.textContent=silent?"Muted":"Sound";bringUp();
  }
  function startExperiment(){
    if(!experiment||session)return;
    pause();deck.classList.add("hide");lab.hidden=false;trial.hidden=true;
    session=experiment(lab,()=>{
      session=null;cancelAnimationFrame(raf);lab.replaceChildren();lab.hidden=true;
      finish();
    });
    function spin(time){
      if(!session)return;
      session.tick(time);draw(position,false);raf=requestAnimationFrame(spin);
    }
    raf=requestAnimationFrame(spin);
  }
  const article=pick("article");
  for(const line of [...score.shots.map(q=>score.captions.filter(s=>s.start>=q.at-.001&&s.start<q.until-.001).map(s=>s.text).join(" ")),
    (notes?notes+" ":"")+"First Light is a fictional story. English voice created with speech synthesis. Original scores and effects created with OpenAI Sound."]){
    const text=document.createElement("p");text.textContent=line;article.append(text);
  }
  slider.max=duration;
  slider.addEventListener("pointerdown",()=>{edit=true;playingBefore=playing;pause()});
  slider.addEventListener("input",()=>jump(Number(slider.value)));
  function leaveTrack(){
    if(!edit)return;
    edit=false;
    if(playingBefore&&!done)void resume();
  }
  for(const name of ["pointerup","pointercancel"])window.addEventListener(name,leaveTrack);
  pick("#text").onclick=()=>{readAt=playing;pause();subtitles.showModal()};
  subtitles.onclose=()=>{if(readAt)void resume()};
  toggle.onclick=switchState;begin.onclick=switchState;
  mute.onclick=volume;cc.onclick=captioning;trial.onclick=startExperiment;
  ink.addEventListener("click",()=>{if(!session){switchState();bringUp()}});
  window.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||subtitles.open||session)return;
    if(e.target.closest?.("button,input")&&[" ","Enter","ArrowLeft","ArrowRight"].includes(e.key))return;
    switch(e.key.toLowerCase()){
      case " ":case "k":case "enter":switchState();break;
      case "m":volume();break;
      case "c":captioning();break;
      case "arrowleft":jump(position-5);break;
      case "arrowright":jump(position+5);break;
      case "tab":bringUp();return;
      default:return;
    }
    e.preventDefault();
  });
  window.addEventListener("pointermove",bringUp,{passive:true});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)pause()});
  window.addEventListener("resize",()=>{if(!full){fit();draw(position)}});
  canvas.addEventListener("webglcontextlost",event=>{
    event.preventDefault();stop();
    house.hidden=false;pick("#opening").hidden=false;
    pick("#opening").textContent="Restoring the picture…";
  });
  canvas.addEventListener("webglcontextrestored",()=>{
    if(full)return;
    density=Math.max(.36,density*.63);setSize(W,H,density);
    draw(position);begin.hidden=false;pick("#opening").hidden=true;
  });
  fit();
  // Compile the actual materials before starting the audio clock. In particular,
  // the first frame of an eclipse or a launch must not stall for a new shader.
  for(const set of Object.values(stages))set.root.visible=true;
  await renderer.compileAsync(scene,camera);
  for(const set of Object.values(stages))set.root.visible=false;
  focus(0);
  globalThis.film={
    score,info,play:resume,pause,jump,finish,startExperiment,fit,
    get time(){return position},get playing(){return playing},get done(){return done},
    get density(){return density},get lab(){return Boolean(session)},
    get audio(){return {duration:track?.duration,state:audio?.state,muted:silent}},
    // The native tour, cover art and social prints all draw from this clock.
    still(t,caption=true,calm=reduced.matches){
      if(!still){stop();still=true;house.hidden=true;deck.hidden=true;trial.hidden=true}
      position=clamp(t,0,duration);
      const f=draw(position,caption,calm);
      return {key:f.key,text:p.measures,calm:f.calm,lost:renderer.getContext().isContextLost()};
    },
    restore(){still=false;deck.hidden=false;fit();focus(position);bringUp()},
  };
  if(!globalThis.firstLightPrint)await resume(0);
}
