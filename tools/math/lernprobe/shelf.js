import { el } from "../../../shared/math/stage/dom.js";
import { paintShot } from "../../../shared/math/view/picture.js";
import { primerClip } from "../primer/clip.js";
import { walks } from "./walks.js";
import { later,scenes } from "./catalogue.js";
import { directory,home } from "./route.js";

const link=(text,hash)=>el("a",{href:"#"+hash},text);
export function thumbnail(topic,cards=false,pixels=684){
  const id=topic.id;
  const shot=cards?primerClip(later[id]().picture).frame({done:false},0,true):null;
  const figure=shot??scenes[id](0);
  const {width=760,height=400}=figure;
  const dims={width:pixels,height:Math.round(pixels*height/width)};
  // The full year carries these stills once. The player and small card
  // edition can draw the identical scene without an extra image file.
  const src=cards?topic.cardImage:topic.topicImage;
  if(src)return {node:el("img",{...dims,src,alt:"",class:"still"})};
  const canvas=el("canvas",{"aria-hidden":"true",...dims});
  return {node:canvas,draw(){
    const ctx=canvas.getContext("2d");
    if(shot)paintShot(ctx,shot,canvas.width,canvas.height);
    else{
      ctx.scale(canvas.width/width,canvas.height/height);
      ctx.lineJoin="round";ctx.lineCap="round";
      figure.paint(ctx);
    }
  }};
}

export function pictureQueue(){
  const pending=new Map();
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const canvas=entry.target;
      observer.unobserve(canvas);
      document.fonts.ready.then(()=>{
        if(canvas.isConnected)pending.get(canvas)?.();
        pending.delete(canvas);
      });
    }
  },{rootMargin:"180px"});
  return {
    add(canvas,draw){pending.set(canvas,draw);observer.observe(canvas);},
    destroy(){observer.disconnect();pending.clear();}
  };
}

export function showVisits(root,topics,{cards=false,standalone=false}={}){
  const title=el("h2",{tabindex:"-1"},cards?"Ein paar Tage später":"Mathe am Tisch");
  const section=el("section",{class:"primer try try-shelf"+(cards?" has-cards":"")},
    el("small",{},"Science → Mathematics · Klasse 6"),title,
    el("p",{},cards?"Wie viel weißt du noch ohne Vorlage? Nimm eine Karte zu einem Thema, das du schon erkundet hast. Nach deinem Versuch kannst du dir den Weg im Bild ansehen.":
      "Nimm dir eine Frage vor. Lege, zeichne oder miss zuerst selbst. Danach begleiten dich zwei oder drei kurze Werke. Die Minuten gelten für die Werke. Fürs Ausprobieren nimm dir so viel Zeit, wie du brauchst."));
  if(!standalone){
    const today=link("Ausprobieren",directory),later=link("Karten für später",directory+"/karten");
    (cards?later:today).setAttribute("aria-current","page");
    section.append(el("div",{class:"try-tabs",role:"navigation","aria-label":"Lernproben"},today,later));
  }
  const ul=el("ul",{class:"try-list"});
  const pictures=pictureQueue();
  for(const t of topics.filter(t=>t.trial)){
    const {id}=t,w=walks[id];
    const a=link("",home(id)+(cards?"/karte":""));
    const {node,draw}=thumbnail(t,cards);
    if(draw)pictures.add(node,draw);
    const art=el("div",{class:"try-art"},node);
    const caption=el("div",{class:"try-caption"},el("small",{},id+" · "+t.title),
      el("h3",{},cards?later[id]().goal:w.name));
    if(!cards){
      const seconds=t.works.filter(q=>t.trial.steps.includes(q.id)).reduce((sum,q)=>sum+q.seconds,0);
      caption.append(el("span",{},w.steps.length+" Werke · etwa "+Math.ceil(seconds/60)+" min"));
    }
    a.append(art,caption);
    ul.append(el("li",{},a));
  }
  section.append(ul);
  if(!standalone)section.append(el("div",{class:"try-downloads"},
    el("a",{class:"try-paper",href:"/heft/6/Karten-6",target:"_blank",rel:"noopener noreferrer"},"Karten ausdrucken →"),
    el("a",{class:"try-paper",href:"/heft/6/Lernkarten-6.html",download:"Lernkarten-6.html"},"Interaktive Karten für unterwegs herunterladen")));
  if(cards&&!standalone)section.querySelector(".try-downloads").append(
    el("a",{class:"try-paper",href:"/heft/6/Werkstatt-6.html",download:"Werkstatt-6.html"},"Werkstatt für unterwegs · 60 Aufgaben herunterladen"));
  root.replaceChildren(section);
  window.scrollTo(0,0);
  title.focus({preventScroll:true});
  return pictures;
}
