// The Funniest One-Line Out-of-Office Auto-Reply
// A single away-message line, at most 200 characters, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "Out of office until Monday. If it's urgent, contact my manager: she approved this leave in writing, so she has legally adopted your problem.";

// Why this line works, beat by beat:
// - It opens exactly like a real auto-reply. "Out of office
//   until Monday" is the boilerplate every sender has read a
//   thousand times, so the reader relaxes into the format
//   and the turn lands harder for arriving inside it.
// - "If it's urgent, contact my manager" is also standard
//   away-message plumbing. Nothing so far signals a joke,
//   which is the timing trick: the setup is camouflaged as
//   ordinary office procedure.
// - The colon is the hinge. What follows pretends to be the
//   justification for the referral, and it is: she approved
//   the leave. But "in writing" quietly upgrades a routine
//   approval into documentary evidence, like a contract.
// - "Legally adopted your problem" is the punchline, and it
//   works because it applies two systems at once: the legal
//   language of signed approvals and the family language of
//   adoption. The problem is no longer assigned or escalated,
//   the usual office verbs. It has been taken in, permanently,
//   with paperwork. Nobody can give it back.
// - It is also a small act of revenge everyone recognises:
//   the manager who signed the form inherits the inbox. The
//   writer is not lazy, just contractually elsewhere.
// - The line ends on its strongest word, "problem", with no
//   sign-off trailing after it. At 140 of 200 characters it
//   stays tight enough to read in one breath, which is all
//   an auto-reply ever gets.

const cap = 200;
if (entry !== entry.trim()) {
  throw new Error('Entry must not be padded with whitespace');
}
const cues = ['Out of office until Monday', 'contact my manager', 'in writing', 'legally adopted your problem'];
for (const cue of cues) {
  if (!entry.includes(cue)) {
    throw new Error(`Entry is missing its cue: ${cue}`);
  }
}
if (entry.includes('\n')) {
  throw new Error('Entry must stay on one line');
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap} cap`);
}
// Revision after running the entry: guard the two formatting
// faults a mail client would actually show a sender — doubled
// spaces from an edit, and a missing final full stop that makes
// the away message look accidentally truncated.
if (entry.includes('  ')) {
  throw new Error('Entry must not contain doubled spaces');
}
if (!entry.endsWith('.')) {
  throw new Error('Entry must end with a full stop');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
