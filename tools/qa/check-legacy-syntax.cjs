#!/usr/bin/env node
/* Scan project/src3/app for legacy syntax, CommonJS/Babel boilerplate and duplicate helpers. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const parser = require("@babel/parser");

const ROOT = path.resolve(__dirname, "../..");
const APP_ROOT = path.join(ROOT, "project/src3/app");
const ALLOWLIST_PATH = path.join(__dirname, "allowlist.json");

const OLD_BABEL_HELPERS = new Set([
  "_interopRequireDefault",
  "_interopRequireWildcard",
  "_extends",
  "_objectSpread",
  "_objectWithoutProperties",
  "_objectWithoutPropertiesLoose",
  "_defineProperty",
  "_toConsumableArray",
  "_slicedToArray",
  "_asyncToGenerator",
  "_classCallCheck",
  "_createClass",
  "_possibleConstructorReturn",
  "_inherits",
  "_assertThisInitialized",
  "_wrapNativeSuper",
  "_getPrototypeOf",
  "_setPrototypeOf",
  "_taggedTemplateLiteral",
  "_classPrivateFieldGet",
]);

function walk(dir, out = []) {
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

function parseFile(file) {
  const code = fs.readFileSync(file, "utf8");
  return {
    code,
    ast: parser.parse(code, {
      sourceType: "module",
      plugins: ["jsx", "classProperties", "objectRestSpread", "optionalChaining"],
      errorRecovery: false,
    }),
  };
}

function walkAst(node, visitor) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const child of node) walkAst(child, visitor);
    return;
  }
  if (typeof node.type === "string") visitor(node);
  for (const key of Object.keys(node)) {
    if (key === "loc" || key === "start" || key === "end" || key === "extra") continue;
    const value = node[key];
    if (value && typeof value === "object") walkAst(value, visitor);
  }
}

function normalizeHelperSource(source) {
  return source.replace(/\s+/g, " ").trim();
}

function hashText(text) {
  return crypto.createHash("sha1").update(text).digest("hex").slice(0, 12);
}

function collectTopLevelHelpers(ast, code) {
  const helpers = [];
  const program = ast.program;
  if (!program || !program.body.length) return helpers;
  let factoryBody = null;
  for (const stmt of program.body) {
    if (stmt.type === "ExportDefaultDeclaration") {
      const decl = stmt.declaration;
      if (decl && decl.type === "FunctionDeclaration" && decl.body) {
        factoryBody = decl.body.body;
      }
    }
  }
  if (!factoryBody) return helpers;
  for (const stmt of factoryBody) {
    if (stmt.type === "FunctionDeclaration" && stmt.id) {
      const text = normalizeHelperSource(code.slice(stmt.start, stmt.end));
      if (text.length >= 80) helpers.push({ name: stmt.id.name, text });
    } else if (stmt.type === "VariableDeclaration") {
      for (const decl of stmt.declarations) {
        if (!decl.id || decl.id.type !== "Identifier" || !decl.init) continue;
        if (
          decl.init.type !== "FunctionExpression" &&
          decl.init.type !== "ArrowFunctionExpression"
        ) {
          continue;
        }
        const text = normalizeHelperSource(code.slice(decl.start, decl.end));
        if (text.length >= 80) helpers.push({ name: decl.id.name, text });
      }
    }
  }
  return helpers;
}

function main() {
  const jsonArgIndex = process.argv.indexOf("--json");
  const jsonOut =
    jsonArgIndex !== -1 && process.argv[jsonArgIndex + 1]
      ? path.resolve(process.argv[jsonArgIndex + 1])
      : path.join(__dirname, "reports/legacy-syntax.json");

  let allowlist = [];
  if (fs.existsSync(ALLOWLIST_PATH)) {
    allowlist = JSON.parse(fs.readFileSync(ALLOWLIST_PATH, "utf8"));
  }
  const allowedKeys = new Set(
    allowlist.map((entry) => `${entry.file}|${entry.rule}|${entry.line || "*"}`)
  );

  const files = walk(APP_ROOT).sort();
  const findings = [];
  const helperGroups = new Map();

  for (const file of files) {
    const { code, ast } = parseFile(file);
    const relPath = rel(file);
    const reportedHelperIds = new Set();
    let hasClass = false;
    walkAst(ast, (node) => {
      if (
        node.type === "ClassDeclaration" ||
        node.type === "ClassExpression"
      ) {
        hasClass = true;
      }
    });

    walkAst(ast, (node) => {
      if (!hasClass && node.type === "ThisExpression") {
        findings.push({
          file: relPath,
          line: node.loc ? node.loc.start.line : 0,
          rule: "this-outside-class",
          message:
            "非 class 模块中使用了 this，拆分 helper 时应改为 ctx 或显式参数",
        });
      }
      if (node.type === "VariableDeclaration" && node.kind === "var") {
        findings.push({
          file: relPath,
          line: node.loc ? node.loc.start.line : 0,
          rule: "var-declaration",
          message: "使用 var 声明，应改为 const/let",
        });
      }
      if (node.type === "FunctionExpression") {
        findings.push({
          file: relPath,
          line: node.loc ? node.loc.start.line : 0,
          rule: "function-expression",
          message: "使用普通 function 表达式，确认是否可改为箭头函数",
        });
      }
      if (
        node.type === "CallExpression" &&
        node.callee &&
        node.callee.type === "Identifier" &&
        node.callee.name === "require"
      ) {
        findings.push({
          file: relPath,
          line: node.loc ? node.loc.start.line : 0,
          rule: "cjs-require",
          message: "检测到 CommonJS require 调用",
        });
      }
      if (
        node.type === "MemberExpression" &&
        node.object &&
        node.object.type === "Identifier" &&
        ((node.object.name === "module" &&
          node.property &&
          node.property.name === "exports") ||
          node.object.name === "exports")
      ) {
        findings.push({
          file: relPath,
          line: node.loc ? node.loc.start.line : 0,
          rule: "cjs-export",
          message: "检测到 CommonJS module.exports/exports 访问",
        });
      }
      if (
        node.type === "MemberExpression" &&
        node.property &&
        ((node.property.type === "Identifier" &&
          node.property.name === "__esModule") ||
          (node.property.type === "StringLiteral" &&
            node.property.value === "__esModule"))
      ) {
        findings.push({
          file: relPath,
          line: node.loc ? node.loc.start.line : 0,
          rule: "legacy-interop-helper",
          message: "检测到内联 Babel interop 命名空间样板（__esModule 访问）",
        });
      }
      if (node.type === "Identifier" && OLD_BABEL_HELPERS.has(node.name)) {
        const key = `${relPath}:${node.name}`;
        if (!reportedHelperIds.has(key)) {
          reportedHelperIds.add(key);
          findings.push({
            file: relPath,
            line: node.loc ? node.loc.start.line : 0,
            rule: "babel-helper",
            message: `检测到旧 Babel helper 命名 ${node.name}`,
          });
        }
      }
    });

    for (const helper of collectTopLevelHelpers(ast, code)) {
      const hash = hashText(helper.text);
      if (!helperGroups.has(hash)) {
        helperGroups.set(hash, {
          hash,
          name: helper.name,
          occurrences: [],
        });
      }
      const group = helperGroups.get(hash);
      group.occurrences.push({ file: relPath, name: helper.name });
    }
  }

  const active = [];
  const allowed = [];
  for (const finding of findings) {
    const exactKey = `${finding.file}|${finding.rule}|${finding.line}`;
    const wildcardKey = `${finding.file}|${finding.rule}|*`;
    if (allowedKeys.has(exactKey) || allowedKeys.has(wildcardKey)) {
      allowed.push(finding);
    } else {
      active.push(finding);
    }
  }

  const duplicateHelpers = [];
  for (const group of helperGroups.values()) {
    const uniqueFiles = new Set(group.occurrences.map((item) => item.file));
    if (group.occurrences.length > 1 && uniqueFiles.size > 1) {
      duplicateHelpers.push({
        hash: group.hash,
        name: group.name,
        occurrences: group.occurrences,
      });
    }
  }

  const summaryByRule = {};
  for (const finding of active) {
    summaryByRule[finding.rule] = (summaryByRule[finding.rule] || 0) + 1;
  }

  const report = {
    scannedAt: new Date().toISOString(),
    fileCount: files.length,
    summary: {
      activeFindings: active.length,
      allowedFindings: allowed.length,
      duplicateHelperGroups: duplicateHelpers.length,
      byRule: summaryByRule,
    },
    findings: active,
    allowed,
    duplicateHelpers,
  };

  fs.mkdirSync(path.dirname(jsonOut), { recursive: true });
  fs.writeFileSync(jsonOut, JSON.stringify(report, null, 2));

  console.log(`Scanned ${files.length} files`);
  console.log(`Active findings: ${active.length}`);
  for (const [rule, count] of Object.entries(summaryByRule)) {
    console.log(`  ${rule}: ${count}`);
  }
  console.log(`Allowlisted findings: ${allowed.length}`);
  console.log(`Duplicate helper groups: ${duplicateHelpers.length}`);
  if (active.length > 0) {
    for (const finding of active) {
      console.log(
        `  ${finding.file}:${finding.line} [${finding.rule}] ${finding.message}`
      );
    }
  }
  console.log(`Report: ${rel(jsonOut)}`);
  process.exitCode = active.length > 0 ? 1 : 0;
}

main();