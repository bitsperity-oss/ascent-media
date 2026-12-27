import "./branching.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { chanceTree } from "../view/chance-tree.js";
import { label } from "../view/draw.js";
import { polynomial } from "../core/expression.js";
import { Fraction } from "../core/numbers.js";

// The drawing uses only the submitted edges, even when a branch is
// incorrect. Recompute descendant weights when the first edge is edited.
export function branching(tree,{names,key="edges",paper="tide",explain}){
  const paths=tree.nodes.filter(n=>n.path.length);
  const id=node=>node.path.join("");
  const name=path=>[...path].map(q=>names[q]).join(" → ");
  const amount=raw=>polynomial(raw)[0];
  const validate=values=>{
    const edges=values[key]??{};
    for(const n of paths){
      const k=id(n);
      if(!edges[k])return "Eine Verzweigung fehlt noch. Prüfe "+(k.length===1?"den Start.":"die Möglichkeiten nach "+names[k[0]]+".");
      if(!amount(edges[k]).equals(n.chance))return "Prüfe den Ast "+name(k)+". "+(explain?.(n)??"Welche Anzahlen liegen dort vor?");
    }
    const extra=Object.keys(edges).find(k=>!paths.some(q=>id(q)===k));
    if(extra)return "Der Weg "+name(extra)+" ist unmöglich. Entferne den letzten Ast.";
  };
  const widget=({container,record,update})=>{
    const select=(title,options)=>el("select",{"aria-label":title},...Object.entries(options).map(([v,s])=>el("option",{value:v},s)));
    const from=select("Von",{"":"Start",...Object.fromEntries(tree.kinds.map(k=>[k,"Nach "+names[k]]))});
    const to=select("Farbe",names);
    const input=el("input",{"aria-label":"Astwahrscheinlichkeit",type:"text",maxlength:30,autocomplete:"off",placeholder:"Bruch"});
    const note=el("p",{role:"status"});
    const canvas=el("canvas",{role:"img"});
    const edges={...record.values[key]};
    const code=()=>from.value+to.value;
    const load=()=>{input.value=edges[code()]??"";remove.disabled=!edges[code()];};
    function commit(message){
      update(key,{...edges});
      load();
      note.textContent=message;
      view.request();
    }
    const draw=button("Ast zeichnen",()=>{
      const k=code();
      if(from.value&&!edges[from.value]){
        note.textContent="Zeichne zuerst den Ast vom Start zu "+names[from.value]+".";
        return;
      }
      let value;
      try{value=amount(input.value);}
      catch(error){note.textContent=error.message;return;}
      if(value.n<=0n||value.n>value.d){note.textContent="Für einen möglichen Ast muss die Chance größer als 0 und höchstens 1 sein.";return;}
      edges[k]=value.toString();
      const next=[...tree.kinds,...tree.kinds.flatMap(a=>tree.kinds.map(b=>a+b))].find(s=>!edges[s]&&(!s.slice(0,-1)||edges[s.slice(0,-1)]));
      if(next){from.value=next.slice(0,-1);to.value=next.at(-1);}
      commit(name(k)+" mit "+edges[k]+" gezeichnet.");
    },"plus","primary");
    const remove=button("Entfernen",()=>{
      const k=code();
      for(const path in edges)if(path.startsWith(k))delete edges[path];
      commit(name(k)+" entfernt.");
    });
    input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();draw.click();}};
    from.onchange=to.onchange=load;
    const wrap=(s,node)=>el("label",{},s,node);
    container.append(canvas,el("div",{class:"branch-tools"},el("div",{},wrap("Von",from),wrap("Farbe",to),wrap("Chance",input)),
      el("div",{},draw,remove),note));
    function paint({ctx,p}){
      const nodes=[];
      function grow(path,mass){
        const node={path,mass,branches:[]};
        nodes.push(node);
        if(path.length<2)for(const k of tree.kinds){
          const next=[...path,k],raw=edges[next.join("")];
          if(raw)node.branches.push(grow(next,mass.mul(amount(raw))));
        }
        return node;
      }
      const root=grow([],new Fraction(1));
      const model={...tree,root,nodes};
      chanceTree(ctx,p,model,{text:n=>edges[id(n)],totals:0,columns:[63,363,670],unit:29});
      if(!Object.keys(edges).length){
        label(ctx,"1. Zug",352,155,{color:p.ink,size:30});
        label(ctx,"2. Zug",638,155,{color:p.ink,size:30});
        label(ctx,"Start",61,269,{color:p.ink,size:29});
      }
      canvas.setAttribute("aria-label","Dein Baum. "+Object.entries(edges).map(([k,v])=>name(k)+" mit "+v).join(". "));
    }
    const view=picture(canvas,()=>({paint,paper}));
    load();
    return view;
  };
  return {widget,validate};
}
