/*!
 * module 659
 * deps: [481]
 */
export default function __module_659__(g,r,i,a,m,e,d) {
var t = r(d[0]);
function o(t, o) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(t);
    o && (c = c.filter(function (o) {
      return Object.getOwnPropertyDescriptor(t, o).enumerable;
    })), n.push.apply(n, c);
  }
  return n;
}
m.exports = function (n) {
  for (var c = 1; c < arguments.length; c++) {
    var p = null != arguments[c] ? arguments[c] : {};
    c % 2 ? o(Object(p), !0).forEach(function (o) {
      t(n, o, p[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(p)) : o(Object(p)).forEach(function (t) {
      Object.defineProperty(n, t, Object.getOwnPropertyDescriptor(p, t));
    });
  }
  return n;
}, m.exports.default = m.exports, m.exports.__esModule = !0;

}
