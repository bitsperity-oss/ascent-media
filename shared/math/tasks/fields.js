import { el } from "../stage/dom.js";

export function fieldView(spec,id,update) {
  const group=el("fieldset",{class:"field"});
  const label=el("legend",{},spec.label);
  const note=el("p",{class:"field-note",id:id+"-note"});
  group.append(label);
  let read,focus;
  if(spec.type==="choice"||spec.type==="multi"){
    const checks=Object.entries(spec.options).map(([v,txt])=>{
      const check=el("input",{type:spec.type==="multi"?"checkbox":"radio",name:id,
        value:v,"aria-describedby":note.id,onchange:()=>update(spec.id)});
      group.append(el("label",{class:"option"},check,el("span",{},txt)));
      return check;
    });
    read=()=>spec.type==="multi" ? checks.filter(c=>c.checked).map(c=>c.value) : checks.find(c=>c.checked)?.value;
    focus=()=>checks[0].focus();
  } else {
    const input=el(spec.type==="open"?"textarea":"input",{
      type:spec.type==="open"?undefined:"text",rows:spec.type==="open"?3:undefined,
      name:id,placeholder:spec.placeholder??"",spellcheck:"false",autocomplete:"off",
      autocapitalize:"off","aria-label":spec.label,"aria-describedby":note.id,
      inputmode:spec.keypad, maxlength:spec.type==="open"?2400:160,
      oninput:()=>update(spec.id)
    });
    const row=el("label",{class:"entry"});
    if(spec.prefix) row.append(el("span",{},spec.prefix));
    row.append(input);
    if(spec.unit) row.append(el("span",{},spec.unit));
    group.append(row);
    read=()=>input.value;
    focus=()=>input.focus();
  }
  group.append(note);
  return {
    node:group,read,focus,
    mark(result) {
      group.dataset.check=result?.state??"";
      note.textContent=result?.message??"";
      for(const field of group.querySelectorAll("input,textarea")) field.setAttribute("aria-invalid",String(!!result && ["syntax","empty","retry"].includes(result.state)));
    }
  };
}
