// File-only edition. No iframe, network, persistent answers or storage.
// A fresh visit always starts with a blank response.
import { showWalk,showVisits } from "./show.js";
import { localRoute } from "./route.js";

export function mountCards(topics){
  const root=document.getElementById("guide");
  let page,sound=true;
  const preference={get:()=>sound,set:value=>{sound=value;}};
  function show(){
    page?.destroy();
    const route=localRoute(location.hash.slice(1),topics);
    page=route?.card?showWalk(root,route,preference,{standalone:true}):
      showVisits(root,topics,{standalone:true,cards:true});
  }
  window.addEventListener("hashchange",show);
  window.addEventListener("pagehide",()=>{
    page?.destroy();page=undefined;
    root.replaceChildren();
  });
  window.addEventListener("pageshow",event=>{if(event.persisted)show();});
  show();
}
