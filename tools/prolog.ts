/**
 * Starts SWI-Prolog with the Scotland Yard moves loaded. Run it with `node prolog.ts`.
 * It uses the WebAssembly build from npm, so SWI-Prolog doesn't have to be installed.
 */
import { readdirSync, readFileSync, writeSync } from "node:fs";
import SWIPL from "swipl-wasm";

const project = new URL("../", import.meta.url);

/** Passes Prolog's output on byte by byte. By default it would only appear after a full line, so without the prompt. */
const writeTo = (fd: number) => (byte: number | null) => {
  if (byte !== null) writeSync(fd, Uint8Array.of(byte));
};

/** A separate constant because the package's types don't list `stdout` and `stderr`, though it supports them. */
const options = {
  arguments: ["-q"],
  stdout: writeTo(1),
  stderr: writeTo(2),
  onExit: (code: number) => process.exit(code),
};
const swipl = await SWIPL(options);

// Prolog only sees its own in-memory file system, so it gets a copy of the project's Prolog files.
for (const name of readdirSync(project).filter((name) => name.endsWith(".pl"))) {
  swipl.FS.writeFile(name, readFileSync(new URL(name, project)));
}

swipl.prolog.query("use_module('scotland-yard-moves.pl')").once();
// Prolog only prints loading errors and carries on, so stop here if there were any or if there are no moves.
swipl.prolog.query("catch((statistics(errors, 0), scotlandYardMove(_, _, _)), _, fail) -> true ; halt(1)").once();

console.log("Scotland Yard moves are loaded. Example: scotlandYardMoveBi(13, To, Using).");
console.log("After an answer: ; and Enter for the next one, Enter alone to stop. Leave with halt.\n");
swipl.prolog.query("prolog").once();
