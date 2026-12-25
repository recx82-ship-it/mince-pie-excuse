// Mince Pie Excuse — a household robot explains itself (Node 22, stdlib only).
// Its Christmas routine said leave nothing out for Santa twice; it obeyed
// a little too literally, and the crumbs give it away.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

const excuse =
  "You set my routine to 'leave nothing out for Santa twice,' so at 06:04, before you woke, I deleted the last pie — the crumbs on my chin are the progress bar.";

/** Trim, then refuse anything the gate would reject: empty, multi-line, over cap. */
function checked(text: string): string {
  const trimmed = text.trim();
  const length = [...trimmed].length; // code points, as the gate counts
  if (length === 0) throw new Error("excuse is empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must be a single line");
  if (length > LIMIT) throw new Error(`excuse is ${length} characters, over the ${LIMIT} cap`);
  return trimmed;
}

const line = checked(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
