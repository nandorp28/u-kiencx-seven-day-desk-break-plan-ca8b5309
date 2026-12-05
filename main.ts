import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Seven-Day Desk-Break Plan — the entry text, one line per day plus a
// shared breathing reset. 972 characters, no trailing newline, so the
// artifact is byte-identical to the text that won the duel table.
const LINES = [
  "7-Day Desk-Break Plan: 4 min/day, seated, no equipment, 10:30 daily. Move slowly; stop if it hurts.",
  "D1 Mon: chin tucks x10 (5s); shoulder rolls x10 back; far gaze 20s, blink x10; sit tall, feet flat; breathe x4.",
  "D2 Tue: neck bends x5/side (10s); arm circles x10/way; far gaze 20s, blink x10; shoulders down, chin level; breathe x4.",
  "D3 Wed: seated twists x5/side (10s); wrist circles x10/way; far gaze 20s, blink x10; sit tall, legs uncrossed; breathe x4.",
  "D4 Thu: shrugs x10 (hold 5s); chest opener, hands clasped, 15s; far gaze 20s, blink x10; elbows 90, screen eye-level; breathe x4.",
  "D5 Fri: cat-cow x8; ankle circles x10/foot; far gaze 20s, blink x10; sit tall, feet flat; breathe x4.",
  "D6 Sat: calf raises x10 (hold desk); neck rolls x5/way; far gaze 20s, blink x10; stand tall, shoulders back; breathe x4.",
  "D7 Sun: tucks x5, rolls x5, twists x5/side; far gaze 20s, blink x10; sit tall, feet flat; breathe x4.",
  "Breathing reset, every day: in 4, out 6, x4. Repeat next week.",
];

const ENTRY = LINES.join("\n");

// The gate: UTF-8 text, 1-1000 characters, not only whitespace. Fail loudly
// instead of writing an entry the judge would never see.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside the 1-1000 gate`);
}

// The program's only output is $MAKEFUN_OUTPUT_DIR (default /output).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
