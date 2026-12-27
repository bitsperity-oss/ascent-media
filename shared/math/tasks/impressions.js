import { el,button } from "../stage/dom.js";

// Let any drawing instrument keep a small set of immutable numerical
// snapshots. Expose them to both canvas and accessible text through the record.
export function impressions(widget,{initial,keep="Umriss merken",remove="Letzten lösen",limit=3}){
  if(!Number.isSafeInteger(limit)||limit<1)throw RangeError("Anzahl der Spuren prüfen");
  const keys=Object.keys(initial);
  return args=>{
    const {container,record,update}=args;
    const past=()=>record.values.impressions??[];
    const current=()=>Object.fromEntries(keys.map(k=>[k,record.values[k]??initial[k]]));
    const actions=el("div",{style:"display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 12px"});
    const capture=button(keep,()=>commit([...past(),current()].slice(-limit)),"plus");
    const undo=button(remove,()=>commit(past().slice(0,-1)),"undo");
    const count=el("output",{"aria-live":"polite"});
    function sync(){
      const now=current();
      capture.disabled=past().some(item=>keys.every(key=>Object.is(item[key],now[key])));
      undo.disabled=!past().length;
      count.textContent=past().length+" / "+limit;
    }
    function commit(items){update("impressions",items);sync();view.request();}
    const view=widget({...args,update:(...values)=>{update(...values);sync();}});
    actions.append(capture,undo,count);container.append(actions);sync();
    return view;
  };
}
