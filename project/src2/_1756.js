/*!
 * module 1756
 * deps: [459,58]
 */
export default function __module_1756__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = Object.prototype.hasOwnProperty,
  u = {
    generic: !0,
    types: l,
    atrules: {
      prelude: p,
      descriptors: p
    },
    properties: l,
    parseContext: function (n, o) {
      return t(n, o);
    },
    scope: function n(t, u) {
      for (var s in u) o.call(u, s) && (c(t[s]) ? n(t[s], f(u[s])) : t[s] = f(u[s]));
      return t;
    },
    atrule: ['parse'],
    pseudo: ['parse'],
    node: ['name', 'structure', 'parse', 'generate', 'walkContext']
  };
function c(n) {
  return n && n.constructor === Object;
}
function f(n) {
  return c(n) ? t({}, n) : n;
}
function s(n, t) {
  return 'string' == typeof t && /^\s*\|/.test(t) ? 'string' == typeof n ? n + t : t.replace(/^\s*\|\s*/, '') : t || null;
}
function l(n, u) {
  if ('string' == typeof u) return s(n, u);
  var c = t({}, n);
  for (var f in u) o.call(u, f) && (c[f] = s(o.call(n, f) ? n[f] : void 0, u[f]));
  return c;
}
function p(n, t) {
  var o = l(n, t);
  return !c(o) || Object.keys(o).length ? o : null;
}
function v(t, u, s) {
  for (var l in s) if (!1 !== o.call(s, l)) if (!0 === s[l]) l in u && o.call(u, l) && (t[l] = f(u[l]));else if (s[l]) if ('function' == typeof s[l]) {
    var p = s[l];
    t[l] = p({}, t[l]), t[l] = p(t[l] || {}, u[l]);
  } else if (c(s[l])) {
    var y = {};
    for (var O in t[l]) y[O] = v({}, t[l][O], s[l]);
    for (var b in u[l]) y[b] = v(y[b] || {}, u[l][b], s[l]);
    t[l] = y;
  } else if (Array.isArray(s[l])) {
    for (var j = {}, h = s[l].reduce(function (n, t) {
        return n[t] = !0, n;
      }, {}), x = 0, k = Object.entries(t[l] || {}); x < k.length; x++) {
      var w = k[x],
        A = n(w, 2),
        C = A[0],
        _ = A[1];
      j[C] = {}, _ && v(j[C], _, h);
    }
    for (var P in u[l]) o.call(u[l], P) && (j[P] || (j[P] = {}), u[l] && u[l][P] && v(j[P], u[l][P], h));
    t[l] = j;
  }
  return t;
}
m.exports = function (n, t) {
  return v(n, t, u);
};
}
