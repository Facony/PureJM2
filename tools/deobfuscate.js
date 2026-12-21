// Deobfuscate obfuscator.io-style modules in project/src3.
// Usage: node tools/deobfuscate.js <file.js> [--out <path>] [--no-rename] [--no-pretty]
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const NM = path.join(__dirname, '..', 'node_modules');
const parser = require(path.join(NM, '@babel/parser'));
const traverse = require(path.join(NM, '@babel/traverse')).default;
const generate = require(path.join(NM, '@babel/generator')).default;
const t = require(path.join(NM, '@babel/types'));
const prettier = require(path.join(NM, 'prettier'));

/* ---------------- constant evaluation ---------------- */
function evalConst(node) {
  if (!node) return { ok: false };
  switch (node.type) {
    case 'NumericLiteral':
    case 'StringLiteral':
    case 'BooleanLiteral':
      return { ok: true, v: node.value };
    case 'NullLiteral':
      return { ok: true, v: null };
    case 'Identifier':
      if (node.name === 'undefined') return { ok: true, v: undefined };
      return { ok: false };
    case 'UnaryExpression': {
      if (node.operator === 'void') {
        const a = evalConst(node.argument);
        if (a.ok) return { ok: true, v: undefined };
        return { ok: false };
      }
      if (!['!', '-', '+', '~', 'typeof'].includes(node.operator)) return { ok: false };
      const a = evalConst(node.argument);
      if (!a.ok) return { ok: false };
      let v;
      try {
        switch (node.operator) {
          case '!': v = !a.v; break;
          case '-': v = -a.v; break;
          case '+': v = +a.v; break;
          case '~': v = ~a.v; break;
          case 'typeof': v = typeof a.v; break;
        }
      } catch (e) { return { ok: false }; }
      return { ok: true, v };
    }
    case 'BinaryExpression': {
      if (['in', 'instanceof'].includes(node.operator)) return { ok: false };
      const l = evalConst(node.left), r = evalConst(node.right);
      if (!l.ok || !r.ok) return { ok: false };
      let v;
      try {
        switch (node.operator) {
          case '+': v = l.v + r.v; break;
          case '-': v = l.v - r.v; break;
          case '*': v = l.v * r.v; break;
          case '/': v = l.v / r.v; break;
          case '%': v = l.v % r.v; break;
          case '**': v = l.v ** r.v; break;
          case '|': v = l.v | r.v; break;
          case '&': v = l.v & r.v; break;
          case '^': v = l.v ^ r.v; break;
          case '<<': v = l.v << r.v; break;
          case '>>': v = l.v >> r.v; break;
          case '>>>': v = l.v >>> r.v; break;
          case '==': v = l.v == r.v; break;
          case '!=': v = l.v != r.v; break;
          case '===': v = l.v === r.v; break;
          case '!==': v = l.v !== r.v; break;
          case '<': v = l.v < r.v; break;
          case '<=': v = l.v <= r.v; break;
          case '>': v = l.v > r.v; break;
          case '>=': v = l.v >= r.v; break;
          default: return { ok: false };
        }
      } catch (e) { return { ok: false }; }
      if (typeof v === 'number' && !Number.isFinite(v)) return { ok: false };
      return { ok: true, v };
    }
    case 'SequenceExpression': {
      let last;
      for (const e of node.expressions) {
        const r = evalConst(e);
        if (!r.ok) return { ok: false };
        last = r;
      }
      return last || { ok: false };
    }
    case 'ConditionalExpression': {
      const c = evalConst(node.test);
      if (!c.ok) return { ok: false };
      return evalConst(c.v ? node.consequent : node.alternate);
    }
    default:
      return { ok: false };
  }
}

