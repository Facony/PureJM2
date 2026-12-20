/*!
 * module 1276
 * deps: [924,1274]
 */
export default function __module_1276__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = t(function (t) {
    var o = t.length;
    if (0 === o) return NaN;
    var c = 2 - o % 2,
      u = (o - c) / 2;
    return n(Array.prototype.slice.call(t, 0).sort(function (t, n) {
      return t < n ? -1 : t > n ? 1 : 0;
    }).slice(u, u + c));
  });
m.exports = o;

}
