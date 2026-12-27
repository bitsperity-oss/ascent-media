// Standalone bench. Open the two local files without a local server or remote requests.
import { readFile,writeFile,mkdir } from "node:fs/promises";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const destination=new URL("../../.look/math/",import.meta.url);
export async function atelier() {
  await mkdir(destination,{recursive:true});
  for(const name of ["gallery","studio"]) {
    const script=(await build({entryPoints:["tools/math/"+name+".js"],write:false,bundle:true,format:"iife"})).outputFiles[0].text;
    const template=await readFile(new URL(name+".html",import.meta.url),"utf8");
    const html=template.replace(/<script [^>]+><\/script>/,()=>"<script>"+script.replaceAll("</script","<\\/script")+"</script>");
    await writeFile(new URL(name+".html",destination),html);
  }
  return destination;
}
if(process.argv[1]===fileURLToPath(import.meta.url)) console.log(fileURLToPath(new URL("gallery.html",await atelier())));
