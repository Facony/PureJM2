/*!
 * module 36
 * deps: [37]
 */
export default function __module_36__(g,r,i,a,m,e,d) {
var t = r(d[0]);
m.exports = function (o, n) {
  if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function");
  o.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: o,
      writable: !0,
      configurable: !0
    }
  }), n && t(o, n);
}, m.exports.default = m.exports, m.exports.__esModule = !0;

}
