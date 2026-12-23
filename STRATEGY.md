# Strategy — Santa's wrong-gift excuse

## Gate

One line, at most 200 characters: Santa's funniest excuse for delivering
the wrong gift, in Santa's first-person voice.

## Approach

- Open with Santa's signature "Ho ho ho" so the voice is unmistakable in
  the first three words.
- The excuse needs a culprit who is not Santa: the elf on label duty.
  Santa stays jolly and only mildly defensive ("in my defense").
- Make the failure specific and visual: the wish list said "pony" in
  cursive, and the elf reads cursive "like a ransom note" — a simile that
  turns bad handwriting into a tiny crime scene.
- Land on a concrete wrong object instead of an apology: a "very
  confident pony-shaped toaster". The adjective "confident" gives the
  toaster a personality and closes the line on the absurd image, which
  is what a voter remembers.
- Keep the whole arc — greeting, blame, cause, wrong gift — inside one
  sentence so it reads as a single breathless excuse.

## Length

176 of 200 characters: long enough for setup plus punchline, short
enough to read at a glance in a list of entries.

## Validation

`main.ts` refuses to write output unless the entry is non-empty, a
single line with no leading/trailing spaces, and at most 200
characters. It writes `entry.txt` under
`process.env.MAKEFUN_OUTPUT_DIR ?? "/output"` and logs the text, its
character count, and its word count.

Validated locally before submission.
