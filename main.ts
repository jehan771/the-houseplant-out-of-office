import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant Out-of-Office — one line, 116 characters, written as the
// office fern's out-of-office auto-reply. The plant's neglect (unwatered
// since March) drives the joke; the punch turns the urgent email itself
// into the water the fern has been waiting for.
const LINE =
  "Out of office: I'm the office fern. No one has watered me since March. If your email is urgent, pour it on my roots.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 120
// characters, not only white space. Fail loudly instead of writing junk.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
