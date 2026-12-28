// File-level dependencies, before tree shaking. Keep the same model in the
// offline browser and the CLI. A diamond or cycle must not double-count a work.
export const entry=id=>"src/"+id+"/main.js";
export const folder="shared/math/";

export function indexImports({files,works},source=work=>entry(work.id)) {
  const users=new Map(Object.keys(files).map(path=>[path,[]]));
  const keys=new Map(works.map(w=>[w.id,source(w)]));
  const titles=new Map(works.map(w=>[keys.get(w.id),w]));
  for(const [path,file] of Object.entries(files)) {
    for(const dependency of file.imports) users.get(dependency).push(path);
  }

  // Walk backwards only once. Each edge points towards the nearest changed
  // file, giving a concrete explanation for every result, including CSS.
  function trace(paths) {
    const next=new Map();
    for(const path of paths){
      if(!users.has(path)) throw new Error("Unbekannte Datei "+path);
      next.set(path,null);
    }
    const matches=new Map();
    for(const path of next.keys()) {
      if(titles.has(path)){
        const route=[];
        for(let p=path;p;p=next.get(p))route.push(p);
        matches.set(titles.get(path),route);
      }
      for(const parent of users.get(path))if(!next.has(parent))next.set(parent,path);
    }
    return works.filter(w=>matches.has(w)).map(work=>({work,route:matches.get(work)}));
  }

  function parts(id) {
    const paths=new Set([keys.get(id)??entry(id)]);
    for(const path of paths)for(const child of files[path].imports)paths.add(child);
    return [...paths].filter(path=>!titles.has(path));
  }
  return {trace,users,parts};
}
