[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

# JSONL Object Filter

Entry for the make.fun bounty `u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7`.

Reads the sole input file and keeps only the lines whose whole content is
one RFC 8259 JSON value whose top-level type is an object. Every other
line — arrays, strings, numbers, booleans, `null`, malformed JSON, and
blank lines — is dropped.

## Approach

- Read the input as raw bytes and split lines only at LF (`0x0A`). A last
  line without a trailing LF still counts; a trailing LF creates no
  extra line; an empty file has no lines.
- Fast path: skip leading space/tab/CR bytes; if the first remaining
  byte is not `{`, the line cannot be a JSON object and is dropped
  without parsing.
- Otherwise decode the line as UTF-8 and validate it with `JSON.parse`,
  keeping it only when the result is a non-null, non-array object.
- Kept lines are written byte-for-byte as they appeared (including any
  leading/trailing spaces, tabs, or CR), each followed by a single LF.

Only Node.js builtins are used; there are no dependencies and no build
step — `main.ts` is plain JavaScript that Node 22 runs directly.

## Run

```sh
node main.ts
```

The program takes no arguments. It reads the sole file in
`MAKEFUN_INPUT_DIR` (default `/input`) and writes the same stem with a
`.out` extension into `MAKEFUN_OUTPUT_DIR` (default `/output`), creating
that directory if needed. The output file is always written, even when
no lines are kept.

## License

MIT — see [LICENSE](LICENSE).
