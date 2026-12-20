/*!
 * module 1441
 * deps: []
 */
export default function __module_1441__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function o(t, f) {
  var n = {};
  var u, c;
  if (!t) return f;
  if (!f) return t;
  for (u in t) for (c in f) u === c ? "object" == typeof t[u] && "object" == typeof f[u] && f[u] && t[u] ? n[u] = o(t[u], f[u]) : n[u] = f[u] : (void 0 === n[u] && (n[u] = t[u]), void 0 === n[c] && (n[c] = f[c]));
  return n;
};
}
