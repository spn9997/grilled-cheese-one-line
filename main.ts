// One-line entry for: One-Line Recipe for the Perfect Grilled Cheese Sandwich
// Writes the single judged line to /output/entry.txt (program/v1) and stdout.
import { mkdirSync, writeFileSync } from 'node:fs';
const line = "Mayonnaise the outside of two thick sourdough slices, fill with grated cheddar and mozzarella, fry low and slow 3 minutes a side till deep golden, rest 1 minute, then pull apart for the stretch.";
try { mkdirSync('/output', { recursive: true }); writeFileSync('/output/entry.txt', line + '\n'); } catch {}
process.stdout.write(line + '\n');
