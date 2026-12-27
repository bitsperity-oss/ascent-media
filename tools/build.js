// Builds every work that has sources. A repository without any is fine, which npm's own way over workspaces is not.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";

const sources = existsSync("src") ? readdirSync("src").filter((name) => existsSync(`src/${name}/package.json`)) : [];
const math = sources.filter(name => /^m(?:\d\d[a-l]|v)\d\d$/.test(name));
if (math.length) {
  // Keep the esbuild service warm instead of starting npm hundreds of times.
  const { bundle } = await import("../shared/math/build.js");
  for (const id of math) await bundle(id);
}
if (sources.length === 0) console.log("No work here needs a build.");
for (const name of sources) {
  if (math.includes(name)) continue;
  console.log(`\nsrc/${name}`);
  if (spawnSync("npm", ["run", "--silent", "build", "--workspace", `src/${name}`], { stdio: "inherit" }).status !== 0) process.exitCode = 1;
}
