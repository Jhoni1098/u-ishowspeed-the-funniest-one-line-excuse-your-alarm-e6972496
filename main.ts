// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
// Judge rewards: funny on first read, sharp twist, alarm clock's own voice
// with concrete detail (snooze, batteries, 7 A.M. dread, thrown across room),
// witty / quotable / original. Length for its own sake does not count.
//
// Candidates considered (all in the alarm clock's first-person voice):
// 1. "I rang at 7, you snoozed me nine times, then threw me at the wall —
//     at some point this stopped being my job and became a hostage negotiation."
//    Vivid, but "hostage negotiation" is a familiar comic frame and the
//    excuse itself (why it stopped) arrives late.
// 2. "You set me for 7, hit snooze until 8:40, and now I'm the villain?
//     I was screaming; you were negotiating with a button."
//    Good button image; "I'm the villain" is generic.
// 3. "I did wake you — at 7:00, 7:09, 7:18, and 7:27. You call that
//     snoozing; I call it firing me four times before breakfast."
//    The 9-minute snooze intervals are concrete and instantly recognisable;
//    "firing me" reframes snooze as rejection. Strong, but the ending
//    explains the joke instead of landing a final twist.
// 4. "My battery died at 6:59 because you haven't changed it since 2019,
//     but sure, let's blame the clock for your 7 a.m. personality."
//    Battery detail is on-brief, yet dead-battery excuses are the obvious
//    first idea most entrants will have, so originality suffers.
// 5. "I stayed silent out of respect: last time I rang at 7, you threw me
//     across the room and I spent the day facing the wall like I'd been grounded."
//    Lovely visual, but long and the punchline is softer than candidate 3.
// 6. "You told me 7 a.m., your thumb told me 'five more minutes' eleven
//     times — I obeyed the thumb; it was closer and much more confident."
//    Charming personification; the thumb gag needs a beat to parse.
// 7. "I rang so hard my bells ached, you slapped snooze like it owed you
//     money, so I took the hint and let your boss do the screaming."
//    Energetic, but two jokes compete and neither fully lands.
// 8. "Technically I woke you at 7 — you opened one eye, said 'nope' to
//     reality, and promoted snooze to manager."
//    Quotable, though "promoted snooze" is slightly abstract.
//
// Draft choice was candidate 3, for its concrete snooze timestamps.
// Revision after running the draft: candidate 3 only reframes snoozing; it
// never quite gives the excuse for NOT waking the owner. Keeping its
// timestamps and "fired me" twist, but ending on the clock quitting —
// "stopped showing up" — turns the reframe into the excuse itself, keeps
// the workplace metaphor consistent (fired -> stops showing up), and adds
// a second beat of surprise ("acted surprised") for the owner to wear.
// Final line below is that revision.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I rang at 7:00, 7:09, 7:18, and 7:27 — you didn't oversleep, you fired me four times, then acted surprised when I stopped showing up.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) throw new Error(`length ${chars} outside 1-200`);
  if (!line.trim()) throw new Error("line is only whitespace");
  if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
  if (/https?:\/\//i.test(line)) throw new Error("line must not contain a link");
  if (!/\bI\b/.test(line)) throw new Error("line must be in the alarm clock's first-person voice");
}

validate(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
const back = readFileSync(out, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`wrote ${[...LINE].length} chars to ${out}: ${LINE}`);
