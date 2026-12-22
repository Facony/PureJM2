#!/usr/bin/env node
/* Remove unused module dependencies from app modules and remap r(d[n]) indexes. */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "../..");
const REPORT = path.join(__dirname, "reports/deps.json");
const REGISTRY = path.join(ROOT, "project/src3/registry.js");

function compactDeps(deps, used) {
  const keep = deps.filter((_, index) => used.has(index));
  const map = new Map();
  let next = 0;
  for (let index = 0; index < deps.length; index++) {
    if (used.has(index)) map.set(index, next++);
  }
  return { keep, map };
}

function main() {
  const report = JSON.parse(fs.readFileSync(REPORT, "utf8"));
  const entries = report.unusedDeps || [];
  let changedModules = 0;
  let changedRefs = 0;
  let registry = fs.readFileSync(REGISTRY, "utf8");

  for (const entry of entries) {
    const file = path.join(ROOT, entry.file);
    let content = fs.readFileSync(file, "utf8");
    const id = entry.id;
    const regRe = new RegExp(
      `__d\\(${id},\\s*\\[([^\\]]*)\\],\\s*(m\\d+)\\);`
    );
    const regMatch = registry.match(regRe);
    if (!regMatch) throw new Error(`Registry entry not found for ${id}`);
    const deps = regMatch[1]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);
    const used = new Set();
    const refRe = /\bd\[(\d+)\]/g;
    let match;
    while ((match = refRe.exec(content))) used.add(Number(match[1]));
    if (used.size === 0) throw new Error(`No deps references found in ${id}`);
    const { keep, map } = compactDeps(deps, used);
    if (keep.length === deps.length) continue;

    content = content.replace(/\bd\[(\d+)\]/g, (full, raw) => {
      const index = Number(raw);
      if (!map.has(index)) throw new Error(`Unmapped d[${index}] in ${id}`);
      const next = map.get(index);
      if (next !== index) changedRefs += 1;
      return `d[${next}]`;
    });
    const headerDeps = `* deps: [${keep.join(",")}]`;
    content = content.replace(/\*\s*deps:\s*\[[^\]]*\]/, headerDeps);
    fs.writeFileSync(file, content);

    registry = registry.replace(
      regRe,
      `__d(${id}, [${keep.join(",")}], ${regMatch[2]});`
    );
    changedModules += 1;
  }

  fs.writeFileSync(REGISTRY, registry);
  console.log(
    JSON.stringify({ changedModules, changedRefs }, null, 2)
  );
}

main();