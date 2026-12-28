import { formulaLines } from "../models/formula-tree.js";
import { formulaAreas } from "../view/formula-scan.js";
import { el,button } from "./dom.js";
import { formulaChoices,formulaName,formulaNote,formulaPart,formulaPick } from "../models/formula-tree.js";
import { mathElement } from "../view/mathml.js";
import { picture } from "../view/picture.js";

// Use the original local axes, even when the typesetter was rotated or
// reflected. A two-tone contour stays visible on all paper editions.
function frame(ctx,corners,pad,stroke){
  const [[x,y],[u,v],,[a,b]]=corners;
  const w=Math.hypot(u-x,v-y),h=Math.hypot(a-x,b-y);
  if(!w||!h)return;
  ctx.save();
  ctx.transform((u-x)/w,(v-y)/w,(a-x)/h,(b-y)/h,x,y);
  ctx.roundRect(-pad,-pad,w+2*pad,h+2*pad,Math.max(1,pad));
  if(stroke){
    ctx.strokeStyle="#16382f";
    ctx.lineWidth=4;
    ctx.stroke();
    ctx.strokeStyle="#ffd683";
    ctx.lineWidth=2.2;
    ctx.stroke();
  }
  ctx.restore();
}

function highlight({ctx,w,h},line,part){
  const pad=part===line?7:4;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0,0,w,h);
  frame(ctx,part.area.corners,pad);
  ctx.fillStyle="#0319166b";
  ctx.fill("evenodd");
  ctx.beginPath();
  frame(ctx,part.area.corners,pad,true);
  ctx.restore();
}

function numbered(siblings,node){
  const label=formulaName(node),same=siblings.filter(v=>formulaName(v)===label);
  return same.length<2?label:(same.indexOf(node)+1)+". "+label;
}