function valueToNode(v) {
  if (v === undefined) return t.unaryExpression('void', t.numericLiteral(0), true);
  if (v === null) return t.nullLiteral();
  if (typeof v === 'string') return t.stringLiteral(v);
  if (typeof v === 'number') {
    if (Object.is(v, -0)) return t.unaryExpression('-', t.numericLiteral(0));
    return t.numericLiteral(v);
  }
  if (typeof v === 'boolean') return t.booleanLiteral(v);
  throw new Error('bad const value');
}

function isIdentName(s) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(s);
}

/* ---------------- constant folding ---------------- */
function foldOnce(ast) {
  let changed = 0;
  traverse(ast, {
    UnaryExpression: {
      exit(p) {
        const n = p.node;
        if (n.operator === 'void') {
          const a = evalConst(n.argument);
          if (a.ok) {
            if (!(t.isNumericLiteral(n.argument) && n.argument.value === 0)) {
              n.argument = t.numericLiteral(0);
              changed++;
            }
          }
          return;
        }
        if (['!', '-', '+', '~', 'typeof'].includes(n.operator)) {
          const r = evalConst(n);
          if (r.ok) {
            p.replaceWith(valueToNode(r.v));
            changed++;
          }
        }
      },
    },
    BinaryExpression: {
      exit(p) {
        const r = evalConst(p.node);
        if (r.ok) {
          p.replaceWith(valueToNode(r.v));
          changed++;
        }
      },
    },
    ConditionalExpression: {
      exit(p) {
        const c = evalConst(p.node.test);
        if (c.ok) {
          p.replaceWith(c.v ? p.node.consequent : p.node.alternate);
          changed++;
        }
      },
    },
    SequenceExpression: {
      exit(p) {
        const exprs = p.node.expressions;
        if (exprs.length < 2) return;
        let allConst = true;
        for (let i = 0; i < exprs.length - 1; i++) {
          const r = evalConst(exprs[i]);
          if (!r.ok) { allConst = false; break; }
        }
        if (allConst) {
          p.replaceWith(exprs[exprs.length - 1]);
          changed++;
        }
      },
    },
    MemberExpression: {
      exit(p) {
        const n = p.node;
        if (n.computed && t.isStringLiteral(n.property) && isIdentName(n.property.value)) {
          n.computed = false;
          n.property = t.identifier(n.property.value);
          changed++;
        }
      },
    },
    NumericLiteral(p) {
      const n = p.node;
      if (n.extra && n.extra.raw != null) {
        delete n.extra.raw;
        delete n.extra.rawValue;
        changed++;
      }
    },
  });
  return changed;
}

function foldAll(ast) {
  for (let i = 0; i < 20; i++) {
    if (!foldOnce(ast)) break;
  }
}

/* ---------------- string decoder ---------------- */
function findStringArray(fnNode) {
  let arr = null;
  if (!fnNode.body) return null;
  traverse(t.file(t.program([t.expressionStatement(t.functionExpression(null, [], fnNode.body))])), {
    noScope: true,
    ArrayExpression(p) {
      if (!arr && p.node.elements.length > 3 && p.node.elements.every(e => t.isStringLiteral(e))) {
        arr = p.node;
      }
    },
  });
  return arr;
}

function isDecoderAlias(node, scope, decoderName, seen) {
  if (!t.isIdentifier(node)) return false;
  if (node.name === decoderName) return true;
  seen = seen || new Set();
  if (seen.has(node.name)) return false;
  seen.add(node.name);
  const b = scope.getBinding(node.name);
  if (!b) return false;
  if (b.path.isFunctionDeclaration() && b.path.node.id && b.path.node.id.name === decoderName) return true;
  if (b.path.isVariableDeclarator()) {
    const init = b.path.node.init;
    if (t.isIdentifier(init)) return isDecoderAlias(init, b.path.scope, decoderName, seen);
  }
  return false;
}

