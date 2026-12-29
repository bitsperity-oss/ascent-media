import {workId} from "../work-code.js";

// The first destination is a way in. Later destinations can be a
// construction, a different representation or a test of the same idea.
export function term(codes,title,other,idea,question,answer){
  const ids=codes.split(" ").map(workId);
  return {ids,title,other,idea,question,answer};
}

export function fold(text){
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu,"").replaceAll("ß","ss")
    .replace(/([aou])e/g,"$1").replace(/[^\p{L}\d√π∞∫σ]+/gu," ").trim();
}
