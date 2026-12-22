#!/usr/bin/env node
/* Analyze module dependency graph built from project/src3/registry.js. */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "../..");
const SRC_ROOTS = ["project/src3/app", "project/src3/react", "project/src3/react-native", "project/src3/vendor", "project/src3/babel-helpers"];
const REGISTRY = path.join(ROOT, "project/src3/registry.js");
const ENTRY_IDS = [89, 0];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".js")) out.push(full);
  }
  return out;
}

function rel(file) {
  return path.relative(ROOT, file).replace(/\\/g, "/");
}

function parseRegistry() {
  const content = fs.readFileSync(REGISTRY, "utf8");
  const importMap = {};
  const importRe = /^import\s+(m\d+)\s+from\s+["']([^"']+)["'];?/gm;
  let match;
  while ((match = importRe.exec(content))) {
    importMap[match[1]] = match[2].replace(/^\.\//, "project/src3/");
  }
  const registrations = {};
  const regRe = /__d\((\d+),\s*\[([^\]]*)\],\s*(m\d+)\);/g;
  while ((match = regRe.exec(content))) {
    const id = Number(match[1]);
    const deps = match[2]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);
    registrations[id] = {
      id,
      deps,
      factory: match[3],
      file: importMap[match[3]] || null,
    };
  }
  return { registrations, importMap };
}

function parseHeaderDeps(file) {
  if (!fs.existsSync(file)) return null;
  const content = fs.readFileSync(file, "utf8");
  const idMatch = content.match(/\*\s*module\s+(\d+)/);
  const depsMatch = content.match(/\*\s*deps:\s*\[([^\]]*)\]/);
  if (!idMatch && !depsMatch) return null;
  return {
    id: idMatch ? Number(idMatch[1]) : null,
    deps: depsMatch
      ? depsMatch[1]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map(Number)
      : null,
  };
}

function parseInlineDepsUsage(file) {
  if (!fs.existsSync(file)) return null;
  const content = fs.readFileSync(file, "utf8");
  const used = new Set();
  const re = /\bd\[(\d+)\]/g;
  let match;
  while ((match = re.exec(content))) used.add(Number(match[1]));
  return used;
}

function tarjan(nodes, edges) {
  let index = 0;
  const stack = [];
  const onStack = new Set();
  const indices = new Map();
  const low = new Map();
  const components = [];

  function strongConnect(v) {
    indices.set(v, index);
    low.set(v, index);
    index += 1;
    stack.push(v);
    onStack.add(v);
    for (const w of edges.get(v) || []) {
      if (!indices.has(w)) {
        strongConnect(w);
        low.set(v, Math.min(low.get(v), low.get(w)));
      } else if (onStack.has(w)) {
        low.set(v, Math.min(low.get(v), indices.get(w)));
      }
    }
    if (low.get(v) === indices.get(v)) {
      const comp = [];
      let w;
      do {
        w = stack.pop();
        onStack.delete(w);
        comp.push(w);
      } while (w !== v);
      if (comp.length > 1 || (edges.get(v) || []).includes(v)) {
        components.push(comp.sort((a, b) => a - b));
      }
    }
  }

  for (const node of nodes) {
    if (!indices.has(node)) strongConnect(node);
  }
  return components;
}

function main() {
  const jsonArgIndex = process.argv.indexOf("--json");
  const jsonOut =
    jsonArgIndex !== -1 && process.argv[jsonArgIndex + 1]
      ? path.resolve(process.argv[jsonArgIndex + 1])
      : path.join(__dirname, "reports/deps.json");

  const { registrations } = parseRegistry();
  const ids = Object.keys(registrations).map(Number).sort((a, b) => a - b);
  const idSet = new Set(ids);
  const edges = new Map();
  const missingDeps = [];
  for (const id of ids) {
    const reg = registrations[id];
    const valid = [];
    for (const dep of reg.deps) {
      if (idSet.has(dep)) valid.push(dep);
      else missingDeps.push({ id, dep, file: reg.file });
    }
    edges.set(id, valid);
  }

  const reachable = new Set();
  const stack = [...ENTRY_IDS];
  while (stack.length) {
    const id = stack.pop();
    if (reachable.has(id)) continue;
    reachable.add(id);
    for (const dep of edges.get(id) || []) {
      if (!reachable.has(dep)) stack.push(dep);
    }
  }

  const orphans = ids
    .filter((id) => !reachable.has(id))
    .map((id) => ({ id, file: registrations[id].file, app: (registrations[id].file || "").startsWith("project/src3/app/") }));

  const cycles = tarjan(ids, edges).map((comp) => ({
    ids: comp,
    appIds: comp.filter((id) => (registrations[id].file || "").startsWith("project/src3/app/")),
    files: comp.map((id) => registrations[id].file),
  }));

  const headerMismatches = [];
  const depIndexIssues = [];
  const unusedDeps = [];
  const appFiles = walk(path.join(ROOT, "project/src3/app"));
  for (const file of appFiles) {
    const header = parseHeaderDeps(file);
    const relPath = rel(file);
    if (header && header.id != null && registrations[header.id]) {
      const reg = registrations[header.id];
      if (JSON.stringify(header.deps) !== JSON.stringify(reg.deps)) {
        headerMismatches.push({
          id: header.id,
          file: relPath,
          headerDeps: header.deps,
          registryDeps: reg.deps,
        });
      }
    }
    const used = parseInlineDepsUsage(file);
    const id = header && header.id;
    if (used && id != null && registrations[id]) {
      const deps = registrations[id].deps;
      const maxUsed = used.size ? Math.max(...used) : -1;
      if (maxUsed >= deps.length) {
        depIndexIssues.push({
          id,
          file: relPath,
          depsCount: deps.length,
          maxUsed,
        });
      }
      const unusedIndexes = [];
      for (let i = 0; i < deps.length; i++) {
        if (!used.has(i)) unusedIndexes.push({ index: i, depId: deps[i] });
      }
      if (unusedIndexes.length) {
        unusedDeps.push({ id, file: relPath, unused: unusedIndexes });
      }
    }
  }

  const appOrphans = orphans.filter((o) => o.app);
  const appCycles = cycles.filter((c) => c.appIds.length > 0);

  const report = {
    scannedAt: new Date().toISOString(),
    summary: {
      registeredModules: ids.length,
      reachableFrom: ENTRY_IDS,
      reachableModules: reachable.size,
      orphanModules: orphans.length,
      appOrphanModules: appOrphans.length,
      missingDepsCount: missingDeps.length,
      cycles: cycles.length,
      appCycles: appCycles.length,
      headerMismatches: headerMismatches.length,
      depIndexIssues: depIndexIssues.length,
      appModulesAllDeclaredDepsUsed: appFiles.length - unusedDeps.length,
      appModulesWithUnusedDeps: unusedDeps.length,
    },
    orphans,
    cycles,
    missingDeps,
    headerMismatches,
    depIndexIssues,
    unusedDeps,
  };

  fs.mkdirSync(path.dirname(jsonOut), { recursive: true });
  fs.writeFileSync(jsonOut, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report.summary, null, 2));
  console.log("APP ORPHANS:", appOrphans.map((o) => `${o.id} ${o.file}`).join("\n  ") || "(none)");
  console.log("APP CYCLES:", appCycles.length);
  for (const cycle of appCycles.slice(0, 20)) {
    console.log(`  [${cycle.ids.join(", ")}] app=${cycle.appIds.join(",")}`);
  }
  console.log(`Report: ${rel(jsonOut)}`);
}

main();