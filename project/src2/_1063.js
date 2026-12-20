/*!
 * module 1063
 * deps: [55,2]
 */
export default function __module_1063__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (o) {
  var c = o.alt,
    l = o.source,
    f = o.imageStyle,
    s = o.dimensions,
    p = o.onError,
    y = (0, t.useCallback)(function (t) {
      var n = t.nativeEvent.error;
      return p(n);
    }, [p]);
  return t.default.createElement(n.Image, {
    accessibilityRole: "image",
    accessibilityLabel: c,
    source: l,
    onError: y,
    style: [u, s, f],
    testID: "image-success"
  });
};
var t = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = o(n);
    if (u && u.has(t)) return u.get(t);
    var c = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      s && (s.get || s.set) ? Object.defineProperty(c, f, s) : c[f] = t[f];
    }
    c.default = t, u && u.set(t, c);
    return c;
  }(r(d[0])),
  n = r(d[1]);
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
var u = {
  resizeMode: 'cover'
};

}