// The reader has no host, clock, answers or network. A paused frame is
// the only input. Reading a symbol cannot change the drawing underneath.
export function readFormulas(shot,lines,{point,alt}={}){
  const size=[shot.width??760,shot.height??400];
  const logical=p=>p.map((v,i)=>size[i]*v);
  const initial=point&&formulaPick(lines,logical(point),Infinity);
  let index=initial?.line??0,line=lines[index],part=line;
  const exit=button("Zum Bild",()=>dialog.close(),"back","formula-exit");
  const heading=el("h2",{},"Formeln lesen");
  const back=button("Vorige Formel",()=>step(-1),"back","round");
  const next=button("Nächste Formel",()=>step(1),"next","round");
  const count=el("span",{class:"formula-count"});
  const turn=el("div",{class:"formula-turn"},back,count,next);
  const top=el("div",{class:"formula-head"},exit,heading,lines.length>1?turn:"");
  const canvas=el("canvas",{role:"img","aria-label":alt||"Standbild zur Formel"});
  canvas.style.aspectRatio=size.join("/");
  canvas.style.setProperty("--aspect",size[0]/size[1]);
  const scene=el("div",{class:"formula-board"},canvas);
  const guide=el("p",{class:"formula-guide"});
  const tabs=el("div",{class:"formula-tabs"});
  const title=el("h3",{tabindex:-1});
  const trail=el("div",{class:"formula-trail"});
  const note=el("p",{class:"formula-note"});
  const math=el("div",{class:"formula-math",role:"region","aria-label":"Mathematischer Ausdruck"});
  const wide=el("p",{class:"formula-scroll",hidden:true},"Zum Weiterlesen seitlich verschieben.");
  const page=el("div",{class:"formula-page"},trail,title,math,wide,tabs,note);
  const leaf=el("div",{class:"formula-leaf"},page);
  const body=el("div",{class:"formula-body"},el("div",{class:"formula-source"},scene,guide),leaf);
  const dialog=el("dialog",{class:"formula-sheet","aria-label":"Formeln lesen",lang:"de"},top,body);
  const pictureView=picture(canvas,()=>({...shot,playing:false,paint(view){
    shot.paint(view);
    highlight(view,line,part);
  }}));

  // Fit the complete row while that stays readable. A very long line
  // remains selectable and scrollable at the minimum size.
  function fit(){
    if(!dialog.open||!math.clientWidth)return;
    const node=math.firstElementChild;
    node.style.removeProperty("font-size");
    const height=Number.parseFloat(getComputedStyle(node).fontSize);
    const w=node.getBoundingClientRect().width;
    if(w>math.clientWidth)node.style.fontSize=Math.max(26,Math.floor(height*(math.clientWidth-4)/w))+"px";
    const overflow=math.scrollWidth>math.clientWidth+1;
    wide.hidden=!overflow;
    if(overflow)math.tabIndex=0;
    else math.removeAttribute("tabindex");
  }

  function show(path,focus=true){
    line=lines[index];
    part=formulaPart(line,path);
    let parent;
    // Transparent rows are spacing instructions for the typesetter.
    for(let i=path.length-1;i>=0;i--){
      parent=formulaPart(line,path.slice(0,i));
      if(parent.kind!=="row"||parent.role)break;
    }
    count.textContent=(index+1)+" von "+lines.length;
    back.disabled=index===0;
    next.disabled=index===lines.length-1;
    const rootLabel=line.kind==="atom"||line.kind==="row"?"Ganze Formel":formulaName(line);
    const siblings=parent?formulaChoices(parent):[];
    const label=parent?numbered(siblings,part):rootLabel;
    title.textContent=label+(part.role&&!["atom","row"].includes(part.kind)?" · "+part.name:"");
    title.setAttribute("aria-label","Formel "+count.textContent+" · "+title.textContent);
    trail.replaceChildren();
    if(parent){
      trail.append(button("Ganze Formel",()=>show([]),"back"));
      if(parent!==line)trail.append(button(formulaName(parent),()=>show(parent.path),"back"));
    }
    math.replaceChildren(mathElement(part));
    math.scrollLeft=0;
    const children=formulaChoices(part);
    const choices=children.length?children:siblings.length>1?siblings:[];
    tabs.replaceChildren(...choices.map(child=>{
      const key=button(numbered(choices,child),()=>show(child.path));
      if(child===part)key.setAttribute("aria-current","true");
      return key;
    }));
    note.textContent=formulaNote(part,parent);
    guide.hidden=lines.length===1&&!formulaChoices(line).length;
    guide.textContent=choices.length?
      "Wähle eine Stelle im Bild oder nutze die Tasten unter der Formel.":
      "Wähle eine Stelle im Bild oder wechsle mit den Pfeiltasten die Formel.";
    fit();
    pictureView.request();
    leaf.scrollTop=0;
    if(focus)title.focus({preventScroll:true});
  }
  function step(increment){
    if(!lines[index+increment])return;
    const keep=document.activeElement;
    index+=increment;
    show([],keep!==back&&keep!==next);
    if(keep?.disabled)title.focus({preventScroll:true});
  }
  canvas.addEventListener("click",event=>{
    const rect=canvas.getBoundingClientRect();
    const p=[(event.clientX-rect.left)/rect.width,(event.clientY-rect.top)/rect.height];
    const hit=formulaPick(lines,logical(p),12*size[0]/rect.width);
    if(hit){index=hit.line;show(hit.path);}
  });
  math.addEventListener("keydown",event=>{
    if(event.altKey||event.metaKey||event.ctrlKey)return;
    if(event.key==="Home")math.scrollLeft=0;
    else if(event.key==="End")math.scrollLeft=math.scrollWidth;
    else if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
      const direction=event.key==="ArrowLeft"?-1:1;
      math.scrollLeft+=direction*(event.shiftKey ? .72 : .17)*math.clientWidth;
    }else return;
    event.preventDefault();
  });
  dialog.addEventListener("keydown",event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.target===math)return;
    if(event.key==="ArrowLeft")step(-1);
    else if(event.key==="ArrowRight")step(1);
    else return;
    event.preventDefault();
  });
  document.body.append(dialog);
  dialog.showModal();
  show(initial?.path??[]);
  const observer=new ResizeObserver(fit);
  observer.observe(page);
  document.fonts.ready.then(fit);
  dialog.addEventListener("close",()=>{
    observer.disconnect();pictureView.destroy();
    canvas.width=0;
    dialog.remove();
  },{once:true});
  return dialog;
}

export function installFormulaReader(ctx,draw,shot,{controls,whole,point,alt}){
  const lines=formulaLines(formulaAreas(ctx,draw,shot));
  if(!lines.length)return;
  let reader;
  const read=button("Formeln",()=>{
    if(!reader?.open)reader=readFormulas(shot,lines,{point,alt});
  },"book","detail-read");
  read.setAttribute("aria-label","Formeln lesen");
  read.setAttribute("aria-haspopup","dialog");
  whole.setAttribute("aria-label","Ganzes Bild");
  whole.replaceChildren(el("span",{},"Ganzes Bild"),el("span",{},"Ganz"));
  controls.insertBefore(read,whole);
  return ()=>{if(reader?.open)reader.close();};
}
