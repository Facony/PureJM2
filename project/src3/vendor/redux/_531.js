/*!
 * module 531
 * deps: [1,55,442,519]
 */
export default function __module_531__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var t = n.useContext(o.NavigationContext),
    f = n.useContext(u.default);
  return n.useCallback(function (n) {
    if (!n.startsWith('/')) throw new Error("The path must start with '/' (" + n + ").");
    if (void 0 === t) throw new Error("Couldn't find a navigation object. Is your component inside a screen in a navigator?");
    var u = f.options,
      c = null != u && u.getStateFromPath ? u.getStateFromPath(n, u.config) : (0, o.getStateFromPath)(n, null == u ? void 0 : u.config);
    if (!c) throw new Error('Failed to parse the path to a navigation state.');
    for (var l, s = t; l = s.getParent();) s = l;
    var p = (0, o.getActionFromState)(c, null == u ? void 0 : u.config);
    void 0 !== p ? s.dispatch(p) : s.reset(c);
  }, [f, t]);
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = f(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, l, s) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[1])),
  o = r(d[2]),
  u = t(r(d[3]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (f = function (t) {
    return t ? o : n;
  })(t);
}
}
