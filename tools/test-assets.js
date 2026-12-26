// The browser suite uses the real worker. Here we can force the order
// of the replies and simulate a failure while several files are pending.
import assert from "node:assert/strict";
import test from "node:test";

const message = "WKWebView API client did not respond to this postMessage";

async function scene(t) {
  const { asset } = await import("../shared/together/assets.js?" + encodeURIComponent(t.name));
  const reads = [], workers = [];
  globalThis.ascent = {};
  globalThis.fetch = async (file) => {
    reads.push(file);
    throw new Error(message);
  };
  globalThis.Worker = class {
    constructor(url) {
      assert.equal(url, "read-asset.js");
      workers.push(this);
    }
    jobs = [];
    terminate() { this.closed = true; }
    postMessage(job) { this.jobs.push(job); }
    answer(index, data) { this.onmessage({ data: { id: this.jobs[index].id, ...data } }); }
  };
  return { asset, reads, workers };
}

test("ordinary files, missing files and unrelated failures keep their original result", async t => {
  const { asset, workers } = await scene(t);
  const missing = new Response("", { status: 404 });
  globalThis.fetch = async () => missing;
  assert.equal(await asset("hand.bin"), missing);
  const denied = new TypeError("Load failed");
  globalThis.fetch = async () => { throw denied; };
  await assert.rejects(asset("sound/wood.mp3"), error => error === denied);
  assert.equal(workers.length, 0);
});

test("only files inside an Ascent film can use the second reader", async t => {
  const { asset, workers, reads } = await scene(t);
  for (const address of ["https://example.org/a.mp3", "../a.bin", "/a.mp3", "file.js", "a.mp3?path=b"]) {
    await assert.rejects(asset(address), /Expected a file/);
  }
  assert.deepEqual(reads, []);
  delete globalThis.ascent;
  await assert.rejects(asset("hand.bin"), { message });
  assert.equal(workers.length, 0);
});

test("one WebKit error switches the parcel to a single reader, even for simultaneous loads", async t => {
  const { asset, workers, reads } = await scene(t);
  const a = asset("chain.json");
  const b = asset("voice/de/stepOne.mp3");
  await Promise.resolve();
  const c = asset("pizza.bin");
  assert.deepEqual(reads, ["chain.json", "voice/de/stepOne.mp3"]);
  assert.equal(workers.length, 1);
  const [worker] = workers;
  assert.deepEqual(worker.jobs.map(job => job.file), [...reads, "pizza.bin"]);
  worker.answer(1, { bytes: Uint8Array.of(9, 3).buffer, type: "audio/mpeg" });
  worker.answer(2, { error: "Missing file pizza.bin" });
  worker.answer(0, { bytes: new TextEncoder().encode("[42]").buffer, type: "application/json" });
  await assert.rejects(c, /Missing file pizza.bin/);
  assert.deepEqual(await (await a).json(), [42]);
  assert.equal((await b).headers.get("Content-Type"), "audio/mpeg");
  assert.deepEqual(new Uint8Array(await (await b).arrayBuffer()), Uint8Array.of(9, 3));
});

test("a stopped reader releases every pending file and the next read can start again", async t => {
  const { asset, workers } = await scene(t);
  const a = asset("hand.bin");
  const b = asset("person.bin");
  await Promise.resolve();
  workers[0].onerror();
  assert(workers[0].closed);
  await assert.rejects(a, /hand.bin/);
  await assert.rejects(b, /person.bin/);
  const c = asset("shore.mp3");
  await Promise.resolve();
  workers[0].onmessageerror();
  workers[1].answer(0, { bytes: Uint8Array.of(7).buffer, type: "audio/mpeg" });
  assert.equal((await (await c).blob()).size, 1);
});
