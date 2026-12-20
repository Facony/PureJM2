/**
 * RN 打包 runtime — 由 metro 打进 bundle
 * src2/_N.js 均为 `export default function __module_N__(ctx)`
 * ctx: { g, r, i, a, m, e, d }
 *   g: 全局对象 / 注入的全局命名空间
 *   r(id): 按 dep id require
 *   i/a: 未用（占位，冒烟里等同 undefined 安全）
 *   m: module { exports }, e: module.exports
 */
/* eslint-disable */
const FACTORIES = {};
const EXPORTS = {};
const DEPS = {};

export function __d(id, deps, factory) {
  FACTORIES[id] = factory;
  DEPS[id] = deps;
}

export function requireModule(id) {
  const ex = EXPORTS[id];
  if (ex) return ex.exports;
  globalThis.__RTS_LAST_REQ = id;
  const factory = FACTORIES[id];
  if (!factory) throw new Error('module not registered: ' + id);
  const module = { exports: {} };
  EXPORTS[id] = module;
  const deps = DEPS[id] || [];
  // metro 原版 factory(global, require, require.importDefault, require.importAll, module, exports, deps)
  try { factory(globalThis, requireModule, importDefault, importAll, module, module.exports, deps); } catch (err) { console.log('[RTS] factory throw id=' + id + ' err=' + (err && err.message)); throw err; }
  return module.exports;
}


// metro 语义的 interop helpers
function importDefault(id) {
  const ex = requireModule(id);
  return ex && ex.__esModule ? ex.default : ex;
}
function importAll(id) {
  const ex = requireModule(id);
  if (ex && ex.__esModule) return ex;
  const out = {};
  if (ex) for (const k in ex) out[k] = ex[k];
  out.default = ex;
  return out;
}
importDefault.importDefault = importDefault;
importDefault.importAll = importAll;
importAll.importDefault = importDefault;
importAll.importAll = importAll;

// ---- 注册全部模块（由 gen_registry.js 生成）----
/* __MODULE_REGISTRATIONS__ */

// ---- 启动 ----
// 对齐原版 bundle 尾部 __r(89);__r(0)：89 是 InitializeCore（JSTimers/Networking 等
// native modules 注册），不先跑它则 BatchedBridge remote modules 全空，异步全部失效
export function start() {
  requireModule(89);
  requireModule(0);
}
