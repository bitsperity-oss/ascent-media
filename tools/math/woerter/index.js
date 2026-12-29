import {fold} from "./term.js";
import {together} from "./6c.js";
import {fractions} from "./6b.js";
import {parts} from "./6d.js";
import {whole} from "./6a.js";
import {decimal} from "./6e.js";
import {signed} from "./6f.js";
import {ratio} from "./6g.js";
import {plane} from "./6h.js";
import {areas} from "./6i.js";
import {solids} from "./6j.js";
import {data} from "./6k.js";
import {rain} from "./6l.js";

export const entries=[...whole,...fractions,...together,...parts,...decimal,...signed,...ratio,...plane,...areas,...solids,...data,...rain];
const names=new Map();
for(const entry of entries){
  for(const name of [entry.title,...entry.other]){
    const key=fold(name);
    if(names.has(key)&&names.get(key)!==entry)throw Error("Mehrdeutiger Unterrichtsbegriff · "+name);
    names.set(key,entry);
  }
}

// Match whole phrases. In particular "Brüche durch ganze Zahlen teilen"
// and "ganze Zahlen durch Brüche teilen" need different examples.
export function lookup(query){
  const key=fold(query);
  const subject=key.replace(/^(?:was (?:bedeutet|sind|ist)|erklare(?: mir)?) /,"");
  return names.get(key)??names.get(subject)??names.get(subject.replace(/^(?:der|die|das|ein|eine) /,""));
}
