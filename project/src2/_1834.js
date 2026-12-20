/*!
 * module 1834
 * deps: [1835,1853,1854]
 */
export default function __module_1834__(g,r,i,a,m,e,d) {
m.exports = h;
var t = r(d[0]),
  n = r(d[1]).falseFunc,
  u = r(d[2]);
function s(n) {
  return function (u, s, o) {
    return (s = s || {}).adapter = s.adapter || t, n(u, s, o);
  };
}
var o = s(u),
  f = s(u.compileUnsafe);
function l(n) {
  return function (u, s, o) {
    return (o = o || {}).adapter = o.adapter || t, "function" != typeof u && (u = f(u, o, s)), u.shouldTestNextSiblings && (s = p(o && o.context || s, o.adapter)), s = Array.isArray(s) ? o.adapter.removeSubsets(s) : o.adapter.getChildren(s), n(u, s, o);
  };
}
function c(t, n) {
  var u = n.getSiblings(t);
  if (!Array.isArray(u)) return [];
  for (u = u.slice(0); u.shift() !== t;);
  return u;
}
function p(t, n) {
  Array.isArray(t) || (t = [t]);
  for (var u = t.slice(0), s = 0, o = t.length; s < o; s++) {
    var f = c(u[s], n);
    u.push.apply(u, f);
  }
  return u;
}
var y = l(function (t, u, s) {
    return t !== n && u && 0 !== u.length ? s.adapter.findAll(t, u) : [];
  }),
  A = l(function (t, u, s) {
    return t !== n && u && 0 !== u.length ? s.adapter.findOne(t, u) : null;
  });
function h(t, n, u) {
  return y(t, n, u);
}
h.compile = o, h.filters = u.Pseudos.filters, h.pseudos = u.Pseudos.pseudos, h.selectAll = y, h.selectOne = A, h.is = function (n, u, s) {
  return (s = s || {}).adapter = s.adapter || t, ("function" == typeof u ? u : o(u, s))(n);
}, h.parse = o, h.iterate = y, h._compileUnsafe = f, h._compileToken = u.compileToken;

}