function decodeStrings(ast, info) {
  const prog = ast.program;
  const exp = prog.body.find(s => t.isExportDefaultDeclaration(s));
  if (!exp) throw new Error('no export default');
  let wrapper = exp.declaration;
  if (!t.isFunctionDeclaration(wrapper)) throw new Error('export default is not function decl');
  const body = wrapper.body.body;

  // find array function
  let arrFn = null, arrNode = null;
  for (const st of body) {
    if (t.isFunctionDeclaration(st) && st.id) {
      const a = findStringArray(st);
      if (a) { arrFn = st; arrNode = a; break; }
    }
  }
  if (!arrFn) return { skipped: true, reason: 'no string array fn' };
  const arrName = arrFn.id.name;

  // find decoder function: function declaration referencing arrName in its body
  let decoderFn = null;
  for (const st of body) {
    if (st === arrFn) continue;
    if (t.isFunctionDeclaration(st) && st.id && st.params.length >= 1) {
      let refs = false;
      traverse(t.file(t.program([t.expressionStatement(t.functionExpression(null, [], st.body))])), {
        noScope: true,
        Identifier(p) { if (p.node.name === arrName) refs = true; },
      });
      if (refs) { decoderFn = st; break; }
    }
  }
  if (!decoderFn) return { skipped: true, reason: 'no decoder fn' };
  const decoderName = decoderFn.id.name;

  // rotation call: (function(...){...})(arrFn, checksum), possibly nested in a SequenceExpression
  let rotCall = null;
  (function visit(n) {
    if (rotCall || !n || typeof n !== 'object') return;
    if (t.isCallExpression(n) && t.isFunctionExpression(n.callee) &&
        n.arguments.length >= 1 && t.isIdentifier(n.arguments[0]) && n.arguments[0].name === arrName) {
      rotCall = n;
      return;
    }
    if (n !== wrapper.body && (t.isFunctionDeclaration(n) || t.isFunctionExpression(n) || t.isArrowFunctionExpression(n))) return;
    for (const k of t.VISITOR_KEYS[n.type] || []) {
      const v = n[k];
      if (Array.isArray(v)) v.forEach(visit);
      else if (v) visit(v);
    }
  })(wrapper.body);

  const pieces = [];
  pieces.push(generate(arrFn).code);
  pieces.push(generate(decoderFn).code);
  if (rotCall) pieces.push('(' + generate(rotCall).code + ')');
  const sandbox = { parseInt, parseFloat, String, Number, Math, RegExp, Error };
  vm.createContext(sandbox);
  vm.runInContext(pieces.join('\n'), sandbox);
  const dec = sandbox[decoderName];
  if (typeof dec !== 'function') throw new Error('decoder not callable: ' + decoderName);

  // collect alias declarators first (while all bindings are intact)
  const aliasDeclSet = new Set();
  traverse(ast, {
    VariableDeclarator(p) {
      if (!t.isIdentifier(p.node.id) || !t.isIdentifier(p.node.init)) return;
      if (isDecoderAlias(p.node.init, p.scope, decoderName)) aliasDeclSet.add(p.node);
    },
  });

  let replaced = 0;
  traverse(ast, {
    CallExpression(p) {
      const callee = p.node.callee;
      if (!t.isIdentifier(callee)) return;
      if (!isDecoderAlias(callee, p.scope, decoderName)) return;
      const arg = p.node.arguments[0];
      const r = evalConst(arg);
      if (!r.ok) { info.unresolvedDecode.push(generate(p.node).code.slice(0, 80)); return; }
      const s = dec(r.v);
      if (typeof s !== 'string') { info.unresolvedDecode.push('undef:' + r.v); return; }
      p.replaceWith(t.stringLiteral(s));
      replaced++;
    },
  });

  // remove alias declarators that are now unreferenced
  traverse(ast, {
    VariableDeclarator(p) {
      if (!aliasDeclSet.has(p.node)) return;
      p.remove();
    },
  });

  // remove rotation call (may be embedded in a sequence expression)
  if (rotCall) {
    traverse(ast, {
      CallExpression(p) {
        if (p.node !== rotCall) return;
        const parent = p.parentPath;
        if (parent.isSequenceExpression()) {
          const exprs = parent.node.expressions;
          const idx = exprs.indexOf(p.node);
          if (idx >= 0) exprs.splice(idx, 1);
          if (exprs.length === 1) parent.replaceWith(exprs[0]);
        } else if (parent.isExpressionStatement()) {
          parent.remove();
        } else if (parent.isUnaryExpression() && parent.node.operator === '!') {
          parent.replaceWith(t.unaryExpression('void', t.numericLiteral(0), true));
        }
      },
    });
  }

  // remove prelude statements from wrapper body
  const prelude = new Set([arrFn, decoderFn].filter(Boolean));
  wrapper.body.body = wrapper.body.body.filter(s => !prelude.has(s));

  info.decoded = replaced;
  return { arrName, decoderName, replaced };
}

