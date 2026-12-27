// Set up an authored work. The German public copy is deliberately separate from the teacher's brief.
import { writeFile, access } from "node:fs/promises";
import { descriptor,bundle } from "../../shared/math/build.js";

const [id,summary,description] = process.argv.slice(2);
const about=descriptor(id,summary,description);
const path="src/"+id+"/";
await access(path+"main.js");
const json=obj=>JSON.stringify(obj,null,2)+"\n";
await writeFile(path+"about.json",json(about));
await writeFile(path+"package.json",json({name:id,private:true,type:"module",scripts:{build:"node build.js"}}));
await writeFile(path+"build.js",'import { bundle } from "../../shared/math/build.js";\n\nawait bundle("'+id+'");\n');
await bundle(id,{draft:true});
