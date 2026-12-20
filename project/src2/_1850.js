/*!
 * module 1850
 * deps: [1837]
 */
export default function __module_1850__(g,r,i,a,m,e,d) {
var n = r(d[0]).isTag;
function t(n, l, h, f) {
  for (var u, c = [], o = 0, s = l.length; o < s && !(n(l[o]) && (c.push(l[o]), --f <= 0)) && (u = l[o].children, !(h && u && u.length > 0 && (u = t(n, u, h, f), c = c.concat(u), (f -= u.length) <= 0))); o++);
  return c;
}
m.exports = {
  filter: function (n, l, h, f) {
    Array.isArray(l) || (l = [l]);
    "number" == typeof f && isFinite(f) || (f = 1 / 0);
    return t(n, l, !1 !== h, f);
  },
  find: t,
  findOneChild: function (n, t) {
    for (var l = 0, h = t.length; l < h; l++) if (n(t[l])) return t[l];
    return null;
  },
  findOne: function t(l, h) {
    var f = null;
    for (var u = 0, c = h.length; u < c && !f; u++) n(h[u]) && (l(h[u]) ? f = h[u] : h[u].children.length > 0 && (f = t(l, h[u].children)));
    return f;
  },
  existsOne: function t(l, h) {
    for (var f = 0, u = h.length; f < u; f++) if (n(h[f]) && (l(h[f]) || h[f].children.length > 0 && t(l, h[f].children))) return !0;
    return !1;
  },
  findAll: function (t, l) {
    var h = [],
      f = l.slice();
    for (; f.length;) {
      var u = f.shift();
      n(u) && (u.children && u.children.length > 0 && f.unshift.apply(f, u.children), t(u) && h.push(u));
    }
    return h;
  }
};

}
