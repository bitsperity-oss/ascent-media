import "./proof.css";
import { el,button,announce } from "../stage/dom.js";

// A partial order of required statements, with authored feedback for incorrect implications.
// The card labelled "therefore" must follow its premises. Unrelated premises commute.
export function checkChain(cards,chain) {
  const reached=new Set();
  for(const id of chain){
    const c=cards[id];
    if(!c||reached.has(id)) return "Prüfe deine Auswahl.";
    if(c.error) return c.error;
    if(c.needs?.some(p=>!reached.has(p))) return c.early??"Welcher Schritt begründet diese Aussage? Stelle ihn davor.";
    reached.add(id);
  }
  if(Object.keys(cards).some(k=>!cards[k].error&&!reached.has(k))) return "Dein Weg hat noch eine Lücke. Verbinde die Voraussetzung mit der Behauptung.";
  return null;
}

export function proof({cards,...step}){
  return {
    ...step,fields:[],
    widget({record,container,update}){
      let chain=record.values.chain??[];
      let free=record.values.free??false;
      const title=el("strong",{},"Deine Beweiskette");
      const used=el("div",{class:"chain"});
      const spare=el("div",{class:"spare"});
      const live=el("div",{class:"sr",role:"status"});
      const board=el("div",{class:"cards"},title,used,el("small",{},"Verfügbare Aussagen"),spare);
      const note=el("textarea",{rows:5,maxlength:2400,"aria-label":"Eigener Beweis",placeholder:"Mein Weg …"});
      note.value=record.values.prose??"";
      note.addEventListener("input",()=>update("prose",note.value));
      const change=button("",()=>{
        free=!free;
        update("free",free);
        mode();
      });
      const group=el("div",{class:"proof"},board,note,change,live);
      container.append(group);
      function mode(){
        board.hidden=free;note.hidden=!free;
        change.textContent=free?"Mit Karten arbeiten":"Eigenen Beweis schreiben";
      }
      function modify(next,text,focus){
        chain=next;
        update("chain",chain);
        draw();
        if(focus) group.querySelector('[data-card="'+focus+'"]')?.focus({preventScroll:true});
        announce(live,text);
      }
      function add(id,index=chain.length) {
        const next=chain.filter(k=>k!==id);
        next.splice(index,0,id);
        modify(next,"Aussage an Stelle "+(next.indexOf(id)+1),id);
      }
      function dragOver(e){ e.preventDefault(); }
      function receive(e,index) {
        e.preventDefault();e.stopPropagation();
        const key=e.dataTransfer.getData("text/plain");
        if(Object.hasOwn(cards,key)) add(key,index);
      }
      used.addEventListener("dragover",dragOver);
      used.addEventListener("drop",e=>receive(e,chain.length));
      function card(id,i){
        const selected=i!==undefined;
        const text=cards[id].text;
        const b=button(text,()=>{
          if(selected) modify(chain.filter(k=>k!==id),"Aussage zurückgelegt",id);
          else add(id);
        });
        b.dataset.card=id;
        b.draggable=true;
        b.setAttribute("aria-label",selected?"Zurücklegen. "+text:"Anhängen. "+text);
        b.addEventListener("dragstart",e=>e.dataTransfer.setData("text/plain",id));
        if(!selected) return b;
        const up=button("Nach oben",()=>add(id,i-1),"back","round up");
        const down=button("Nach unten",()=>add(id,i+1),"next","round down");
        up.disabled=i===0;down.disabled=i===chain.length-1;
        const row=el("div",{class:"statement"},el("span",{},String(i+1)),b,up,down);
        row.addEventListener("dragover",dragOver);
        row.addEventListener("drop",e=>receive(e,i));
        return row;
      }
      function draw(){
        used.replaceChildren(...chain.map(card));
        if(!chain.length) used.append(el("small",{},"Aussagen antippen oder hierher ziehen."));
        spare.replaceChildren(...Object.keys(cards).filter(id=>!chain.includes(id)).map(id=>card(id)));
      }
      mode();draw();
      return {};
    },
    manual:v=>v.free,
    validate:v=>v.free ? (v.prose?.trim()?null:"Formuliere zuerst deine Begründung.") : checkChain(cards,v.chain??[])
  };
}
