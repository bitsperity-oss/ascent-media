import {practiceBook} from "../../../shared/math/models/practice-book.js";
import {ropeSheets} from "../../../src/m06d12/orders.js";
import {winchSheets} from "../../../src/m06f12/tracks.js";
import {awningSheets} from "../../../src/m06i13/cuts.js";
import {evidenceSheets} from "../../../src/m06l11/cases.js";
import {further} from "./further.js";

export const books={ "6D12":ropeSheets,"6F12":winchSheets,"6I13":awningSheets,"6L11":evidenceSheets };

// Each round visits four different places. The three variants change
// the givens, order and field combinations. They use the actual sheets,
// so there is no second chance at credit for a previously seen solution.
const circuits=[
  ["part","fraction","single","stock"],
  ["departure","drop","sample","whole"],
  ["double","full","join","return"],
  ["pail","measure","arrival","print"],
  ["gap","reverse","difference","later"]
];
const turn=(v,k)=>v.slice(k).concat(v.slice(0,k));
const hasValue=v=>v!=null&&v!=="";
function state(page){
  const r=page.record;
  return {
    get values(){return r.values;},get result(){return r.last;},
    get assisted(){return r.assisted;},get hint(){return r.hint;},
    get solved(){return r.done;},get shown(){return r.seen||r.done;},
    edit(key,value){
      if(!page.step.fields.some(f=>f.id===key))throw RangeError("Unbekanntes Feld");
      if(r.values[key]===value)return false;
      page.edit({...r.values,[key]:value});
      return true;
    },
    showHint(){page.help();},
    check(){return page.check(r.values);},
    compare(){
      if(!r.assisted||r.done)return false;
      page.help(true);return true;
    },
    status(){
      if(r.done)return r.assisted?"assisted":"solo";
      if(r.seen)return "viewed";
      return r.assisted||Object.values(r.values).some(hasValue)?"practice":"open";
    }
  };
}

export function exercises(){
  const local=new Map(),route=new Map(),units=[];
  const combos=circuits.map((_,i)=>({id:"R"+(i+1),sets:[]}));
  function store(section,set){
    section.sets.push(set);
    const prefix=section.id+"/"+section.sets.length+"/";
    set.entries.forEach((card,i)=>{
      const hash=prefix+(i+1);
      const item={set,section,card,i,hash};
      if(!card||route.has(hash))throw Error("Doppelte oder fehlende Aufgabe "+hash);
      route.set(hash,item);
      if(!local.has(card))local.set(card,item);
    });
  }
  for(const [code,create] of Object.entries(books)){
    const sheets=create(),book=practiceBook(sheets),section={id:code,sets:[]};
    const cards=book.pages.map(page=>{
      const {step,sheet,index}=page;
      if(!further[step.idea])throw RangeError("Anschlussfrage fehlt · "+step.idea);
      return {code,step,sheet,index,state:state(page),similar:()=>cards[book.similar(index)]};
    });
    for(const [i,sheet] of sheets.entries())store(section,{
      name:sheet.name,entries:cards.filter(c=>c.sheet===i)
    });
    units.push(section);
  }
  const cards=[...local.keys()];
  for(const [i,circuit] of circuits.entries()){
    for(let sheet=0;sheet<3;sheet++){
      const entries=turn(circuit,sheet).map(idea=>cards.find(c=>c.sheet===sheet&&c.step.idea===idea));
      store(combos[i],{name:"Runde "+(i+1)+" · Blatt "+(sheet+1),entries});
    }
  }
  if(new Set(combos.flatMap(group=>group.sets.flatMap(s=>s.entries))).size!==cards.length)
    throw Error("In den gemischten Runden fehlt eine Aufgabe.");
  const url=(group,sheet,index)=>group.id+"/"+(sheet+1)+"/"+(index+1);
  function open(raw){
    const [key,back,extra]=raw.split("~");
    const item=route.get(key),parent=route.get(back);
    if(!item||extra!==undefined||back!==undefined&&(!parent||parent.card.step.idea!==item.card.step.idea||parent.card===item.card))return;
    return {...item,back};
  }
  const detour=item=>{
    const alt=item.card.similar();
    if(!item.back&&alt)return local.get(alt).hash+"~"+item.hash;
  };
  return {cards,units,combos,open,detour,url};
}
