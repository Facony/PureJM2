/*!
 * module 978
 * deps: [864]
 */
export default function __module_978__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.uniqueSort = e.compareDocumentPosition = e.removeSubsets = void 0;
var n = r(d[0]);
function t(t, u) {
  var o = [],
    f = [];
  if (t === u) return 0;
  for (var s = (0, n.hasChildren)(t) ? t : t.parent; s;) o.unshift(s), s = s.parent;
  for (s = (0, n.hasChildren)(u) ? u : u.parent; s;) f.unshift(s), s = s.parent;
  for (var c = Math.min(o.length, f.length), l = 0; l < c && o[l] === f[l];) l++;
  if (0 === l) return 1;
  var v = o[l - 1],
    h = v.children,
    p = o[l],
    b = f[l];
  return h.indexOf(p) > h.indexOf(b) ? v === u ? 20 : 4 : v === t ? 10 : 2;
}
e.removeSubsets = function (n) {
  for (var t = n.length; --t >= 0;) {
    var u = n[t];
    if (t > 0 && n.lastIndexOf(u, t - 1) >= 0) n.splice(t, 1);else for (var o = u.parent; o; o = o.parent) if (n.includes(o)) {
      n.splice(t, 1);
      break;
    }
  }
  return n;
}, e.compareDocumentPosition = t, e.uniqueSort = function (n) {
  return (n = n.filter(function (n, t, u) {
    return !u.includes(n, t + 1);
  })).sort(function (n, u) {
    var o = t(n, u);
    return 2 & o ? -1 : 4 & o ? 1 : 0;
  }), n;
};
}
