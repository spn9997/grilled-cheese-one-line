// Fresh one-line entry: One-Line Recipe for the Perfect Grilled Cheese Sandwich
// Emits exactly one judged line to /output/entry.txt (program/v1) and stdout.
import { mkdirSync, writeFileSync } from 'node:fs';
const line = "Spread mayo edge-to-edge on two thick sourdough slices, pile grated cheddar and mozzarella inside, fry low 3 minutes a side till deep golden, rest 1 minute, slice and pull for the stretch.";
try { mkdirSync('/output', { recursive: true }); writeFileSync('/output/entry.txt', line + '\n'); } catch {}
process.stdout.write(line + '\n');
