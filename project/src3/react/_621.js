/*!
 * module 621
 * deps: [1,459,55,2,441,622,636,619,637]
 */
export default function __module_621__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, s, c) : l[s] = t[s];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[2])),
  l = r(d[3]),
  u = r(d[4]),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  v = t(r(d[8]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (p = function (t) {
    return t ? o : n;
  })(t);
}
var y = .1;
var h = o.memo(function (t) {
  var p = t.active,
    h = t.cardOverlay,
    S = t.cardOverlayEnabled,
    E = t.cardShadowEnabled,
    P = t.cardStyle,
    O = t.cardStyleInterpolator,
    w = t.closing,
    x = t.gesture,
    C = t.focused,
    I = t.gestureDirection,
    D = t.gestureEnabled,
    H = t.gestureResponseDistance,
    j = t.gestureVelocityImpact,
    R = t.getPreviousScene,
    A = t.getFocusedRoute,
    G = t.mode,
    M = t.headerMode,
    T = t.headerShown,
    _ = t.headerStyleInterpolator,
    k = t.hasAbsoluteHeader,
    L = t.headerHeight,
    F = t.onHeaderHeightChange,
    V = t.isParentHeaderShown,
    W = t.index,
    B = t.layout,
    q = t.onCloseRoute,
    z = t.onOpenRoute,
    J = t.onPageChangeCancel,
    K = t.onPageChangeConfirm,
    N = t.onPageChangeStart,
    Q = t.onGestureCancel,
    U = t.onGestureEnd,
    X = t.onGestureStart,
    Y = t.onTransitionEnd,
    Z = t.onTransitionStart,
    $ = t.renderHeader,
    ee = t.renderScene,
    te = t.safeAreaInsetBottom,
    ne = t.safeAreaInsetLeft,
    re = t.safeAreaInsetRight,
    oe = t.safeAreaInsetTop,
    ae = t.scene,
    le = t.transitionSpec,
    ue = {
      top: oe,
      right: re,
      bottom: te,
      left: ne
    },
    se = (0, u.useTheme)().colors,
    ie = o.useState('box-none'),
    ce = (0, n.default)(ie, 2),
    de = ce[0],
    fe = ce[1];
  o.useEffect(function () {
    var t,
      n = null == (t = ae.progress.next) ? void 0 : null == t.addListener ? void 0 : t.addListener(function (t) {
        var n = t.value;
        fe(n <= y ? 'box-none' : 'none');
      });
    return function () {
      var t;
      n && (null == (t = ae.progress.next) || null == t.removeListener || t.removeListener(n));
    };
  }, [de, ae.progress.next]);
  var ge = 'none' !== M && !1 !== T,
    ve = R({
      route: ae.route
    });
  return o.createElement(s.default, {
    index: W,
    gestureDirection: I,
    layout: B,
    insets: ue,
    gesture: x,
    current: ae.progress.current,
    next: ae.progress.next,
    closing: w,
    onOpen: function () {
      var t = ae.route;
      null == Y || Y({
        route: t
      }, !1), z({
        route: t
      });
    },
    onClose: function () {
      var t = ae.route;
      null == Y || Y({
        route: t
      }, !0), q({
        route: t
      });
    },
    overlay: h,
    overlayEnabled: S,
    shadowEnabled: E,
    onTransition: function (t) {
      var n = t.closing,
        o = t.gesture,
        l = ae.route;
      o ? p && n ? null == K || K(!1) : null == J || J() : null == K || K(!0), null == Z || Z({
        route: l
      }, n);
    },
    onGestureBegin: function () {
      var t = ae.route;
      null == N || N(), null == X || X({
        route: t
      });
    },
    onGestureCanceled: function () {
      var t = ae.route;
      null == J || J(), null == Q || Q({
        route: t
      });
    },
    onGestureEnd: function () {
      var t = ae.route;
      null == U || U({
        route: t
      });
    },
    gestureEnabled: D,
    gestureResponseDistance: H,
    gestureVelocityImpact: j,
    transitionSpec: le,
    styleInterpolator: O,
    accessibilityElementsHidden: !C,
    importantForAccessibility: C ? 'auto' : 'no-hide-descendants',
    pointerEvents: p ? 'box-none' : de,
    pageOverflowEnabled: 'screen' === M && 'card' === G,
    containerStyle: k ? {
      marginTop: L
    } : null,
    contentStyle: [{
      backgroundColor: se.background
    }, P],
    style: [{
      overflow: p ? void 0 : 'hidden'
    }, l.StyleSheet.absoluteFill]
  }, o.createElement(l.View, {
    style: b.container
  }, o.createElement(l.View, {
    style: b.scene
  }, o.createElement(v.default.Provider, {
    value: ve
  }, o.createElement(f.default.Provider, {
    value: V || ge
  }, o.createElement(c.default.Provider, {
    value: L
  }, ee({
    route: ae.route
  }))))), 'screen' === M ? $({
    mode: 'screen',
    layout: B,
    insets: ue,
    scenes: [ve, ae],
    getPreviousScene: R,
    getFocusedRoute: A,
    gestureDirection: I,
    styleInterpolator: _,
    onContentHeightChange: F
  }) : null));
});
e.default = h;
var b = l.StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column-reverse'
  },
  scene: {
    flex: 1
  }
});
}
