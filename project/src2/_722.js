/*!
 * module 722
 * deps: []
 */
export default function __module_722__(g,r,i,a,m,e,d) {
var t = Object.prototype.hasOwnProperty;
function n(t, n) {
  return t === n ? 0 !== t || 0 !== n || 1 / t == 1 / n : t != t && n != n;
}
m.exports = function (o, u) {
  if (n(o, u)) return !0;
  if ('object' != typeof o || null === o || 'object' != typeof u || null === u) return !1;
  var c = Object.keys(o),
    f = Object.keys(u);
  if (c.length !== f.length) return !1;
  for (var l = 0; l < c.length; l++) if (!t.call(u, c[l]) || !n(o[c[l]], u[c[l]])) return !1;
  return !0;
};

}
