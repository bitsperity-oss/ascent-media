// Ascent has already supplied the whole film. Some iOS browsers ask their
// native app about even a URL for a blob from this parcel. If that reply
// fails, let one worker read the same local files in Ascent.
const noReply = "WKWebView API client did not respond to this postMessage";
let reader, next = 0;
const waiting = new Map();

function openReader() {
  const worker = new Worker("read-asset.js");
  worker.onmessage = ({ data: { id, bytes, type, error } }) => {
    const request = waiting.get(id);
    if (!request) return;
    waiting.delete(id);
    if (error) request.reject(new Error(error));
    else request.resolve(new Response(bytes, { headers: { "Content-Type": type } }));
  };
  worker.onerror = worker.onmessageerror = () => {
    if (worker !== reader) return;
    worker.terminate();
    reader = undefined;
    for (const request of waiting.values()) request.reject(new Error("Could not read " + request.file));
    waiting.clear();
  };
  return worker;
}

export async function asset(file) {
  if (!/^(?:[\w-]+\/)*[\w-]+\.(?:bin|json|mp3)$/.test(file)) throw new Error("Expected a file of this film");
  if (!reader) {
    try {
      return await fetch(file);
    } catch (error) {
      if (!globalThis.ascent || error?.message !== noReply) throw error;
      reader ??= openReader();
    }
  }
  return new Promise((resolve, reject) => {
    const id = ++next;
    reader.postMessage({ id, file });
    waiting.set(id, { file, resolve, reject });
  });
}
