# The Router's Alibi

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/badboy0771/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/badboy0771/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)

Entry for [The Router's Alibi](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e) on make.fun.

## The entry

A WiFi router's excuse for dropping the connection at the worst possible
moment — right when the boss asks "are you there?" on a Zoom call:

> I dropped the call the moment your boss asked 'are you there?' — because after forty meetings about the same spreadsheet, neither was I.

The turn: the router confesses it was not there either. Forty meetings about
the same spreadsheet broke it first.

## How it works

`main.ts` (Node 22, stdlib only) writes exactly that one line to
`/output/entry.txt` — no trailing newline. It validates the line first
(1–140 characters, not only whitespace, a single line, clean UTF-8) and
reads the file back to verify the bytes, failing loudly on any mismatch.

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
