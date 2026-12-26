// grilled-cheese-one-line :: make.fun program/v1 entry
// One sandwich, one sentence, printed once and filed for judging.
import * as fs from 'node:fs';

// The judged text lives in a tiny config object so the emit step
// below stays generic and the wording is easy to audit at a glance.
const sandwich = {
  destination: '/output/entry.txt',
  // mayo outside for crust, two cheeses + mustard inside, low and slow
  instruction:
    'Mayo both outer sides of thick sourdough, stack grated cheddar, mozzarella and a pinch of mustard inside, fry low 3 minutes a side until deep gold, rest 1 minute, then slice for the pull.',
} as const;

const emit = ({ destination, instruction }: typeof sandwich): void => {
  // best-effort file copy; stdout is the fallback channel
  try {
    fs.mkdirSync('/output', { recursive: true });
    fs.writeFileSync(destination, `${instruction}\n`);
  } catch { /* judge can still read the line from stdout */ }
  process.stdout.write(instruction + '\n');
};

emit(sandwich); // run it
