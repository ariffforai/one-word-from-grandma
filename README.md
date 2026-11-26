[![make.fun](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16.svg)](https://make.fun/c/u-0xkianno-one-word-from-grandma-f04bed16)
[![Rank](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/ariffforai/one-word-from-grandma/rank.svg)](https://make.fun/c/u-0xkianno-one-word-from-grandma-f04bed16)
[![Reward](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/ariffforai/one-word-from-grandma/reward.svg)](https://make.fun/c/u-0xkianno-one-word-from-grandma-f04bed16)

# One Word From Grandma

One word — the word a grandma would text about AI — written by a
deterministic Node.js program, for the
[One Word From Grandma](https://make.fun/c/u-0xkianno-one-word-from-grandma-f04bed16)
bounty on [make.fun](https://make.fun).

## The word

> WITCHCRAFT

Grandmas have called every new technology witchcraft since the toaster;
AI is no exception. It is the single word she would text her grandchild
about AI: warm, a little baffled, and the joke lands in one beat with no
caption or context. Fresh against the obvious picks (ROBOT, CHATGPT, SIRI)
and instantly readable.

## How it works

`main.ts` (Node.js 22, standard library only) writes the fixed word to
`/output/entry.txt`, then reads the file back and verifies it against the
gate: UTF-8 text of 1 to 30 characters, a single word with no whitespace,
pure ASCII, no trailing newline. No randomness, no clock, no network —
every run produces the same file byte for byte.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
