/*!
 * module 883
 * deps: []
 */
export default function __module_883__(g,r,i,a,m,e,d) {
function t(p) {
  return p && 'object' == typeof p ? u(p) || c(p) ? p : o(p) ? l(p, t) : y(f(p), function (o, u) {
    return o[n(u)] = t(p[u]), o;
  }, {}) : p;
}
function n(t) {
  return t.replace(/[_.-](\w|$)/g, function (t, n) {
    return n.toUpperCase();
  });
}
m.exports = function (o) {
  return 'string' == typeof o ? n(o) : t(o);
};
var o = Array.isArray || function (t) {
    return '[object Array]' === Object.prototype.toString.call(t);
  },
  u = function (t) {
    return '[object Date]' === Object.prototype.toString.call(t);
  },
  c = function (t) {
    return '[object RegExp]' === Object.prototype.toString.call(t);
  },
  p = Object.prototype.hasOwnProperty,
  f = Object.keys || function (t) {
    var n = [];
    for (var o in t) p.call(t, o) && n.push(o);
    return n;
  };
function l(t, n) {
  if (t.map) return t.map(n);
  for (var o = [], u = 0; u < t.length; u++) o.push(n(t[u], u));
  return o;
}
function y(t, n, o) {
  if (t.reduce) return t.reduce(n, o);
  for (var u = 0; u < t.length; u++) o = n(o, t[u], u);
  return o;
}

}
