/*!
 * module 423
 * deps: []
 */
export default function __module_423__(g,r,i,a,m,e,d) {
function t(t, n) {
  return t === n ? 0 !== t || 0 !== n || 1 / t == 1 / n : t != t && n != n;
}
e.__esModule = !0, e.default = function (n, u) {
  if (t(n, u)) return !0;
  if ('object' != typeof n || null === n || 'object' != typeof u || null === u) return !1;
  var o = Object.keys(n),
    f = Object.keys(u);
  if (o.length !== f.length) return !1;
  for (var l = 0; l < o.length; l++) if (!Object.prototype.hasOwnProperty.call(u, o[l]) || !t(n[o[l]], u[o[l]])) return !1;
  return !0;
};

}
