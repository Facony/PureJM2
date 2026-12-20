/*!
 * module 38
 * deps: [39,40]
 */
export default function __module_38__(g,r,i,a,m,e,d) {
var o = r(d[0]).default,
  t = r(d[1]);
m.exports = function (n, u) {
  if (u && ("object" === o(u) || "function" == typeof u)) return u;
  if (void 0 !== u) throw new TypeError("Derived constructors may only return object or undefined");
  return t(n);
}, m.exports.default = m.exports, m.exports.__esModule = !0;
}
