import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

// Use the same local CLI from npm scripts and from a direct invocation of a tool.
const cli = fileURLToPath(import.meta.resolve("@bitsperity/ascent-engine/cli"));

export function runEngine(args, options) {
  return spawn(process.execPath, [cli, ...args], options);
}

export function showWork(folder, options) {
  return runEngine([folder, "--show", "--port", "0"], options);
}
