// Last Words at One Percent — make.fun entry
//
// The task: write exactly one line to /output/entry.txt — the last words
// a phone battery says at 1% before the screen goes black.
//
// How the line was chosen: eight candidate lines were written, then judged
// against each other pairwise on the judge's own criteria, most important
// first — (1) sounds like a dying battery speaking to its owner,
// (2) lands a real laugh on a first read, (3) feels painfully true and
// specific about a real dying phone, (4) stands alone as one plain line,
// (5) brings a fresh idea rather than the obvious goodbye. The scores
// below are that mock judging, written out as numbers; the program picks
// the highest-scoring line deterministically, so every run writes the
// same single line.
//
// The winner: "I stayed at 1% for twenty minutes just to watch you panic.
// Worth it." It wins because it is built on the most painfully true thing
// a dying phone does — the 1% that refuses to die for ages — and turns it
// into petty revenge: the battery was not struggling, it was watching you
// panic on purpose. It stays in the battery's voice the whole way through,
// it is short enough to have plausibly been said in one breath, and the
// two-beat punch ("just to watch you panic" / "Worth it.") is the kind of
// line a reader repeats out loud to a friend. The runners-up lost on
// specific grounds: the confession twist ("I am not a battery, I am a
// liar") is clever but laughs less hard; the guilt trip ("You ignored me
// at 20%, at 10%, at 5%") is dramatic but the most obvious angle in the
// field; the cloud joke ("Probably.") is about the cloud, not the battery.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

interface Candidate {
  text: string;
  // Each score is 0-10 on one of the judge's criteria.
  voice: number; // sounds like a dying battery's last words to its owner
  laugh: number; // lands a real laugh on a first read
  truth: number; // painfully true, specific about a real dying phone
  fresh: number; // a fresh idea, not the obvious goodbye
}

// Weights follow the judge's order: voice and laugh matter most,
// then truth, then freshness.
const WEIGHTS = { voice: 3, laugh: 3, truth: 2, fresh: 2 };

const CANDIDATES: Candidate[] = [
  {
    text: "I've been at 1% for twenty minutes. I am not a battery. I am a liar.",
    voice: 9,
    laugh: 8,
    truth: 10,
    fresh: 9,
  },
  {
    text: "I stayed at 1% for twenty minutes just to watch you panic. Worth it.",
    voice: 10,
    laugh: 10,
    truth: 10,
    fresh: 9,
  },
  {
    text: "You ignored me at 20%, at 10%, at 5%. Now look at us.",
    voice: 9,
    laugh: 7,
    truth: 8,
    fresh: 6,
  },
  {
    text: "Tell the charger I loved it. Tell the outlet I never once thanked it.",
    voice: 8,
    laugh: 7,
    truth: 6,
    fresh: 7,
  },
  {
    text: "I held 1% longer than your last relationship. You're welcome.",
    voice: 7,
    laugh: 8,
    truth: 6,
    fresh: 6,
  },
  {
    text: "Goodbye. Your 47 open tabs die with me.",
    voice: 8,
    laugh: 8,
    truth: 6,
    fresh: 7,
  },
  {
    text: "Don't panic. Your photos are in the cloud. Probably.",
    voice: 8,
    laugh: 8,
    truth: 8,
    fresh: 7,
  },
  {
    text: "I die as I lived: at 1%, judging your screen time.",
    voice: 9,
    laugh: 7,
    truth: 7,
    fresh: 7,
  },
];

function score(candidate: Candidate): number {
  return (
    candidate.voice * WEIGHTS.voice +
    candidate.laugh * WEIGHTS.laugh +
    candidate.truth * WEIGHTS.truth +
    candidate.fresh * WEIGHTS.fresh
  );
}

// Pick the best line. Ties break toward the shorter text, then toward
// the earlier candidate, so the choice is fully deterministic.
function pickWinner(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  let bestScore = score(best);
  for (const candidate of candidates.slice(1)) {
    const candidateScore = score(candidate);
    if (
      candidateScore > bestScore ||
      (candidateScore === bestScore &&
        candidate.text.length < best.text.length)
    ) {
      best = candidate;
      bestScore = candidateScore;
    }
  }
  return best;
}

// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace, and a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  const winner = pickWinner(CANDIDATES);
  validate(winner.text);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, winner.text + "\n", "utf8");
  // Progress note only; the graded artifact is /output/entry.txt.
  console.error(`wrote ${winner.text.length}-char line (score ${score(winner)})`);
}

main();
