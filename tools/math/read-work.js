import {readFile,readdir} from "node:fs/promises";
import {relative,join,sep} from "node:path";
import {pack,isWorkFile} from "@bitsperity/ascent-engine";

// Both local editions use the same SDK packer. Directory order varies by
// filesystem, so read in lexical order for byte-for-byte repeatable output.
export async function readWork(dir){
  const files=new Map();
  const entries=await readdir(dir,{recursive:true,withFileTypes:true});
  const paths=entries.filter(entry=>entry.isFile()).map(entry=>
    relative(dir,join(entry.parentPath,entry.name)).split(sep).join("/")
  ).filter(isWorkFile).sort();
  for(const path of paths)files.set(path,await readFile(join(dir,path)));
  const packed=await pack(files);
  if(packed.notes.length)throw Error(packed.notes.join("\n"));
  return packed;
}
