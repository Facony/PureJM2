/*!
 * module 1729
 * deps: [1727]
 */
export default function __module_1729__(g,r,i,a,m,e,d) {
var t = r(d[0]).isDigit,
  u = r(d[0]).cmpChar,
  n = r(d[0]).TYPE,
  l = n.Delim,
  f = n.WhiteSpace,
  v = n.Comment,
  c = n.Ident,
  o = n.Number,
  h = n.Dimension,
  p = 43,
  C = 45;
function A(t, u) {
  return null !== t && t.type === l && t.value.charCodeAt(0) === u;
}
function s(t, u, n) {
  for (; null !== t && (t.type === f || t.type === v);) t = n(++u);
  return u;
}
function y(u, n, l, f) {
  if (!u) return 0;
  var v = u.value.charCodeAt(n);
  if (v === p || v === C) {
    if (l) return 0;
    n++;
  }
  for (; n < u.value.length; n++) if (!t(u.value.charCodeAt(n))) return 0;
  return f + 1;
}
function D(t, u, n) {
  var l = !1,
    f = s(t, u, n);
  if (null === (t = n(f))) return u;
  if (t.type !== o) {
    if (!A(t, p) && !A(t, C)) return u;
    if (l = !0, null === (t = n(f = s(n(++f), f, n))) && t.type !== o) return 0;
  }
  if (!l) {
    var v = t.value.charCodeAt(0);
    if (v !== p && v !== C) return 0;
  }
  return y(t, l ? 0 : 1, l, f);
}
m.exports = function (n, l) {
  var f = 0;
  if (!n) return 0;
  if (n.type === o) return y(n, 0, !1, f);
  if (n.type === c && n.value.charCodeAt(0) === C) {
    if (!u(n.value, 1, 110)) return 0;
    switch (n.value.length) {
      case 2:
        return D(l(++f), f, l);
      case 3:
        return n.value.charCodeAt(2) !== C ? 0 : y(n = l(f = s(l(++f), f, l)), 0, !0, f);
      default:
        return n.value.charCodeAt(2) !== C ? 0 : y(n, 3, !0, f);
    }
  } else if (n.type === c || A(n, p) && l(f + 1).type === c) {
    if (n.type !== c && (n = l(++f)), null === n || !u(n.value, 0, 110)) return 0;
    switch (n.value.length) {
      case 1:
        return D(l(++f), f, l);
      case 2:
        return n.value.charCodeAt(1) !== C ? 0 : y(n = l(f = s(l(++f), f, l)), 0, !0, f);
      default:
        return n.value.charCodeAt(1) !== C ? 0 : y(n, 2, !0, f);
    }
  } else if (n.type === h) {
    for (var v = n.value.charCodeAt(0), w = v === p || v === C ? 1 : 0, _ = w; _ < n.value.length && t(n.value.charCodeAt(_)); _++);
    return _ === w ? 0 : u(n.value, _, 110) ? _ + 1 === n.value.length ? D(l(++f), f, l) : n.value.charCodeAt(_ + 1) !== C ? 0 : _ + 2 === n.value.length ? y(n = l(f = s(l(++f), f, l)), 0, !0, f) : y(n, _ + 2, !0, f) : 0;
  }
  return 0;
};

}