/* ---------------- proxy objects ---------------- */
function containsIdentifier(node, name) {
  let found = false;
  traverse(t.file(t.program([t.expressionStatement(t.functionExpression(null, [], t.blockStatement([t.returnStatement(node)])))])), {
    noScope: true,
    Identifier(p) { if (p.node.name === name) found = true; },
  });
  return found;
}

function inlineFunctionCall(fn, args) {
  if (!t.isFunctionExpression(fn) && !t.isArrowFunctionExpression(fn)) return null;
  if (fn.async || fn.generator) return null;
  if (fn.params.length !== args.length) return null;
  for (const prm of fn.params) if (!t.isIdentifier(prm)) return null;
  let retExpr;
  if (t.isBlockStatement(fn.body)) {
    if (fn.body.body.length !== 1 || !t.isReturnStatement(fn.body.body[0]) || !fn.body.body[0].argument) return null;
    retExpr = fn.body.body[0].argument;
  } else {
    retExpr = fn.body;
  }
  const expr = t.cloneNode(retExpr, true);
  const paramNames = new Set(fn.params.map(x => x.name));
  let bad = false;
  // check for this / arguments in expr
  traverse(t.file(t.program([t.expressionStatement(expr)])), {
    noScope: true,
    ThisExpression() { bad = true; },
    Identifier(p) {
      if (p.node.name === 'arguments' && !paramNames.has('arguments')) bad = true;
    },
  });
  if (bad) return null;
  // avoid duplicating evaluation of non-trivial arguments when a param is used more than once
  const counts = {};
  traverse(t.file(t.program([t.expressionStatement(expr)])), {
    noScope: true,
    Identifier(p) { if (paramNames.has(p.node.name)) counts[p.node.name] = (counts[p.node.name] || 0) + 1; },
  });
  for (let i = 0; i < fn.params.length; i++) {
    const nm = fn.params[i].name;
    if ((counts[nm] || 0) > 1) {
      const a = args[i];
      if (!(t.isIdentifier(a) || t.isLiteral(a))) return null;
    }
  }
  // substitute
  const replaceParams = (node) => {
    if (!node || typeof node !== 'object') return node;
    if (Array.isArray(node)) return node.map(replaceParams);
    if (node.type === 'Identifier' && paramNames.has(node.name)) {
      const idx = fn.params.findIndex(x => x.name === node.name);
      return t.cloneNode(args[idx], true);
    }
    // don't descend into nested functions that redeclare the param names
    for (const k of Object.keys(node)) {
      if (k === 'loc' || k === 'start' || k === 'end' || k === 'leadingComments' || k === 'trailingComments' || k === 'innerComments') continue;
      const v = node[k];
      if (v && typeof v === 'object') node[k] = replaceParams(v);
    }
    return node;
  };
  return replaceParams(expr);
}

function getPropKey(p) {
  if (!t.isObjectProperty(p) && !t.isObjectMethod(p)) return null;
  if (!p.computed) {
    if (t.isIdentifier(p.key)) return p.key.name;
    if (t.isStringLiteral(p.key)) return p.key.value;
    if (t.isNumericLiteral(p.key)) return String(p.key.value);
  } else {
    const r = evalConst(p.key);
    if (r.ok && (typeof r.v === 'string' || typeof r.v === 'number')) return String(r.v);
  }
  return null;
}

