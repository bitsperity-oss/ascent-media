import { entry,folder,indexImports } from "./imports.js";

// A virtual file represents just one question in an author's source.
// It never enters the work graph or becomes a publishable work.
export function exampleImports({files,works,primers=[]}){
  const source=w=>w.primer?w.primer.file+"#"+w.id:entry(w.id);
  const paths={...files};
  for(const item of primers){
    paths[source(item)]={imports:item.modules.map(name=>folder+name)};
  }
  const {trace,users}=indexImports({files:paths,works:works.concat(primers)},source);
  return {users,trace(parts){
    return trace(parts).map(({work,route})=>({
      work,route:work.primer?[work.primer.file,...route.slice(1)]:route
    }));
  }};
}
