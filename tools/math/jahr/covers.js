import {chromium} from "playwright";
import {readFile} from "node:fs/promises";

// A cover is shown in three places, but only stored once. The existing
// screenshots stay in works/ at full resolution for the Ascent catalogue.
export async function covers(entries){
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({offline:true});
    const {topics}=JSON.parse(entries.get("course"));
    for(const {id} of topics.flatMap(t=>t.works)){
      const path=new URL("../../../works/"+id+"/preview.jpg",import.meta.url);
      const data=(await readFile(path)).toString("base64");
      const small=await page.evaluate(async jpeg=>{
        const image=new Image();
        image.src="data:image/jpeg;base64,"+jpeg;
        await image.decode();
        const canvas=document.createElement("canvas");
        canvas.width=288;canvas.height=180;
        const ctx=canvas.getContext("2d");
        ctx.imageSmoothingQuality="high";
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        return canvas.toDataURL("image/webp",.66);
      },data);
      if(!small.startsWith("data:image/webp;base64,"))throw Error("Vorschau konnte nicht geladen werden · "+id);
      entries.set("cover/"+id,Buffer.from(small.split(",")[1],"base64"));
    }
  }finally{await browser.close();}
}
