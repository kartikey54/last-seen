#!/bin/bash
# Runs IntelliJ IDEA's own inspections and formatter check on this project from the command line
# and writes a readable summary to docs/idea-inspections.txt. Close IDEA first, then: ./inspect.sh
# The project expects a JDK named "jbr-25" (any JDK 17 or later; File > Project Structure > SDKs).
set -euo pipefail
cd "$(dirname "$0")"
IDEA="${IDEA:-/Applications/IntelliJ IDEA.app/Contents}"
OUT="$PWD/build/inspect"
rm -rf "$OUT" && mkdir -p build docs
[ -d build/engine ] || ./build.sh test

"$IDEA/MacOS/idea" format -s "$PWD/.idea/codeStyles/Project.xml" -r -m "*.kt" -dry engine lab web >build/format.log 2>&1 || true
# From a cold start IDEA can open the project before it has loaded its list of JDKs, so allow a second try.
for _ in 1 2; do
  "$IDEA/MacOS/idea" inspect "$PWD" "$PWD/.idea/inspectionProfiles/Project_Default.xml" "$OUT" -v0 -format json >build/inspect.log 2>&1 || true
  [ -d "$OUT" ] && break
done
[ -d "$OUT" ] || { tail -3 build/inspect.log; exit 1; }

node - "$OUT" >build/inspections.txt <<'JS'
const fs = require("node:fs"), path = require("node:path");
const dir = process.argv[2];
const strip = (s) => (s ?? "").replace(/<[^>]*>/g, "");
let total = 0;
const lines = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith(".") && !f.includes("_aggregate")).sort()) {
  for (const p of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).problems ?? []) {
    if (p.file?.endsWith("docs/idea-inspections.txt")) continue; // its own last report
    total++;
    lines.push(`${p.file ? p.file.split("$PROJECT_DIR$/").pop() + ":" + p.line : "(project)"}  ${path.basename(f, ".json")}  ${strip(p.description)}`);
  }
}
const app = fs.readFileSync("build/format.log", "utf8");
console.log(app.split("\n")[0].replace(" Formatter", ""));
console.log(`Formatter: ${app.match(/(\d+) file\(s\) are well formed/)?.[1]} of ${app.match(/(\d+) file\(s\) checked/)?.[1]} Kotlin files need no changes`);
console.log(`Inspections: ${total} findings left\n`);
console.log(lines.join("\n"));
JS
mv build/inspections.txt docs/idea-inspections.txt
cat docs/idea-inspections.txt
