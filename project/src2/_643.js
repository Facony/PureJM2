/*!
 * module 643
 * deps: [1,58,55,574,567]
 */
export default function __module_643__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = t.children;
  return o.createElement(u.SafeAreaConsumer, null, function (t) {
    return t ? n : o.createElement(u.SafeAreaProvider, {
      initialSafeAreaInsets: c
    }, n);
  });
};
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = l(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, c, p) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  f = r(d[4]);
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
var c = (0, n.default)({
  top: (0, f.getStatusBarHeight)(!0),
  bottom: (0, f.getBottomSpace)(),
  right: 0,
  left: 0
}, u.initialWindowSafeAreaInsets);

}
