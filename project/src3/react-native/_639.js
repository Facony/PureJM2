/*!
 * module 639
 * deps: [1,55,2,441,640,569,637]
 */
export default function __module_639__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var v = t.mode,
    p = t.scenes,
    y = t.layout,
    h = t.insets,
    b = t.getPreviousScene,
    w = t.getFocusedRoute,
    E = t.onContentHeightChange,
    O = t.gestureDirection,
    P = t.styleInterpolator,
    S = t.style,
    j = w(),
    k = n.useContext(c.default);
  return n.createElement(o.Animated.View, {
    pointerEvents: "box-none",
    style: S
  }, p.slice(-3).map(function (t, c, p) {
    var w;
    if ('screen' === v && c !== p.length - 1 || !t) return null;
    var S = t.descriptor.options || {},
      _ = S.header,
      x = S.headerShown,
      C = void 0 === x || x,
      M = S.headerTransparent;
    if (!C) return null;
    var A = j.key === t.route.key,
      D = null != (w = b({
        route: t.route
      })) ? w : k,
      N = p[c - 1],
      R = p[c + 1],
      W = (null == N ? void 0 : N.descriptor.options) || {},
      F = W.headerShown,
      H = void 0 === F || F,
      I = (null == R ? void 0 : R.descriptor.options) || {},
      L = I.headerShown,
      V = void 0 === L || L,
      z = !1 === H && !R || !1 === V,
      T = {
        mode: v,
        layout: y,
        insets: h,
        scene: t,
        previous: D,
        navigation: t.descriptor.navigation,
        styleInterpolator: 'float' === v ? z ? 'vertical' === O || 'vertical-inverted' === O ? s.forSlideUp : 'horizontal-inverted' === O ? s.forSlideRight : s.forSlideLeft : P : s.forNoAnimation
      };
    return n.createElement(l.NavigationContext.Provider, {
      key: t.route.key,
      value: t.descriptor.navigation
    }, n.createElement(l.NavigationRouteContext.Provider, {
      value: t.route
    }, n.createElement(o.View, {
      onLayout: E ? function (n) {
        var o = n.nativeEvent.layout.height;
        E({
          route: t.route,
          height: o
        });
      } : void 0,
      pointerEvents: A ? 'box-none' : 'none',
      accessibilityElementsHidden: !A,
      importantForAccessibility: A ? 'auto' : 'no-hide-descendants',
      style: 'float' === v && !A || M ? f.header : null
    }, void 0 !== _ ? _(T) : n.createElement(u.default, T))));
  }));
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, s, c) : l[s] = t[s];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[1])),
  o = r(d[2]),
  l = r(d[3]),
  u = t(r(d[4])),
  s = r(d[5]),
  c = t(r(d[6]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
var f = o.StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  }
});
}
