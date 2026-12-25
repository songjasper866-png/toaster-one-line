// The Funniest One-Line Excuse Your Toaster Gave for Burning Your Breakfast
// make.fun bounty u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076
// Winner of anonymized pool (Claude Opus 5.5 candidates + Muse candidates),
// judged pairwise by Codex gpt-5.6-sol against the published judge brief
// (concrete petty grudge, toaster voice, punchline in back half), two rounds.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
// Validations below mirror the gate: one line, 1-160 chars, no padding.
const root = process.cwd();
const sentence = "You bought a second, shinier toaster, then emptied its crumb tray first. So yes, I burned breakfast black; favorites should earn their shine.";
try { readFileSync(join(root, "input", "context.json"), "utf8"); } catch {}
if (sentence.length < 1 || sentence.length > 160) throw new Error(`must be 1-160 chars, got ${sentence.length}`);
if (/[\r\n]/.test(sentence)) throw new Error("must be one line");
if (sentence.trim() !== sentence) throw new Error("must not have leading or trailing whitespace");
if (!sentence.trim()) throw new Error("must not be only whitespace");
if (sentence.includes("  ")) throw new Error("must not contain double spaces");
if (sentence.includes("\t")) throw new Error("must not contain tabs");
mkdirSync(dirname(join(root, "output", "entry.txt")), { recursive: true });
writeFileSync(join(root, "output", "entry.txt"), sentence + "\n", "utf8");
console.log(sentence);
console.log(`${sentence.length} characters`);
