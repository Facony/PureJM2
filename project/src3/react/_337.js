/*!
 * module 337
 * deps: [8,3,84,2,55]
 */
export default function __module_337__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, s) {
  var c = null != n ? n : {},
    f = c.color,
    p = c.borderless,
    v = c.radius,
    P = !0 === p;
  return (0, u.useMemo)(function () {
    if ('android' === l.Platform.OS && l.Platform.Version >= 21 && (null != f || P || null != v)) {
      var n = (0, l.processColor)(f);
      return (0, t.default)(null == n || 'number' == typeof n, 'Unexpected color given for Ripple color'), {
        viewProps: {
          nativeBackgroundAndroid: {
            type: 'RippleAndroid',
            color: n,
            borderless: P,
            rippleRadius: v
          }
        },
        onPressIn: function (n) {
          var t,
            l,
            u = s.current;
          null != u && (o.Commands.setPressed(u, !0), o.Commands.hotspotUpdate(u, null != (t = n.nativeEvent.locationX) ? t : 0, null != (l = n.nativeEvent.locationY) ? l : 0));
        },
        onPressMove: function (n) {
          var t,
            l,
            u = s.current;
          null != u && o.Commands.hotspotUpdate(u, null != (t = n.nativeEvent.locationX) ? t : 0, null != (l = n.nativeEvent.locationY) ? l : 0);
        },
        onPressOut: function (n) {
          var t = s.current;
          null != t && o.Commands.setPressed(t, !1);
        }
      };
    }
    return null;
  }, [f, P, v, s]);
};
var t = n(r(d[1])),
  o = r(d[2]),
  l = r(d[3]),
  u = function (n, t) {
    if (!t && n && n.__esModule) return n;
    if (null === n || "object" != typeof n && "function" != typeof n) return {
      default: n
    };
    var o = s(t);
    if (o && o.has(n)) return o.get(n);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in n) if ("default" !== c && Object.prototype.hasOwnProperty.call(n, c)) {
      var f = u ? Object.getOwnPropertyDescriptor(n, c) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, c, f) : l[c] = n[c];
    }
    l.default = n, o && o.set(n, l);
    return l;
  }(r(d[4]));
function s(n) {
  if ("function" != typeof WeakMap) return null;
  var t = new WeakMap(),
    o = new WeakMap();
  return (s = function (n) {
    return n ? o : t;
  })(n);
}

}
