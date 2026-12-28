// Share one pair of OFL subsets between standalone editions.
import { readFile } from "node:fs/promises";
const file=name=>readFile(new URL(name,import.meta.url));
export async function embedFonts(css){
  for(const name of ["fraunces","plex-sans"]){
    const font=await file("../../shared/math/type/"+name+".woff2");
    css=css.replace("/"+name+".woff2","data:font/woff2;base64,"+font.toString("base64"));
  }
  for(const name of ["Fraunces","IBM-Plex"]){
    const license=await file("../../shared/together/public/fonts/OFL-"+name+".txt");
    css+="\n/* "+license.toString().replaceAll("*/","* /")+" */";
  }
  return css;
}
