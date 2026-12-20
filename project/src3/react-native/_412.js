/*!
 * module 412
 * deps: [160]
 */
export default function __module_412__(g,r,i,a,m,e,d) {
var t = r(d[0]).default;
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    u = new WeakMap();
  return (n = function (t) {
    return t ? u : o;
  })(t);
}
m.exports = function (o, u) {
  if (!u && o && o.__esModule) return o;
  if (null === o || "object" !== t(o) && "function" != typeof o) return {
    default: o
  };
  var f = n(u);
  if (f && f.has(o)) return f.get(o);
  var p = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in o) if ("default" !== l && Object.prototype.hasOwnProperty.call(o, l)) {
    var s = c ? Object.getOwnPropertyDescriptor(o, l) : null;
    s && (s.get || s.set) ? Object.defineProperty(p, l, s) : p[l] = o[l];
  }
  return p.default = o, f && f.set(o, p), p;
}, m.exports.default = m.exports, m.exports.__esModule = !0;

}
