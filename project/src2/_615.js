/*!
 * module 615
 * deps: [1,58,456,55,2]
 */
export default function __module_615__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.borderless,
    s = void 0 !== c && c,
    p = t.pressColor,
    b = void 0 === p ? 'rgba(0, 0, 0, .32)' : p,
    v = t.style,
    y = t.children,
    O = (0, o.default)(t, ["borderless", "pressColor", "style", "children"]);
  return 'android' === u.Platform.OS && u.Platform.Version >= f ? l.createElement(u.TouchableNativeFeedback, (0, n.default)({}, O, {
    useForeground: u.TouchableNativeFeedback.canUseNativeForeground(),
    background: u.TouchableNativeFeedback.Ripple(b, s)
  }), l.createElement(u.View, {
    style: v
  }, l.Children.only(y))) : l.createElement(u.TouchableOpacity, (0, n.default)({
    style: v
  }, O), y);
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
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, f) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, f, s) : l[f] = t[f];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[3])),
  u = r(d[4]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
var f = 21;
}
