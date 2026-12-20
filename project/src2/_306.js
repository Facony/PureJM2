/*!
 * module 306
 * deps: [8,12,55,307,266]
 */
export default function __module_306__(g,r,i,a,m,e,d) {
var t = r(d[0])(r(d[1])),
  n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var f = o(n);
    if (f && f.has(t)) return f.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, l, p) : u[l] = t[l];
    }
    u.default = t, f && f.set(t, u);
    return u;
  }(r(d[2]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    f = new WeakMap();
  return (o = function (t) {
    return t ? f : n;
  })(t);
}
var f = r(d[3]),
  u = r(d[4]),
  c = n.forwardRef(function (o, u) {
    return n.createElement(f, (0, t.default)({
      scrollEventThrottle: 1e-4
    }, o, {
      ref: u
    }));
  });
m.exports = u(c);

}