function expandProxies(ast, info) {
  let total = 0;
  for (let round = 0; round < 60; round++) {
    let changed = 0;
    traverse(ast, {
      VariableDeclarator: {
        exit(p) {
          const init = p.node.init;
          if (!t.isObjectExpression(init)) return;
          if (!t.isIdentifier(p.node.id)) return;
          const props = new Map();
          for (const pr of init.properties) {
            if (t.isObjectProperty(pr) && !pr.computed) {
              const k = getPropKey(pr);
              if (k !== null) props.set(k, pr.value);
            }
          }
          if (!props.size) return;
          const binding = p.scope.getBinding(p.node.id.name);
          if (!binding) return;
          for (const ref of binding.referencePaths.slice()) {
            if (!ref.node || ref.removed || !ref.parentPath) continue;
            const mem = ref.parentPath;
            if (!mem.node || mem.removed) continue;
            if (!mem.isMemberExpression() || mem.node.object !== ref.node) continue;
            let key = null;
            if (mem.node.computed) {
              const r = evalConst(mem.node.property);
              if (r.ok && (typeof r.v === 'string' || typeof r.v === 'number')) key = String(r.v);
            } else if (t.isIdentifier(mem.node.property)) {
              key = mem.node.property.name;
            }
            if (key === null || !props.has(key)) continue;
            const val = props.get(key);
            const call = mem.parentPath;
            if (call && !call.removed && call.isCallExpression() && call.node && call.node.callee === mem.node) {
              const inlined = inlineFunctionCall(val, call.node.arguments);
              if (inlined) {
                try { call.replaceWith(inlined); changed++; total++; } catch (e) { info.proxyErrors = (info.proxyErrors || 0) + 1; }
              }
              continue;
            }
            // plain member read: only inline constant values
            const r = evalConst(val);
            if (r.ok && !mem.removed && mem.node) {
              try { mem.replaceWith(valueToNode(r.v)); changed++; total++; } catch (e) { info.proxyErrors = (info.proxyErrors || 0) + 1; }
            }
          }
        },
      },
    });
    if (!changed) break;
    // refresh scope bindings/references so newly inlined proxy references are tracked
    traverse(ast, {
      Program(pp) { pp.scope.crawl(); },
    });
  }
  // remove dead proxy object declarations
  traverse(ast, {
    Program(p) { p.scope.crawl(); },
  });
  let removed = 0;
  traverse(ast, {
    VariableDeclarator(p) {
      const init = p.node.init;
      if (!t.isObjectExpression(init)) return;
      if (!t.isIdentifier(p.node.id)) return;
      // only pure proxy-like objects: every property is string/number/bool/function/identifier/member
      const b = p.scope.getBinding(p.node.id.name);
      if (!b) return;
      const live = b.referencePaths.filter(r => r.node && !r.removed);
      if (live.length === 0) {
        p.remove(); removed++;
      }
    },
  });
  info.proxyInlined = (info.proxyInlined || 0) + total;
  info.proxyRemoved = (info.proxyRemoved || 0) + removed;
}

/* ---------------- control flow unflattening ---------------- */
function evalOrderInit(node) {
  if (t.isArrayExpression(node) && node.elements.every(e => t.isStringLiteral(e))) {
    return node.elements.map(e => e.value);
  }
  if (t.isCallExpression(node) && t.isMemberExpression(node.callee) && !node.callee.computed &&
      t.isIdentifier(node.callee.property, { name: 'split' }) && t.isStringLiteral(node.callee.object) &&
      node.arguments.length === 1 && t.isStringLiteral(node.arguments[0])) {
    return node.callee.object.value.split(node.arguments[0].value);
  }
  return null;
}

