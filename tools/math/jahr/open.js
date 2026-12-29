// Paths are fixed at build time. Never use an address, an answer or a title
// as markup or as a filename. Only assemble the selected work.
export function openShelf(data){
  const n=new DataView(data.buffer,data.byteOffset,data.byteLength).getUint32(0);
  const text=new TextDecoder();
  const [sizes,entries,marked=0]=JSON.parse(text.decode(data.subarray(4,4+n)));
  let tail=4+n+sizes.reduce((sum,size)=>sum+size,0);
  // Don't change the source. Restore the short names once, before slicing.
  const body=new Uint8Array(data.subarray(4+n,tail));
  if(marked>body.length)throw Error("Die Datei ist unvollständig.");
  for(let i=0;i<marked;i++)if(body[i]===1)body[i]=data[tail++];
  if(data.length!==tail)throw Error("Die Datei ist unvollständig.");
  let pos=0;
  const blocks=sizes.map(length=>{
    const start=pos;
    pos+=length;
    return body.subarray(start,pos);
  });
  const parts=new Map(entries);
  function bytes(id){
    const refs=parts.get(id);
    if(!refs)throw Error("Das Werk fehlt in dieser Datei.");
    const size=refs.reduce((sum,i)=>sum+blocks[i].length,0);
    const out=new Uint8Array(size);
    let at=0;
    for(const i of refs){
      out.set(blocks[i],at);
      at+=blocks[i].length;
    }
    return out;
  }
  return {bytes,json:id=>JSON.parse(text.decode(bytes(id)))};
}

export function decode(base64){
  if(typeof Uint8Array.fromBase64==="function")return Uint8Array.fromBase64(base64);
  const raw=atob(base64),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
}

export async function unzip(base64){
  if(typeof DecompressionStream!=="function")throw Error("Bitte öffne die HTML-Datei in einem aktuellen Browser, der gzip entpacken kann.");
  const bytes=decode(base64);
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export async function expand(base64){
  return openShelf(await unzip(base64));
}
