import {el} from "../../../shared/math/stage/dom.js";
import {listening} from "../../../shared/math/stage/orientation.js";
import {paintShot} from "../../../shared/math/view/picture.js";
import {primerClip} from "../primer/clip.js";
import {states,responseForm} from "../response-form.js";
import {rounds} from "./rounds.js";

const link=(text,hash,cls="")=>el("a",{href:"#"+hash,class:cls},text);
const address=(id,index)=>"ausblick/6/"+id+"/"+(index+1);
const home="ausblick/6";
const small=text=>el("small",{},text);
function shelf(root,gate,get){
  const title=el("h2",{tabindex:"-1"},"Was nimmst du mit?");
  const list=el("ul",{class:"try-list"});
  const section=el("section",{class:"primer try try-shelf outlook"},
    link("← Zum Regenmesser","6L","warm-quiz"),
    small("Vom sechsten ins siebte Schuljahr"),title,
    el("p",{},"Wähle ein Bild für drei kurze Fragen und eine Schlussaufgabe, die mehrere Ideen verbindet. Willst du es gleich selbst versuchen? Starte unten auf der Karte mit der Schlussaufgabe. Die drei Fragen kannst du jederzeit nachholen."),list,
    el("p",{class:"warm-source"},"Die drei Fragen jeder Runde begegnen dir in Klasse 7 wieder. Deine Antworten und benutzten Hilfen bleiben bis zum Neuladen in diesem Tab."));
  const art=[];
  for(const {id,steps} of gate.trips){
    const round=rounds[id],a=link("",address(id,0));
    const shot=primerClip(round.picture).frame({done:false},0,true);
    const canvas=el("canvas",{"aria-hidden":"true",width:684,height:459});
    art.push(()=>{if(canvas.isConnected)paintShot(canvas.getContext("2d"),shot,canvas.width,canvas.height);});
    a.append(el("div",{class:"try-art"},canvas),el("div",{class:"try-caption"},small(round.from.join(" · ")),
      el("h3",{},round.name),el("span",{},round.invite)));
    const end=steps.at(-1),status=get(end.key,round).state.status();
    const jump=link("Schlussaufgabe →",address(id,steps.length-1),"try-jump");
    jump.dataset.state=status;
    if(status!=="open")jump.append(el("span",{class:"warm-mark"},states[status]));
    jump.setAttribute("aria-label",round.name+" · Schlussaufgabe · "+states[status]);
    list.append(el("li",{},a,jump));
  }
  root.replaceChildren(section);
  document.fonts.ready.then(()=>art.forEach(draw=>draw()));
  window.scrollTo(0,0);
  title.focus({preventScroll:true});
}

export function showOutlook(root,topics,gate,returning,preference,{get,reference}){
  if(!gate.trip)return shelf(root,gate,get);
  const {trip,index:i,path}=gate,round=rounds[trip.id];
  const desk=listening(preference);
  const section=el("section",{class:"primer try outlook","data-episode":trip.id,"data-step":i+1});
  const top=el("div",{class:"warm-home"},link("← Alle Runden",home),desk.ear);
  const title=el("h2",{tabindex:"-1"},round.name);
  const nav=el("nav",{"aria-label":"Aufgaben der Runde"});
  const cells=trip.steps.map((q,j)=>{
    const a=link("",address(trip.id,j)),mark=el("span",{class:"warm-mark"});
    a.append(el("span",{},q.from?(j+1)+" · "+q.from:"Schlussaufgabe"),mark);
    if(i===j)a.setAttribute("aria-current","step");
    nav.append(a);
    return {a,mark,...get(q.key,round)};
  });
  const {state,spec}=cells[i],next=i+1<cells.length;
  const caption=path.to?"Auf dem Weg zu "+path.to+" · "+path.title:"Jetzt zusammen";
  const task=el("div",{class:"warm-task"},small(caption),
    el("h3",{tabindex:"-1"},spec.goal),el("p",{},spec.task));
  const proceed=next?link("Nächste Frage →",address(trip.id,i+1),"warm-next"):
    link("Zu den anderen Runden →",home,"warm-next");
  const response=responseForm({spec,state,desk,proceed,step:next,
    follow:next?"Dafür brauchst du die Idee in "+path.to:"Ändere eine Bedingung",report(){
      for(const row of cells){
        const code=row.state.status();
        row.a.dataset.state=code;
        row.mark.textContent=states[code];
      }
    }});
  const side=el("div",{class:"warm-side"},response.figure);
  if(path.from)side.append(reference(gate.topic,gate));
  else side.append(el("p",{class:"warm-reference"},"Zeige an der Zeichnung, warum dein Weg funktioniert. Wenn du feststeckst, probiere eine der drei Fragen oben."));
  const {field}=path;
  section.append(top,el("header",{},small("Ausblick · Klasse 6 und 7"),title),nav,
    el("div",{class:"warm-layout"},task,side,response.form),
    el("p",{class:"warm-source"},["Science","Mathematics",...field.path].join(" → ")+" · MSC "+field.msc));
  root.replaceChildren(section);
  response.mount();
  if(returning){
    task.querySelector("h3").focus({preventScroll:true});
    task.scrollIntoView({block:"start"});
  }else{
    title.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  return {destroy(){response.destroy();desk.close();}};
}
