/*!
 * module 618
 * deps: [1,58,456,55,2,441]
 */
export default function __module_618__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.style,
    h = (0, n.default)(t, ["style"]),
    p = (0, f.useTheme)().colors;
  return l.createElement(u.Animated.View, (0, o.default)({
    style: [s.container, {
      backgroundColor: p.card,
      borderBottomColor: p.border,
      shadowColor: p.border
    }, c]
  }, h));
};
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = c(o);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, f) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, f, s) : l[f] = t[f];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[3])),
  u = r(d[4]),
  f = r(d[5]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (c = function (t) {
    return t ? n : o;
  })(t);
}
var s = u.StyleSheet.create({
  container: (0, o.default)({
    flex: 1
  }, u.Platform.select({
    android: {
      elevation: 4
    },
    ios: {
      shadowOpacity: .85,
      shadowRadius: 0,
      shadowOffset: {
        width: 0,
        height: u.StyleSheet.hairlineWidth
      }
    },
    default: {
      borderBottomWidth: u.StyleSheet.hairlineWidth
    }
  }))
});

}
