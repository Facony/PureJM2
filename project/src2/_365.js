/*!
 * module 365
 * deps: [8,55,137]
 */
export default function __module_365__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = u(n);
    if (o && o.has(t)) return o.get(t);
    var f = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
      var l = c ? Object.getOwnPropertyDescriptor(t, p) : null;
      l && (l.get || l.set) ? Object.defineProperty(f, p, l) : f[p] = t[p];
    }
    f.default = t, o && o.set(t, f);
    return f;
  }(r(d[1])),
  o = t(r(d[2]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
var f = n.createContext(o.default);
m.exports = f;

}
