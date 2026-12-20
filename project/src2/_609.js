/*!
 * module 609
 * deps: [1,456,459,55,2,610,618,619,620]
 */
export default function __module_609__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = l.useState(void 0),
    S = (0, n.default)(c, 2),
    R = S[0],
    v = S[1],
    w = l.useState(void 0),
    C = (0, n.default)(w, 2),
    B = C[0],
    E = C[1],
    T = l.useContext(u.default),
    L = (0, f.default)(function (t, o, n, l, h, s, b) {
      return t({
        current: {
          progress: n
        },
        next: l && {
          progress: l
        },
        layouts: {
          header: {
            height: b,
            width: o.width
          },
          screen: o,
          title: h,
          leftLabel: s
        }
      });
    }),
    W = t.scene,
    x = t.layout,
    k = t.insets,
    O = t.title,
    P = t.leftLabel,
    H = t.onGoBack,
    A = t.headerTitle,
    j = t.headerTitleAlign,
    V = void 0 === j ? h.Platform.select({
      ios: 'center',
      default: 'left'
    }) : j,
    I = t.headerLeft,
    F = void 0 === I ? H ? function (t) {
      return l.createElement(s.default, t);
    } : void 0 : I,
    M = t.headerTransparent,
    _ = t.headerTintColor,
    D = t.headerBackground,
    z = t.headerRight,
    G = t.headerBackImage,
    q = t.headerBackTitle,
    J = t.headerBackTitleVisible,
    K = t.headerTruncatedBackTitle,
    N = t.headerPressColorAndroid,
    Q = t.headerBackAccessibilityLabel,
    U = t.headerBackAllowFontScaling,
    X = t.headerTitleAllowFontScaling,
    Y = t.headerTitleStyle,
    Z = t.headerBackTitleStyle,
    $ = t.headerLeftContainerStyle,
    ee = t.headerRightContainerStyle,
    te = t.headerTitleContainerStyle,
    re = t.headerStyle,
    oe = t.headerStatusBarHeight,
    de = void 0 === oe ? T ? 0 : k.top : oe,
    ie = t.styleInterpolator,
    ae = p(x, de),
    ne = h.StyleSheet.flatten(re || {}),
    le = ne.height,
    he = void 0 === le ? ae : le,
    se = ne.minHeight,
    be = ne.maxHeight,
    ue = ne.backgroundColor,
    fe = ne.borderBottomColor,
    ce = ne.borderBottomEndRadius,
    ge = ne.borderBottomLeftRadius,
    pe = ne.borderBottomRightRadius,
    ye = ne.borderBottomStartRadius,
    me = ne.borderBottomWidth,
    Se = ne.borderColor,
    Re = ne.borderEndColor,
    ve = ne.borderEndWidth,
    we = ne.borderLeftColor,
    Ce = ne.borderLeftWidth,
    Be = ne.borderRadius,
    Ee = ne.borderRightColor,
    Te = ne.borderRightWidth,
    Le = ne.borderStartColor,
    We = ne.borderStartWidth,
    xe = ne.borderStyle,
    ke = ne.borderTopColor,
    Oe = ne.borderTopEndRadius,
    Pe = ne.borderTopLeftRadius,
    He = ne.borderTopRightRadius,
    Ae = ne.borderTopStartRadius,
    je = ne.borderTopWidth,
    Ve = ne.borderWidth,
    Ie = ne.boxShadow,
    Fe = ne.elevation,
    Me = ne.shadowColor,
    _e = ne.shadowOffset,
    De = ne.shadowOpacity,
    ze = ne.shadowRadius,
    Ge = ne.opacity,
    qe = ne.transform,
    Je = ((0, o.default)(ne, ["height", "minHeight", "maxHeight", "backgroundColor", "borderBottomColor", "borderBottomEndRadius", "borderBottomLeftRadius", "borderBottomRightRadius", "borderBottomStartRadius", "borderBottomWidth", "borderColor", "borderEndColor", "borderEndWidth", "borderLeftColor", "borderLeftWidth", "borderRadius", "borderRightColor", "borderRightWidth", "borderStartColor", "borderStartWidth", "borderStyle", "borderTopColor", "borderTopEndRadius", "borderTopLeftRadius", "borderTopRightRadius", "borderTopStartRadius", "borderTopWidth", "borderWidth", "boxShadow", "elevation", "shadowColor", "shadowOffset", "shadowOpacity", "shadowRadius", "opacity", "transform"]), {
      backgroundColor: ue,
      borderBottomColor: fe,
      borderBottomEndRadius: ce,
      borderBottomLeftRadius: ge,
      borderBottomRightRadius: pe,
      borderBottomStartRadius: ye,
      borderBottomWidth: me,
      borderColor: Se,
      borderEndColor: Re,
      borderEndWidth: ve,
      borderLeftColor: we,
      borderLeftWidth: Ce,
      borderRadius: Be,
      borderRightColor: Ee,
      borderRightWidth: Te,
      borderStartColor: Le,
      borderStartWidth: We,
      borderStyle: xe,
      borderTopColor: ke,
      borderTopEndRadius: Oe,
      borderTopLeftRadius: Pe,
      borderTopRightRadius: He,
      borderTopStartRadius: Ae,
      borderTopWidth: je,
      borderWidth: Ve,
      boxShadow: Ie,
      elevation: Fe,
      shadowColor: Me,
      shadowOffset: _e,
      shadowOpacity: De,
      shadowRadius: ze,
      opacity: Ge,
      transform: qe
    });
  for (var Ke in Je) void 0 === Je[Ke] && delete Je[Ke];
  var Ne = L(ie, x, W.progress.current, W.progress.next, B, P ? R : void 0, 'number' == typeof he ? he : ae),
    Qe = Ne.titleStyle,
    Ue = Ne.leftButtonStyle,
    Xe = Ne.leftLabelStyle,
    Ye = Ne.rightButtonStyle,
    Ze = Ne.backgroundStyle,
    $e = F ? F({
      backImage: G,
      pressColorAndroid: N,
      accessibilityLabel: Q,
      allowFontScaling: U,
      onPress: H,
      labelVisible: J,
      label: void 0 !== q ? q : P,
      truncatedLabel: K,
      labelStyle: [Xe, Z],
      onLabelLayout: function (t) {
        var o = t.nativeEvent.layout,
          n = o.height,
          l = o.width;
        if (R && n === R.height && l === R.width) return;
        v({
          height: n,
          width: l
        });
      },
      screenLayout: x,
      titleLayout: B,
      tintColor: _,
      canGoBack: Boolean(H)
    }) : null,
    et = z ? z({
      tintColor: _
    }) : null;
  return l.createElement(l.Fragment, null, l.createElement(h.Animated.View, {
    pointerEvents: "box-none",
    style: [h.StyleSheet.absoluteFill, {
      zIndex: 0
    }, Ze]
  }, D ? D({
    style: Je
  }) : M ? null : l.createElement(b.default, {
    style: Je
  })), l.createElement(h.Animated.View, {
    pointerEvents: "box-none",
    style: [{
      height: he,
      minHeight: se,
      maxHeight: be,
      opacity: Ge,
      transform: qe
    }]
  }, l.createElement(h.View, {
    pointerEvents: "none",
    style: {
      height: de
    }
  }), l.createElement(h.View, {
    pointerEvents: "box-none",
    style: y.content
  }, $e ? l.createElement(h.Animated.View, {
    pointerEvents: "box-none",
    style: [y.left, {
      left: k.left
    }, Ue, $]
  }, $e) : null, l.createElement(h.Animated.View, {
    pointerEvents: "box-none",
    style: ['left' === V ? {
      position: 'absolute',
      left: ($e ? 72 : 16) + k.left,
      right: (et ? 72 : 16) + k.right
    } : {
      marginHorizontal: ($e ? 32 : 16) + ($e && !1 !== J ? 40 : 0) + Math.max(k.left, k.right)
    }, Qe, te]
  }, A({
    children: O,
    onLayout: function (t) {
      var o = t.nativeEvent.layout,
        n = o.height,
        l = o.width;
      E(function (t) {
        return t && n === t.height && l === t.width ? t : {
          height: n,
          width: l
        };
      });
    },
    allowFontScaling: X,
    tintColor: _,
    style: Y
  })), et ? l.createElement(h.Animated.View, {
    pointerEvents: "box-none",
    style: [y.right, {
      right: k.right
    }, Ye, ee]
  }, et) : null)));
}, e.getDefaultHeaderHeight = void 0;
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
      h = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var b = h ? Object.getOwnPropertyDescriptor(t, s) : null;
      b && (b.get || b.set) ? Object.defineProperty(l, s, b) : l[s] = t[s];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[3])),
  h = r(d[4]),
  s = t(r(d[5])),
  b = t(r(d[6])),
  u = t(r(d[7])),
  f = t(r(d[8]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (c = function (t) {
    return t ? n : o;
  })(t);
}
var p = function (t, o) {
  var n = t.width > t.height;
  return ('ios' === h.Platform.OS ? n && !h.Platform.isPad ? 32 : 44 : 'android' === h.Platform.OS ? 56 : 64) + o;
};
e.getDefaultHeaderHeight = p;
var y = h.StyleSheet.create({
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  left: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  right: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'flex-end'
  }
});
}
