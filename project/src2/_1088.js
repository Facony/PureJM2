/*!
 * module 1088
 * deps: [929,925]
 */
export default function __module_1088__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]);
m.exports = function h(l, o, u) {
  return function () {
    for (var f = [], c = 0, p = l, v = 0; v < o.length || c < arguments.length;) {
      var s;
      v < o.length && (!t(o[v]) || c >= arguments.length) ? s = o[v] : (s = arguments[c], c += 1), f[v] = s, t(s) || (p -= 1), v += 1;
    }
    return p <= 0 ? u.apply(this, f) : n(p, h(l, f, u));
  };
};

}
