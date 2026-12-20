/*!
 * module 456
 * deps: [418]
 */
export default function __module_456__(g,r,i,a,m,e,d) {
var t = r(d[0]);
m.exports = function (o, n) {
  if (null == o) return {};
  var l,
    p,
    s = t(o, n);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(o);
    for (p = 0; p < u.length; p++) l = u[p], n.indexOf(l) >= 0 || Object.prototype.propertyIsEnumerable.call(o, l) && (s[l] = o[l]);
  }
  return s;
}, m.exports.default = m.exports, m.exports.__esModule = !0;

}
