import { reel } from "../core/reel.js";
import { picture } from "../view/picture.js";
import { button,el,icon } from "./dom.js";
import { openDetail,pointInShot,detailButton } from "./detail.js";

// The same view serves a single diagram and the two sides of a
// prediction. Only a visible explanation has a player. A drag on this
// timeline cannot edit a field, switch steps or disclose the answer.
export function illustration(clip,{container,ui,record}){
  const {duration}=clip;
  const canvas=el("canvas",{role:"img",class:"drawing-ink"});
  canvas.style.aspectRatio=String(clip.aspect);
  const player=duration?reel(duration):null;
  const playback=el("div",{class:"drawing-playback",hidden:""});
  const enlarge=detailButton(()=>inspect());
  const bar=el("div",{class:"drawing-tools"},playback,enlarge);
  let shot,modal,enabled=false,switcher,seek;
  function pause(){
    if(!player)return;
    const now=performance.now();
    player.pause(now);
    // Retain the last painted frame, including between two RAF ticks.
    if(shot)player.seek(shot.t,now);
    view.request();
  }
  function inspect(event){
    if(!shot||modal?.open)return;
    pause();
    const point=event&&pointInShot(canvas,shot,event);
    modal=openDetail(shot,{caption:shot.alt,stamp:enabled?seconds(shot.t):"",point});
  }
  function seconds(t){return String(Math.round(t*100)/100).replace(".",",")+" s";}
  function toggle(){
    if(player.playing)pause();
    else {player.play(performance.now());view.request();}
  }
  function controls(){
    const running=player.playing;
    const label=running?"Erklärung anhalten":shot.t===duration?"Erklärung starten":"Erklärung fortsetzen";
    if(switcher.title!==label){
      switcher.title=label;
      switcher.setAttribute("aria-label",label);
      switcher.replaceChildren(icon(running?"pause":"play"));
    }
    seek.value=String(shot.t);
    seek.setAttribute("aria-valuetext",seconds(shot.t)+" von "+seconds(duration));
  }
  if(player){
    switcher=button("Erklärung anhalten",toggle,"pause","round");
    seek=el("input",{type:"range","aria-label":"Zeit der Erklärung",min:0,max:duration,step:.01,value:0});
    const replay=button("Noch einmal ansehen",()=>{
      const now=performance.now();
      player.seek(0,now);player.play(now);view.request();
    },"reset","round");
    seek.onpointerdown=pause;
    seek.oninput=()=>{
      const now=performance.now();
      player.pause(now);player.seek(seek.valueAsNumber,now);
      view.request();
    };
    playback.append(switcher,seek,replay);
  }
  container.append(canvas,bar);
  const view=picture(canvas,now=>{
    const calm=ui.calm.matches;
    const show=Boolean(player&&clip.visible(record)&&!calm);
    if(enabled!==show){
      enabled=show;
      player.pause(now);
      player.seek(0,now);
      if(enabled&&!modal?.open)player.play(now);
      playback.hidden=!enabled;
    }
    shot=clip.frame(record,player?.read(now)??0,calm);
    if(canvas.getAttribute("aria-label")!==shot.alt)canvas.setAttribute("aria-label",shot.alt);
    if(enabled)controls();
    return {...shot,playing:enabled&&player.playing};
  });
  canvas.addEventListener("click",inspect);
  ui.calm.addEventListener("change",view.request);
  return {request:view.request,destroy(){
    if(modal?.open)modal.close();
    ui.calm.removeEventListener("change",view.request);
    view.destroy();
  }};
}