function unflatten(ast, info) {
  let total = 0;
  const dbg = process.env.DEOBF_DEBUG ? (m) => console.error('[unflatten]', m) : () => {};
  for (let round = 0; round < 30; round++) {
    let changed = 0;
    traverse(ast, {
      WhileStatement(p) {
        const test = p.node.test;
        let tst = test, bangs = 0;
        while (t.isUnaryExpression(tst) && tst.operator === '!') { bangs++; tst = tst.argument; }
        if (!(t.isArrayExpression(tst) && bangs % 2 === 0 && bangs > 0)) return;
        if (!t.isBlockStatement(p.node.body)) return dbg('body not block');
        const stmts = p.node.body.body;
        const sw = stmts.find(s => t.isSwitchStatement(s));
        if (!sw) return dbg('no switch');
        // discriminant: order[idx++]
        const disc = sw.discriminant;
        if (!t.isMemberExpression(disc) || !disc.computed) return dbg('disc not member');
        if (!t.isIdentifier(disc.object)) return dbg('disc obj not ident: ' + disc.object.type);
        const up = disc.property;
        if (!t.isUpdateExpression(up) || up.operator !== '++' || !t.isIdentifier(up.argument)) return dbg('disc prop not update: ' + generate(up).code);
        const orderName = disc.object.name, idxName = up.argument.name;
        const orderBinding = p.scope.getBinding(orderName);
        const idxBinding = p.scope.getBinding(idxName);
        if (!orderBinding || !idxBinding) return dbg('no binding ' + orderName + ' ' + idxName);
        if (!orderBinding.path.isVariableDeclarator() || !idxBinding.path.isVariableDeclarator()) return dbg('binding path type ' + orderBinding.path.type + ' ' + idxBinding.path.type);
        const orderVal = evalOrderInit(orderBinding.path.node.init);
        const idxVal = evalConst(idxBinding.path.node.init);
        if (!orderVal) return dbg('order init not eval: ' + generate(orderBinding.path.node.init).code.slice(0, 100));
        if (!idxVal.ok || idxVal.v !== 0) return dbg('idx init: ' + generate(idxBinding.path.node.init).code);
        // build case map
        const caseMap = new Map();
        let ok = true;
        for (const c of sw.cases) {
          if (c.test === null) { ok = false; break; }
          const r = evalConst(c.test);
          if (!r.ok) { ok = false; break; }
          caseMap.set(String(r.v), c.consequent);
        }
        if (!ok) return dbg('case label not const');
        if (orderVal.length !== caseMap.size) return dbg('order len ' + orderVal.length + ' != cases ' + caseMap.size);
        const out = [];
        let terminated = false;
        for (const label of orderVal) {
          if (!caseMap.has(label)) { ok = false; break; }
          const cs = caseMap.get(label);
          let body = cs.slice();
          if (body.length && t.isContinueStatement(body[body.length - 1])) {
            body.pop();
            out.push(...body);
          } else if (body.length && t.isBreakStatement(body[body.length - 1])) {
            body.pop();
            out.push(...body);
            terminated = true;
            break;
          } else if (body.length && (t.isReturnStatement(body[body.length - 1]) || t.isThrowStatement(body[body.length - 1]))) {
            out.push(...body);
            terminated = true;
            break;
          } else {
            ok = false;
            dbg('bad terminator in case ' + label + ': ' + (body.length ? body[body.length - 1].type : 'empty'));
            break;
          }
        }
        if (!ok) { info.unflattenSkipped = (info.unflattenSkipped || 0) + 1; return; }
        // remove declarators for order & idx (capture paths before replace)
        const dp1 = orderBinding.path, dp2 = idxBinding.path;
        try { dp1.remove(); } catch (e) {}
        try { dp2.remove(); } catch (e) {}
        if (out.length) p.replaceWithMultiple(out); else p.remove();
        changed++; total++;
      },
    });
    if (!changed) break;
  }
  info.unflattened = (info.unflattened || 0) + total;
}

