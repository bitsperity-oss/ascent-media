import {gzipSync,gunzipSync} from "node:zlib";
import {strict as assert} from "node:assert";
import {openShelf} from "./open.js";

// Prefer a line ending after 128 bytes. Bound the scan even for binary
// fonts and long embedded assets. Work on bytes, not on Unicode strings.
function slices(bytes,put){
  const b=Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const refs=[];
  for(let start=0,end;start<b.length;start=end){
    end=Math.min(start+2048,b.length);
    for(let i=start+127;i<end;i++){
      if(b[i]===10){end=i+1;break;}
    }
    refs.push(put(b.subarray(start,end)));
  }
  return refs;
}

// Nearby copies of a drawing routine often differ only in identifiers.
// Use their shape to order nearby blocks inside the gzip window. Two
// different byte strings must NEVER share a block merely for looking alike.
function shape(key){
  return key.replace(/[a-zA-Z_$][a-zA-Z0-9_$]*/g,"_").slice(0,240);
}
export function archive(entries){
  const dictionary=new Map(),recipes=[];
  function put(bytes){
    // Buffer latin1 is a one-to-one mapping for all 256 possible bytes.
    const key=bytes.toString("latin1");
    let block=dictionary.get(key);
    if(!block){
      block={bytes,shape:shape(key)};
      dictionary.set(key,block);
    }
    return block;
  }
  for(const [id,bytes] of entries)recipes.push([id,slices(bytes,put)]);
  const sorted=[...dictionary.values()].sort((a,b)=>a.shape<b.shape?-1:a.shape>b.shape?1:0);
  const blocks=sorted.map((block,i)=>{
    block.index=i;
    return block.bytes;
  });
  const paths=recipes.map(([id,refs])=>[id,refs.map(b=>b.index)]);
  const header=Buffer.from(JSON.stringify([blocks.map(b=>b.length),paths]));
  const prefix=Buffer.alloc(4);
  prefix.writeUInt32BE(header.length);
  const packed=gzipSync(Buffer.concat([prefix,header,...blocks]),{level:9});
  // Exercise the same reader as the actual browser on every export.
  const copy=openShelf(gunzipSync(packed));
  for(const [id,bytes] of entries)assert(Buffer.from(bytes).equals(copy.bytes(id)),id);
  return packed;
}
