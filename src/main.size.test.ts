// main.ts soll schrumpfen (Roadmap, Technik): diese Grenze sinkt mit jeder Scheibe und steigt nie. Wer an ihr hängt,
// zieht etwas in ein eigenes Modul.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const LIMIT = 2777;

describe('main.ts', () => {
  it(`hat höchstens ${LIMIT} Zeilen`, () => {
    const lines = readFileSync(new URL('./main.ts', import.meta.url), 'utf8').split('\n').length - 1;
    expect(lines).toBeLessThanOrEqual(LIMIT);
  });
});
