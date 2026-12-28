import { clean,twig,many,scaleBar } from "./art.js";

// Only fixed, trusted markup is composed here. Catalogue text and references
// go through clean. Keep units on the same line as their measurements.
export const text=s=>clean(s).replace(/(\d) (?=(?:m[m²³]?|km|cm[²³]?|dm[²³]?|€|%|l|ml|kg|g|min|s|°C)(?:$|[ .,:?!)−]))/gu,"$1\u00a0");
export const p=s=>`<p>${text(s)}</p>`;
export const lead=s=>`<p class="lead">${text(s)}</p>`;
export const aside=(heading,s)=>`<aside class="inset"><h3>${text(heading)}</h3>${p(s)}</aside>`;
export const fig=art=>`<figure>${art}</figure>`;
export const lines=n=>`<div class="rules" aria-hidden="true">${many(n,()=>"<div></div>")}</div>`;
export const scale=()=>`<div class="scale">${scaleBar()}<small>Drucke auf A4 in Originalgröße (100 %). Prüfe die Strecke mit dem Lineal. Sie soll von Strich zu Strich genau 5 cm messen.</small></div>`;

export function table(title,heads,rows,write=false){
  const cell=(s,tag="td",scope="")=>`<${tag}${scope?' scope="'+scope+'"':""}>${text(s)}</${tag}>`;
  const row=values=>`<tr>${values.join("")}</tr>`;
  return `<figure><table${write?' class="write"':""}><caption>${text(title)}</caption><thead>${row(heads.map(s=>cell(s,"th","col")))}</thead>
    <tbody>${rows.map(a=>row(a.map((s,i)=>i?cell(s):cell(s,"th","row")))).join("")}</tbody></table></figure>`;
}
export function question(number,task,space="",note="",id=""){
  return `<section class="prompt"${id?' id="'+clean(id)+'"':""}><b class="num">${text(number)}</b><div>${p(task)}${note?p(note):""}${space}</div></section>`;
}
export function answer(number,value,tag="",detail="",id=""){
  return `<section class="answer"${id?' id="'+clean(id)+'"':""}><b class="num">${text(number)}</b><div>${tag?"<small>"+text(tag)+"</small>":""}${p(value)}${detail?p(detail):""}</div></section>`;
}
export function page(id,label,title,body,style=""){
  return {id,label,title,body,style};
}
export function documentOf({title,label,pages},style,nav=""){
  const sheets=pages.map(({id,label:kicker,title:head,body,style:kind,folio},i)=>`
    <article class="page" id="${clean(id)}" aria-labelledby="h-${clean(id)}">
      <header><p>${text(kicker)}</p><h2 id="h-${clean(id)}">${text(head)}</h2>${twig(i+2)}</header>
      <div class="content ${clean(kind)}">${body}</div>
      <footer><span>Ascent · Science · Mathematics</span><b>${text(folio??(label+" · "+(i+1)+" / "+pages.length))}</b></footer>
    </article>`).join("");
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${text(title)} · Mathematik 6 · Ascent</title>
${style??'<link rel="stylesheet" href="/heft.css">'}
</head>
<body>${nav}<main aria-label="${clean(title)}">${sheets}
</main></body>
</html>`;
}
