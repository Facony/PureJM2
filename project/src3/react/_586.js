/*!
 * module 586
 * deps: [1,456,55,2]
 */
export default function __module_586__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var l = t.children,
    p = (0, n.default)(t, ["children"]);
  return u.createElement(f.Consumer, null, function (t) {
    return t ? u.createElement(o.View, p, l) : u.createElement(f.Provider, {
      value: !0
    }, u.createElement(c, p, l));
  });
};
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = l(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var p = c ? Object.getOwnPropertyDescriptor(t, f) : null;
      p && (p.get || p.set) ? Object.defineProperty(o, f, p) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[2])),
  o = r(d[3]);
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (l = function (t) {
    return t ? u : n;
  })(t);
}
var c = (0, o.requireNativeComponent)('GestureHandlerRootView'),
  f = u.createContext(!1);

}
