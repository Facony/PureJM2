/*!
 * module 530
 * deps: [1,55,2,442,531]
 */
export default function __module_530__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var l = t.to,
    c = t.action,
    s = n.useContext(u.NavigationHelpersContext),
    p = (0, f.default)();
  return {
    href: l,
    accessibilityRole: 'link',
    onPress: function (t) {
      var n,
        u = !1;
      if ('web' === o.Platform.OS && t ? t.defaultPrevented || t.metaKey || t.altKey || t.ctrlKey || t.shiftKey || null != t.button && 0 !== t.button || ![void 0, null, '', 'self'].includes(null == (n = t.currentTarget) ? void 0 : n.target) || (t.preventDefault(), u = !0) : u = !t || !t.defaultPrevented, u) if (c) {
        if (!s) throw new Error("Couldn't find a navigation object.");
        s.dispatch(c);
      } else {
        if ('string' != typeof l) throw new Error("To 'to' option is invalid (found '" + String(l) + "'. It must be a valid string for navigation.");
        p(l);
      }
    }
  };
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = l(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[1])),
  o = r(d[2]),
  u = r(d[3]),
  f = t(r(d[4]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
}
