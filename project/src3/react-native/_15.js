/*!
 * module 15
 * deps: []
 */
export default function __module_15__(g,r,i,a,m,e,d) {
m.exports = function (t, l) {
  var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (null != n) {
    var o,
      u,
      f = [],
      y = !0,
      p = !1;
    try {
      for (n = n.call(t); !(y = (o = n.next()).done) && (f.push(o.value), !l || f.length !== l); y = !0);
    } catch (t) {
      p = !0, u = t;
    } finally {
      try {
        y || null == n.return || n.return();
      } finally {
        if (p) throw u;
      }
    }
    return f;
  }
}, m.exports.default = m.exports, m.exports.__esModule = !0;

}
