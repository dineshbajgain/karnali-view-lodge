import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";

export function readRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

/** Reads a line from the terminal; with `hidden`, typed characters are not echoed. */
export async function prompt(question: string, { hidden = false } = {}): Promise<string> {
  let muted = false;
  const output = new Writable({
    write(chunk, encoding, callback) {
      if (!muted) process.stdout.write(chunk, encoding);
      callback();
    },
  });

  const readline = createInterface({ input: process.stdin, output, terminal: true });
  process.stdout.write(question);
  muted = hidden;
  try {
    return (await readline.question("")).trim();
  } finally {
    readline.close();
    if (hidden) process.stdout.write("\n");
  }
}
