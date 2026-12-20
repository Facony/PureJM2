/*!
 * module 606
 * deps: [1,481,155,156,157,159,162,58,55,2,607,608,609,621,571,569,566,634]
 */
export default function __module_606__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  s = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  h = t(r(d[7])),
  p = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = w(o);
    if (n && n.has(t)) return n.get(t);
    var s = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(s, l, c) : s[l] = t[l];
    }
    s.default = t, n && n.set(t, s);
    return s;
  }(r(d[8])),
  f = r(d[9]),
  y = r(d[10]),
  v = r(d[11]),
  S = r(d[12]),
  b = t(r(d[13])),
  k = r(d[14]),
  I = r(d[15]),
  R = r(d[16]),
  P = t(r(d[17]));
function w(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (w = function (t) {
    return t ? n : o;
  })(t);
}
function H() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var D = Object.freeze({
    options: {}
  }),
  E = function (t, o, n, s, u, l) {
    return t.reduce(function (t, c) {
      var p = (s[c.key] || {}).options,
        y = void 0 === p ? {} : p,
        v = f.StyleSheet.flatten(y.headerStyle || {}),
        b = 'number' == typeof v.height ? v.height : l[c.key],
        k = (0, h.default)({}, o, y.safeAreaInsets),
        I = y.headerStatusBarHeight,
        R = void 0 === I ? n ? 0 : k.top : I;
      return t[c.key] = 'number' == typeof b ? b : (0, S.getDefaultHeaderHeight)(u, R), t;
    }, {});
  },
  C = function (t, o, n) {
    var s = ((null == n ? void 0 : n.options) || {}).gestureDirection,
      u = void 0 === s ? 'modal' === t ? k.ModalTransition.gestureDirection : k.DefaultTransition.gestureDirection : s;
    return (0, P.default)(o, u);
  },
  O = function (t, o, n, s) {
    var u = C(t, {
      width: Math.max(1, n.width),
      height: Math.max(1, n.height)
    }, s);
    return u > 0 ? o.interpolate({
      inputRange: [0, u],
      outputRange: [1, 0]
    }) : o.interpolate({
      inputRange: [u, 0],
      outputRange: [0, 1]
    });
  },
  x = function (t) {
    (0, u.default)(x, t);
    var S,
      P,
      w = (S = x, P = H(), function () {
        var t,
          o = (0, c.default)(S);
        if (P) {
          var n = (0, c.default)(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function x(t) {
      var s;
      (0, n.default)(this, x), (s = w.call(this, t)).handleLayout = function (t) {
        var o = t.nativeEvent.layout,
          n = o.height,
          u = o.width,
          l = {
            width: u,
            height: n
          };
        s.setState(function (t, o) {
          return n === t.layout.height && u === t.layout.width ? null : {
            layout: l,
            headerHeights: E(o.routes, o.insets, o.isParentHeaderShown, t.descriptors, l, t.headerHeights)
          };
        });
      }, s.handleHeaderLayout = function (t) {
        var n = t.route,
          u = t.height;
        s.setState(function (t) {
          var s = t.headerHeights;
          return s[n.key] === u ? null : {
            headerHeights: (0, h.default)({}, s, (0, o.default)({}, n.key, u))
          };
        });
      }, s.getFocusedRoute = function () {
        var t = s.props.state;
        return t.routes[t.index];
      }, s.getPreviousScene = function (t) {
        var o = t.route,
          n = s.props.getPreviousRoute,
          u = s.state.scenes,
          l = n({
            route: o
          });
        if (l) return u.find(function (t) {
          return t.route.key === l.key;
        });
      };
      var u = f.Dimensions.get('window'),
        l = u.height,
        c = void 0 === l ? 0 : l,
        p = u.width,
        y = void 0 === p ? 0 : p;
      return s.state = {
        routes: [],
        scenes: [],
        gestures: {},
        layout: {
          height: c,
          width: y
        },
        descriptors: s.props.descriptors,
        headerHeights: {}
      }, s;
    }
    return (0, s.default)(x, [{
      key: "render",
      value: function () {
        var t = this,
          o = this.props,
          n = o.mode,
          s = o.insets,
          u = o.descriptors,
          l = o.state,
          c = o.routes,
          S = o.closingRouteKeys,
          P = o.onOpenRoute,
          w = o.onCloseRoute,
          H = o.getGesturesEnabled,
          D = o.renderHeader,
          E = o.renderScene,
          C = o.headerMode,
          O = o.isParentHeaderShown,
          x = o.onTransitionStart,
          M = o.onTransitionEnd,
          _ = o.onPageChangeStart,
          T = o.onPageChangeConfirm,
          F = o.onPageChangeCancel,
          j = o.onGestureStart,
          G = o.onGestureEnd,
          L = o.onGestureCancel,
          B = o.detachInactiveScreens,
          N = void 0 === B ? 'web' === f.Platform.OS || v.shouldUseActivityState : B,
          V = this.state,
          W = V.scenes,
          z = V.layout,
          K = V.gestures,
          U = V.headerHeights,
          q = l.routes[l.index],
          J = u[q.key],
          Q = J ? J.options : {},
          X = U[q.key],
          Y = 'modal' === n ? k.ModalTransition : k.DefaultTransition;
        'screen' === C && (Y = (0, h.default)({}, Y, {
          headerStyleInterpolator: I.forNoAnimation
        }));
        for (var Z = Q.safeAreaInsets || {}, $ = Z.top, ee = void 0 === $ ? s.top : $, te = Z.right, re = void 0 === te ? s.right : te, oe = Z.bottom, ne = void 0 === oe ? s.bottom : oe, ae = Z.left, ie = void 0 === ae ? s.left : ae, se = 1, ue = W.length - 1; ue >= 0; ue--) {
          var le = W[ue].descriptor.options.detachPreviousScreen;
          if (!1 !== (void 0 === le ? 'modal' !== n || ue !== W.length - 1 : le)) break;
          se++;
        }
        var de = 'float' === C && this.state.scenes.slice(-2).some(function (t) {
            var o = t.descriptor,
              n = o ? o.options : {},
              s = n.headerTransparent,
              u = n.headerShown;
            return !(!s && !1 !== (void 0 === u || u));
          }),
          ce = 'float' === C ? p.createElement(p.Fragment, {
            key: "header"
          }, D({
            mode: 'float',
            layout: z,
            insets: {
              top: ee,
              right: re,
              bottom: ne,
              left: ie
            },
            scenes: W,
            getPreviousScene: this.getPreviousScene,
            getFocusedRoute: this.getFocusedRoute,
            onContentHeightChange: this.handleHeaderLayout,
            gestureDirection: void 0 !== Q.gestureDirection ? Q.gestureDirection : Y.gestureDirection,
            styleInterpolator: void 0 !== Q.headerStyleInterpolator ? Q.headerStyleInterpolator : Y.headerStyleInterpolator,
            style: [A.floating, de && [{
              height: X
            }, A.absolute]]
          })) : null,
          he = (null == y.screensEnabled ? void 0 : (0, y.screensEnabled)()) && N;
        return p.createElement(p.Fragment, null, de ? null : ce, p.createElement(v.MaybeScreenContainer, {
          enabled: he,
          style: A.container,
          onLayout: this.handleLayout
        }, c.map(function (o, u, l) {
          var c = q.key === o.key,
            y = K[o.key],
            k = W[u],
            I = 1;
          if (v.shouldUseActivityState || 'web' === f.Platform.OS) {
            if (u < l.length - se - 1) I = 0;else {
              var A = W[l.length - 1],
                B = u === l.length - 1 ? 2 : u >= l.length - se ? 1 : 0;
              I = A ? A.progress.current.interpolate({
                inputRange: [0, .99, 1],
                outputRange: [1, 1, B],
                extrapolate: 'clamp'
              }) : 1;
            }
          } else I = k.progress.next ? k.progress.next.interpolate({
            inputRange: [0, .99, 1],
            outputRange: [1, 1, 0],
            extrapolate: 'clamp'
          }) : 1;
          var N = k.descriptor ? k.descriptor.options : {},
            V = N.safeAreaInsets,
            J = N.headerShown,
            Q = void 0 === J || J,
            X = N.headerTransparent,
            Z = N.cardShadowEnabled,
            $ = N.cardOverlayEnabled,
            ee = N.cardOverlay,
            te = N.cardStyle,
            re = N.animationEnabled,
            oe = N.gestureResponseDistance,
            ne = N.gestureVelocityImpact,
            ae = N.gestureDirection,
            ie = void 0 === ae ? Y.gestureDirection : ae,
            ue = N.transitionSpec,
            le = void 0 === ue ? Y.transitionSpec : ue,
            ce = N.cardStyleInterpolator,
            pe = void 0 === ce ? !1 === re ? R.forNoAnimation : Y.cardStyleInterpolator : ce,
            fe = N.headerStyleInterpolator,
            ge = {
              gestureDirection: ie,
              transitionSpec: le,
              cardStyleInterpolator: pe,
              headerStyleInterpolator: void 0 === fe ? Y.headerStyleInterpolator : fe
            };
          if (u !== l.length - 1) {
            var ye = W[u + 1];
            if (ye) {
              var ve = ye.descriptor ? ye.descriptor.options : {},
                Se = ve.animationEnabled,
                me = ve.gestureDirection,
                be = void 0 === me ? Y.gestureDirection : me,
                ke = ve.transitionSpec,
                Ie = void 0 === ke ? Y.transitionSpec : ke,
                Re = ve.cardStyleInterpolator,
                Pe = void 0 === Re ? !1 === Se ? R.forNoAnimation : Y.cardStyleInterpolator : Re,
                we = ve.headerStyleInterpolator;
              ge = {
                gestureDirection: be,
                transitionSpec: Ie,
                cardStyleInterpolator: Pe,
                headerStyleInterpolator: void 0 === we ? Y.headerStyleInterpolator : we
              };
            }
          }
          var He = V || {},
            De = He.top,
            Ee = void 0 === De ? s.top : De,
            Ce = He.right,
            Oe = void 0 === Ce ? s.right : Ce,
            xe = He.bottom,
            Ae = void 0 === xe ? s.bottom : xe,
            Me = He.left,
            _e = void 0 === Me ? s.left : Me,
            Te = 'none' !== C && !1 !== Q ? U[o.key] : 0;
          return p.createElement(v.MaybeScreen, {
            key: o.key,
            style: f.StyleSheet.absoluteFill,
            enabled: he,
            active: I,
            pointerEvents: "box-none"
          }, p.createElement(b.default, (0, h.default)({
            index: u,
            active: u === l.length - 1,
            focused: c,
            closing: S.includes(o.key),
            layout: z,
            gesture: y,
            scene: k,
            safeAreaInsetTop: Ee,
            safeAreaInsetRight: Oe,
            safeAreaInsetBottom: Ae,
            safeAreaInsetLeft: _e,
            cardOverlay: ee,
            cardOverlayEnabled: $,
            cardShadowEnabled: Z,
            cardStyle: te,
            onPageChangeStart: _,
            onPageChangeConfirm: T,
            onPageChangeCancel: F,
            onGestureStart: j,
            onGestureCancel: L,
            onGestureEnd: G,
            gestureResponseDistance: oe,
            headerHeight: Te,
            isParentHeaderShown: O,
            onHeaderHeightChange: t.handleHeaderLayout,
            getPreviousScene: t.getPreviousScene,
            getFocusedRoute: t.getFocusedRoute,
            mode: n,
            headerMode: C,
            headerShown: Q,
            hasAbsoluteHeader: de && !X,
            renderHeader: D,
            renderScene: E,
            onOpenRoute: P,
            onCloseRoute: w,
            onTransitionStart: x,
            onTransitionEnd: M,
            gestureEnabled: 0 !== u && H({
              route: o
            }),
            gestureVelocityImpact: ne
          }, ge)));
        })), de ? ce : null);
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (t, o) {
        if (t.routes === o.routes && t.descriptors === o.descriptors) return null;
        var n = t.routes.reduce(function (n, s) {
          var u = t.descriptors[s.key],
            l = ((null == u ? void 0 : u.options) || {}).animationEnabled;
          return n[s.key] = o.gestures[s.key] || new f.Animated.Value(t.openingRouteKeys.includes(s.key) && !1 !== l ? C(t.mode, o.layout, u) : 0), n;
        }, {});
        return {
          routes: t.routes,
          scenes: t.routes.map(function (s, u, l) {
            var c = l[u - 1],
              h = l[u + 1],
              p = o.scenes[u],
              f = n[s.key],
              y = c ? n[c.key] : void 0,
              v = h ? n[h.key] : void 0,
              S = t.descriptors[s.key] || o.descriptors[s.key] || (p ? p.descriptor : D),
              b = t.descriptors[null == h ? void 0 : h.key] || o.descriptors[null == h ? void 0 : h.key],
              k = t.descriptors[null == c ? void 0 : c.key] || o.descriptors[null == c ? void 0 : c.key],
              I = {
                route: s,
                descriptor: S,
                progress: {
                  current: O(t.mode, f, o.layout, S),
                  next: v ? O(t.mode, v, o.layout, b) : void 0,
                  previous: y ? O(t.mode, y, o.layout, k) : void 0
                },
                __memo: [s, o.layout, S, b, k, f, v, y]
              };
            return p && I.__memo.every(function (t, o) {
              return p.__memo[o] === t;
            }) ? p : I;
          }),
          gestures: n,
          descriptors: t.descriptors,
          headerHeights: E(t.routes, t.insets, t.isParentHeaderShown, o.descriptors, o.layout, o.headerHeights)
        };
      }
    }]), x;
  }(p.Component);
e.default = x;
var A = f.StyleSheet.create({
  container: {
    flex: 1
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  },
  floating: {
    zIndex: 1
  }
});
}
