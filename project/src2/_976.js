/*!
 * module 976
 * deps: [864]
 */
export default function __module_976__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.findAll = e.existsOne = e.findOne = e.findOneChild = e.find = e.filter = void 0;
var n = r(d[0]);
function t(l, f, u, h) {
  for (var o = [], s = 0, c = f; s < c.length; s++) {
    var v = c[s];
    if (l(v) && (o.push(v), --h <= 0)) break;
    if (u && (0, n.hasChildren)(v) && v.children.length > 0) {
      var p = t(l, v.children, u, h);
      if (o.push.apply(o, p), (h -= p.length) <= 0) break;
    }
  }
  return o;
}
e.filter = function (n, l, f, u) {
  return void 0 === f && (f = !0), void 0 === u && (u = 1 / 0), Array.isArray(l) || (l = [l]), t(n, l, f, u);
}, e.find = t, e.findOneChild = function (n, t) {
  return t.find(n);
}, e.findOne = function t(l, f, u) {
  void 0 === u && (u = !0);
  for (var h = null, o = 0; o < f.length && !h; o++) {
    var s = f[o];
    (0, n.isTag)(s) && (l(s) ? h = s : u && s.children.length > 0 && (h = t(l, s.children)));
  }
  return h;
}, e.existsOne = function t(l, f) {
  return f.some(function (f) {
    return (0, n.isTag)(f) && (l(f) || f.children.length > 0 && t(l, f.children));
  });
}, e.findAll = function (t, l) {
  for (var f, u, h = [], o = l.filter(n.isTag); u = o.shift();) {
    var s = null === (f = u.children) || void 0 === f ? void 0 : f.filter(n.isTag);
    s && s.length > 0 && o.unshift.apply(o, s), t(u) && h.push(u);
  }
  return h;
};
}
