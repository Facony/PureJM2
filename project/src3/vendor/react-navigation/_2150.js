/*!
 * module 2150
 * deps: [1,459,441,55,607,2151]
 */
export default function __module_2150__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var f = t.backButtonImage,
    h = t.backButtonInCustomView,
    s = t.direction,
    S = t.headerBackTitle,
    k = t.headerBackTitleStyle,
    y = void 0 === k ? {} : k,
    v = t.headerBackTitleVisible,
    b = void 0 === v || v,
    T = t.headerCenter,
    p = t.headerHideBackButton,
    B = t.headerHideShadow,
    C = t.headerLargeStyle,
    w = void 0 === C ? {} : C,
    F = t.headerLargeTitle,
    H = t.headerLargeTitleHideShadow,
    O = t.headerLargeTitleStyle,
    E = void 0 === O ? {} : O,
    j = t.headerLeft,
    I = t.headerRight,
    W = t.headerShown,
    z = t.headerStyle,
    L = void 0 === z ? {} : z,
    P = t.headerTintColor,
    V = t.headerTitle,
    _ = t.headerTitleStyle,
    M = void 0 === _ ? {} : _,
    A = t.headerTopInsetEnabled,
    D = void 0 === A || A,
    R = t.headerTranslucent,
    x = t.route,
    q = t.screenOrientation,
    G = t.statusBarAnimation,
    J = t.statusBarHidden,
    K = t.statusBarStyle,
    N = t.title,
    Q = (0, n.useTheme)().colors,
    U = null != P ? P : Q.primary,
    X = (0, u.processFonts)([y.fontFamily, E.fontFamily, M.fontFamily]),
    Y = (0, o.default)(X, 3),
    Z = Y[0],
    $ = Y[1],
    ee = Y[2];
  return l.createElement(c.ScreenStackHeaderConfig, {
    backButtonInCustomView: h,
    backgroundColor: L.backgroundColor ? L.backgroundColor : Q.card,
    backTitle: b ? S : ' ',
    backTitleFontFamily: Z,
    backTitleFontSize: y.fontSize,
    blurEffect: L.blurEffect,
    color: U,
    direction: s,
    hidden: !1 === W,
    hideBackButton: p,
    hideShadow: B,
    largeTitle: F,
    largeTitleBackgroundColor: w.backgroundColor,
    largeTitleColor: E.color,
    largeTitleFontFamily: $,
    largeTitleFontSize: E.fontSize,
    largeTitleFontWeight: E.fontWeight,
    largeTitleHideShadow: H,
    screenOrientation: q,
    statusBarAnimation: G,
    statusBarHidden: J,
    statusBarStyle: K,
    title: void 0 !== V ? V : void 0 !== N ? N : x.name,
    titleColor: void 0 !== M.color ? M.color : void 0 !== P ? P : Q.text,
    titleFontFamily: ee,
    titleFontSize: M.fontSize,
    titleFontWeight: M.fontWeight,
    topInsetEnabled: D,
    translucent: !0 === R
  }, void 0 !== I ? l.createElement(c.ScreenStackHeaderRightView, null, I({
    tintColor: U
  })) : null, void 0 !== f ? l.createElement(c.ScreenStackHeaderBackButtonImage, {
    key: "backImage",
    source: f
  }) : null, void 0 !== j ? l.createElement(c.ScreenStackHeaderLeftView, null, j({
    tintColor: U
  })) : null, void 0 !== T ? l.createElement(c.ScreenStackHeaderCenterView, null, T({
    tintColor: U
  })) : null);
};
var o = t(r(d[1])),
  n = r(d[2]),
  l = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = f(o);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var h = c ? Object.getOwnPropertyDescriptor(t, u) : null;
      h && (h.get || h.set) ? Object.defineProperty(l, u, h) : l[u] = t[u];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[3])),
  c = r(d[4]),
  u = r(d[5]);
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (f = function (t) {
    return t ? n : o;
  })(t);
}
}