/* ---------------- variable renaming ---------------- */
function makeNameGen() {
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let i = 0;
  const cache = [];
  function nth(n) {
    if (cache[n]) return cache[n];
    let s = '';
    let x = n;
    do {
      s = letters[x % letters.length] + s;
      x = Math.floor(x / letters.length) - 1;
    } while (x >= 0);
    cache[n] = s;
    return s;
  }
  return () => nth(i++);
}

function renameObfuscated(ast, info) {
  let renamed = 0;
  const RESERVED = new Set(['break','case','catch','class','const','continue','debugger','default','delete','do','else','export','extends','finally','for','function','if','import','in','instanceof','new','return','super','switch','this','throw','try','typeof','var','void','while','with','yield','let','static','enum','await','implements','package','protected','interface','private','public','null','true','false']);
  traverse(ast, {
    Scopable(p) {
      const scope = p.scope;
      const names = Object.keys(scope.bindings).filter(n => /^_0x[0-9a-f]+$/i.test(n));
      if (!names.length) return;
      const used = new Set();
      p.traverse({
        Identifier(q) { used.add(q.node.name); },
        JSXIdentifier(q) { used.add(q.node.name); },
      });
      for (const k of Object.keys(scope.bindings)) used.add(k);
      // also reserve outer/parent scope binding names
      let sp = scope.parent;
      while (sp) {
        for (const k of Object.keys(sp.bindings)) used.add(k);
        sp = sp.parent;
      }
      const gen = makeNameGen();
      for (const oldName of names) {
        if (!scope.bindings[oldName]) continue;
        let nn = gen();
        while (used.has(nn) || RESERVED.has(nn) || nn[0] === '_') nn = gen();
        used.add(nn);
        try {
          scope.rename(oldName, nn);
          renamed++;
        } catch (e) {
          info.renameErrors = info.renameErrors || [];
          info.renameErrors.push(oldName + ': ' + e.message);
        }
      }
    },
  });
  info.renamed = renamed;
}

/* ---------------- main ---------------- */
function deobfuscate(src, opts) {
  opts = opts || {};
  const info = { unresolvedDecode: [] };
  const ast = parser.parse(src, { sourceType: 'module', allowReturnOutsideFunction: true, plugins: [] });

  foldAll(ast);
  const decRes = decodeStrings(ast, info);
  foldAll(ast);
  expandProxies(ast, info);
  foldAll(ast);
  unflatten(ast, info);
  foldAll(ast);
  // proxies may be revealed after unflattening (flattened blocks can declare helper objects)
  expandProxies(ast, info);
  foldAll(ast);
  unflatten(ast, info);
  foldAll(ast);

  if (!opts.noRename) renameObfuscated(ast, info);

  let code = generate(ast, {
    comments: true,
    jsescOption: { minimal: true },
  }).code;
  if (!opts.noPretty) {
    code = prettier.format(code, { parser: 'babel', printWidth: 90 });
  }
  // stats
  const remain0x = (code.match(/_0x[0-9a-fA-F]{4,}/g) || []).length;
  const remainSwitch = (code.match(/switch\s*\(/g) || []).length;
  info.remaining0x = remain0x;
  info.remainingSwitch = remainSwitch;
  info.dec = decRes;
  return { code, info };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const file = args.find(a => !a.startsWith('--') && a !== args[args.indexOf('--out') + 1]);
  const outIdx = args.indexOf('--out');
  const out = outIdx >= 0 ? args[outIdx + 1] : file;
  const src = fs.readFileSync(file, 'utf8');
  const t0 = Date.now();
  const { code, info } = deobfuscate(src, { noRename: args.includes('--no-rename'), noPretty: args.includes('--no-pretty') });
  fs.writeFileSync(out, code, 'utf8');
  console.log(JSON.stringify({ file: path.basename(file), orig: src.length, out: code.length, ms: Date.now() - t0, info }, null, 0));
}
module.exports = { deobfuscate };