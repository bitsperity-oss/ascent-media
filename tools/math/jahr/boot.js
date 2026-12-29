import {expand} from "./open.js";

// Loading an inline script with a build-time CSP hash works on file: URLs.
// The element only passes a module entry point. No archive key is executable
// by itself, and nothing appears on window or in local storage.
async function openYear(){
  const data=document.getElementById("data");
  const store=await expand(data.textContent);
  data.remove();
  const script=document.createElement("script");
  script.textContent=new TextDecoder().decode(store.bytes("reader"));
  document.head.append(script);
  script.remove();
  if(!script.readYear)throw Error("Der Player konnte nicht geladen werden. Öffne eine vollständige Kopie im Browser.");
  await script.readYear(store);
}
openYear().catch(error=>{
  document.getElementById("wait")?.remove();
  document.getElementById("error").textContent=error.message??String(error);
});
