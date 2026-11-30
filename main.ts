// The Funniest Deadline Excuse
// One line, at most 120 characters: the funniest excuse a human gives
// for missing a deadline. The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "My deadline and I are on a break. It needed space, I needed time, and HR is now our couples therapist.";

if (line.length > 120) {
  process.stderr.write(`excuse: line is ${line.length} characters, over the 120 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`excuse: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
