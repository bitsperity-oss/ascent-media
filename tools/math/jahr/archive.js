import {gzipSync,gunzipSync} from "node:zlib";
import {strict as assert} from "node:assert";
import {openShelf} from "./open.js";

// Rolling boundaries let two independently compiled scenes share identical
// runs of bytes even when their offsets differ. The high bits fall out after
// 32 bytes. A match always compares the entire block, never the rolling sum.
let seed=741;
const gear=Array.from({length:256},()=>seed=(Math.imul(seed,1664525)+1013904223)|0);
export function archive(entries){
  const dictionary=new Map(),blocks=[],recipes=[];
  function put(slice){
    const key=slice.toString("base64");
    if(!dictionary.has(key)){
      dictionary.set(key,blocks.length);
      blocks.push(slice);
    }
    return dictionary.get(key);
  }
  for(const [id,bytes] of entries){
    const b=Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const refs=[];
    let h=0,start=0;
    for(let i=0;i<b.length;i++){
      h=(h<<1)+gear[b[i]]|0;
      const length=i-start+1;
      if(length>=64&&((h&255)===0||length>=1024)){
        refs.push(put(b.subarray(start,i+1)));
        start=i+1;
        h=0;
      }
    }
    if(start<b.length)refs.push(put(b.subarray(start)));
    recipes.push([id,refs]);
  }
  const header=Buffer.from(JSON.stringify([blocks.map(b=>b.length),recipes]));
  const prefix=Buffer.alloc(4);
  prefix.writeUInt32BE(header.length);
  const packed=gzipSync(Buffer.concat([prefix,header,...blocks]),{level:9});
  // Exercise the same reader as the actual browser on every export.
  const copy=openShelf(gunzipSync(packed));
  for(const [id,bytes] of entries)assert(Buffer.from(bytes).equals(copy.bytes(id)),id);
  return packed;
}
