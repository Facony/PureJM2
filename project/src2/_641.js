/*!
 * module 641
 * deps: [1,58,456,55,2,441]
 */
export default function __module_641__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.tintColor,
    p = t.style,
    y = (0, o.default)(t, ["tintColor", "style"]),
    v = (0, u.useTheme)().colors;
  return l.createElement(f.Animated.Text, (0, n.default)({
    accessibilityRole: "header",
    "aria-level": "1",
    numberOfLines: 1
  }, y, {
    style: [s.title, {
      color: void 0 === c ? v.text : c
    }, p]
  }));
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, u) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, u, s) : l[u] = t[u];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[3])),
  f = r(d[4]),
  u = r(d[5]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
var s = f.StyleSheet.create({
  title: f.Platform.select({
    ios: {
      fontSize: 17,
      fontWeight: '600'
    },
    android: {
      fontSize: 20,
      fontFamily: 'sans-serif-medium',
      fontWeight: 'normal'
    },
    default: {
      fontSize: 18,
      fontWeight: '500'
    }
  })
});
}
