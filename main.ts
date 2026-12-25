// JSONL object filter: keep lines that are a single RFC 8259 JSON object.
// Original line bytes (including surrounding space/tab/CR) are preserved.
import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const entries = fs.readdirSync(inputDir, { withFileTypes: true })
  .filter((e) => e.isFile())
  .map((e) => e.name)
  .sort();

fs.mkdirSync(outputDir, { recursive: true });

if (entries.length === 0) {
  process.exit(0);
}

const name = entries[0];
const stem = name.endsWith(".in") ? name.slice(0, -3) : path.parse(name).name;
const data = fs.readFileSync(path.join(inputDir, name));

const LF = 0x0a;
const kept = [];
let start = 0;

function consider(line) {
  // Find first byte that is not space / tab / CR.
  let i = 0;
  while (i < line.length && (line[i] === 0x20 || line[i] === 0x09 || line[i] === 0x0d)) {
    i++;
  }
  if (i >= line.length || line[i] !== 0x7b) {
    return;
  }
  let value;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return;
  }
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    kept.push(line, Buffer.from([LF]));
  }
}

for (let i = 0; i < data.length; i++) {
  if (data[i] === LF) {
    consider(data.subarray(start, i));
    start = i + 1;
  }
}
if (start < data.length) {
  consider(data.subarray(start));
}

fs.writeFileSync(path.join(outputDir, stem + ".out"), Buffer.concat(kept));
