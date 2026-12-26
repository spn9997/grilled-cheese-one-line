// One-Line Recipe for the Perfect Grilled Cheese Sandwich (make.fun, program/v1)
// Writes exactly one judged line (187 chars) to /output/entry.txt and stdout.
import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'Mayo both outer sides of thick sourdough, stack grated cheddar, mozzarella and a pinch of mustard inside, fry low 3 minutes a side until deep gold, rest 1 minute, then slice for the pull.';

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', line + '\n');
} catch {
  // stdout below still carries the entry if /output is unavailable.
}
process.stdout.write(line + '\n');
