// Printing uses the same laid-out pages and the same two OFL fonts as the
// PDF export. Create a local document only when an edition is requested.
const fontNames=[["Fraunces","fraunces"],["Plex","plex-sans"]];
function encoded(bytes){
  if(typeof bytes.toBase64==="function")return bytes.toBase64();
  let s="";
  for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(s);
}
export function localPrint(store,course,parcel){
  const fonts=fontNames.map(([family,name])=>{
    const bytes=parcel.files.get("fonts/"+name+".woff2").bytes;
    const face=new FontFace(family,bytes,{weight:"300 700"});
    document.fonts.add(face);
    return {name,bytes,face};
  });
  const sheets=new Set(course.editions.map(([id])=>id));
  const urls=new Map();
  let style;
  function sheet(id){
    if(!sheets.has(id))throw Error("Diese Druckvorlage fehlt.");
    if(!style){
      const {css,press}=store.json("paper");
      let text=css;
      for(const {name,bytes} of fonts)text=text.replace("/"+name+".woff2","data:font/woff2;base64,"+encoded(bytes));
      style='<style>'+text+'</style><script type="module">'+press+'</script>';
    }
    if(!urls.has(id)){
      const raw=new TextDecoder().decode(store.bytes("heft/"+id));
      const html=raw.replace("<!--STYLE-->",()=>style);
      urls.set(id,URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"})));
    }
    return urls.get(id);
  }
  function adapt(root){
    for(const a of root.querySelectorAll('a[href^="/heft/6/"]')){
      const [id,part]=a.getAttribute("href").slice(8).split("#");
      if(a.hasAttribute("download")){
        const lab=id==="Werkstatt-6.html";
        a.removeAttribute("download");
        a.href=lab?"#werkstatt":"#lernprobe/karten";
        a.textContent=lab?"Zur Werkstatt · 60 Aufgaben →":"Die Karten hier öffnen →";
        if(a.hash===location.hash)a.remove();
      }else{
        a.href=sheet(id)+(part?"#"+part:"");
      }
    }
    const next=root.querySelector('a[href="#7A"]');
    if(next){
      next.href="#beweis/6L";
      next.textContent="Zum Jahresbeweis →";
    }
  }
  return {adapt,ready:Promise.all(fonts.map(({face})=>face.load()))};
}
