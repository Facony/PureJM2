/*!
 * module 1064
 * deps: [1,456,55,2,1035]
 */
export default function __module_1064__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.style,
    s = t.onPress,
    p = t.testID,
    y = t.children,
    h = (0, o.useMemo)(function () {
      c.width, c.height;
      var t = (0, n.default)(c, ["width", "height"]);
      return [l.container, t];
    }, [c]),
    v = 'function' == typeof s ? f.default : u.View;
  return o.default.createElement(v, {
    style: h,
    onPress: s,
    testID: p
  }, y);
};
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, l, s) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  f = t(r(d[4]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
var l = u.StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    justifyContent: 'center'
  }
});

}
