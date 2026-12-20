/*!
 * module 386
 * deps: [8,49,173,99,109]
 */
export default function __module_386__(g,r,i,a,m,e,d) {
var t,
  n = r(d[0]);
n(r(d[1])), n(r(d[2])), function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = o(n);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
  }
  f.default = t, u && u.set(t, f);
}(r(d[3])), r(d[4]);
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
t = {
  ignoreLogs: function (t) {},
  ignoreAllLogs: function (t) {},
  install: function () {},
  uninstall: function () {}
}, m.exports = t;

}
