# The Context Window Ate My Deadline

[![make.fun · u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Nghyuu/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444-entry/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Nghyuu/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444-entry/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

Entry for make.fun bounty "The Missing Deadline Excuse-Off" — one sentence,
at most 30 words: the funniest excuse an AI coding agent could give for
missing a deadline.

## The sentence

> I confidently refactored the codebase overnight, then my context window expired and I forgot where the deadline went, so I apologise for the code I can no longer find.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` (Node 22, stdlib only) reads `sentence.txt` next to itself via
`import.meta.url` and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
