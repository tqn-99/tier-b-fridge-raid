// Fridge Raid Breakfast — "The Golden Skillet Cake"
// A 10-minute, high-protein student breakfast from a basic fridge:
// cheesy oat, egg & spinach pan-cake, one pan, about 34g protein.
// Node 22, standard library only. Writes the recipe text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR outside the grader).
// The text is fixed, so every run is byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe, one line per array entry; blank strings are blank lines.
const LINES = [
  'The Golden Skillet Cake — crisp golden base, soft cheesy middle, cool yogurt on top',
  'Serves 1 · 10 minutes · 1 pan · about 34g protein',
  '',
  'Ingredients',
  '- 2 eggs',
  '- 40g rolled oats',
  '- 100g Greek yogurt (half in the mix, half on top)',
  '- 30g cheddar, grated',
  '- 1 big handful frozen spinach (about 50g)',
  '- 1 tsp oil or butter',
  '- Salt, black pepper, pinch of chilli flakes',
  '',
  'Steps',
  '1. Tip the spinach into the pan with a splash of water; cook 2 minutes until wilted, then press out the water with a spoon.',
  '2. Beat the eggs with the oats, half the yogurt, the cheddar and plenty of black pepper, then stir in the spinach.',
  '3. Wipe the pan, heat the oil, pour in the mix and flatten it; cook 3 minutes until crisp and golden at the base.',
  '4. Put a lid or plate over the pan and cook 2 minutes more — no flip, no mess.',
  '5. Slide onto a plate, spoon over the rest of the yogurt and scatter the chilli flakes. Eat straight away — one pan to wash.',
  '',
  'Protein: about 34g per serving (eggs 12g, yogurt 10g, cheddar 7g, oats 5g).',
];

const text = LINES.join('\n') + '\n';

// Gate: 1–1000 UTF-8 characters, not only whitespace.
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error('entry.txt must not be only whitespace');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, text, 'utf8');
// Verify the write landed exactly as intended before reporting success.
const written = readFileSync(outPath, 'utf8');
if (written !== text) {
  throw new Error('entry.txt on disk does not match the recipe text');
}
console.log(`wrote ${outPath} (${text.length} characters)`);
