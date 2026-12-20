/*!
 * module 604
 * deps: [1,58,155,156,157,159,162,55,3,2,587,584]
 */
export default function __module_604__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  p = t(r(d[6])),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = y(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var p = s ? Object.getOwnPropertyDescriptor(t, u) : null;
      p && (p.get || p.set) ? Object.defineProperty(l, u, p) : l[u] = t[u];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[7])),
  f = t(r(d[8])),
  w = r(d[9]),
  h = r(d[10]),
  v = r(d[11]);
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (y = function (t) {
    return t ? o : n;
  })(t);
}
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var b = .05,
  V = 'Idle',
  A = 'Dragging',
  D = 'Settling',
  E = function (t) {
    (0, s.default)(R, t);
    var n,
      y,
      E = (n = R, y = S(), function () {
        var t,
          o = (0, p.default)(n);
        if (y) {
          var l = (0, p.default)(this).constructor;
          t = Reflect.construct(o, arguments, l);
        } else t = o.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function R(t) {
      var n;
      (0, o.default)(this, R), (n = E.call(this, t)).accessibilityIsModalView = c.createRef(), n.pointerEventsView = c.createRef(), n.panGestureHandler = c.createRef(), n.drawerShown = !1, n.updateAnimatedEvent = function (t, o) {
        var l = t.drawerPosition,
          s = t.drawerWidth,
          u = t.drawerType,
          p = o.dragX,
          c = o.touchX,
          f = o.drawerTranslation,
          h = o.containerWidth,
          v = p,
          y = c;
        'left' !== l ? (v = w.Animated.multiply(new w.Animated.Value(-1), p), y = w.Animated.add(new w.Animated.Value(h), w.Animated.multiply(new w.Animated.Value(-1), c)), c.setValue(h)) : c.setValue(0);
        var S = v;
        if ('front' === u) {
          var b = w.Animated.add(y, w.Animated.multiply(new w.Animated.Value(-1), v)).interpolate({
            inputRange: [s - 1, s, s + 1],
            outputRange: [0, 0, 1]
          });
          S = w.Animated.add(v, b);
        }
        n.openValue = w.Animated.add(S, f).interpolate({
          inputRange: [0, s],
          outputRange: [0, 1],
          extrapolate: 'clamp'
        });
        var V = {
          useNativeDriver: t.useNativeAnimations
        };
        n.props.onDrawerSlide && (V.listener = function (t) {
          var o = Math.floor(Math.abs(t.nativeEvent.translationX)) / n.state.containerWidth;
          null == n.props.onDrawerSlide || n.props.onDrawerSlide(o);
        }), n.onGestureEvent = w.Animated.event([{
          nativeEvent: {
            translationX: p,
            x: c
          }
        }], V);
      }, n.handleContainerLayout = function (t) {
        var o = t.nativeEvent;
        n.setState({
          containerWidth: o.layout.width
        });
      }, n.emitStateChanged = function (t, o) {
        null == n.props.onDrawerStateChanged || n.props.onDrawerStateChanged(t, o);
      }, n.openingHandlerStateChange = function (t) {
        var o = t.nativeEvent;
        o.oldState === v.State.ACTIVE ? n.handleRelease({
          nativeEvent: o
        }) : o.state === v.State.ACTIVE && (n.emitStateChanged(A, !1), 'on-drag' === n.props.keyboardDismissMode && w.Keyboard.dismiss(), n.props.hideStatusBar && w.StatusBar.setHidden(!0, n.props.statusBarAnimation || 'slide'));
      }, n.onTapHandlerStateChange = function (t) {
        var o = t.nativeEvent;
        n.drawerShown && o.oldState === v.State.ACTIVE && 'locked-open' !== n.props.drawerLockMode && n.closeDrawer();
      }, n.handleRelease = function (t) {
        var o = t.nativeEvent,
          l = n.props,
          s = l.drawerWidth,
          u = l.drawerPosition,
          p = l.drawerType,
          c = n.state.containerWidth,
          f = o.translationX,
          w = o.velocityX,
          h = o.x;
        'left' !== u && (f = -f, h = c - h, w = -w);
        var v = h - f,
          y = 0;
        'front' === p && (y = v > s ? v - s : 0);
        var S = f + y + (n.drawerShown ? s : 0);
        S + b * w > s / 2 ? n.animateDrawer(S, s, w) : n.animateDrawer(S, 0, w);
      }, n.updateShowing = function (t) {
        var o, l, s;
        n.drawerShown = t, null == (o = n.accessibilityIsModalView.current) || o.setNativeProps({
          accessibilityViewIsModal: t
        }), null == (l = n.pointerEventsView.current) || l.setNativeProps({
          pointerEvents: t ? 'auto' : 'none'
        });
        var u = n.props,
          p = u.drawerPosition,
          c = u.minSwipeDistance,
          f = u.edgeWidth,
          w = 'left' === p,
          h = (w ? 1 : -1) * (n.drawerShown ? -1 : 1),
          v = w ? {
            left: 0,
            width: t ? void 0 : f
          } : {
            right: 0,
            width: t ? void 0 : f
          };
        null == (s = n.panGestureHandler.current) || s.setNativeProps({
          hitSlop: v,
          activeOffsetX: h * c
        });
      }, n.animateDrawer = function (t, o, l, s) {
        if (n.state.dragX.setValue(0), n.state.touchX.setValue('left' === n.props.drawerPosition ? 0 : n.state.containerWidth), null != t) {
          var u = t;
          n.props.useNativeAnimations && (t < o && l > 0 ? u = Math.min(t + l / 60, o) : t > o && l < 0 && (u = Math.max(t + l / 60, o))), n.state.drawerTranslation.setValue(u);
        }
        var p = 0 !== o;
        n.updateShowing(p), n.emitStateChanged(D, p), n.props.hideStatusBar && w.StatusBar.setHidden(p, n.props.statusBarAnimation || 'slide'), w.Animated.spring(n.state.drawerTranslation, {
          velocity: l,
          bounciness: 0,
          toValue: o,
          useNativeDriver: n.props.useNativeAnimations,
          speed: null != s ? s : void 0
        }).start(function (t) {
          t.finished && (n.emitStateChanged(V, p), p ? null == n.props.onDrawerOpen || n.props.onDrawerOpen() : null == n.props.onDrawerClose || n.props.onDrawerClose());
        });
      }, n.openDrawer = function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        n.animateDrawer(void 0, n.props.drawerWidth, t.velocity ? t.velocity : 0), n.forceUpdate();
      }, n.closeDrawer = function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        n.animateDrawer(void 0, 0, t.velocity ? t.velocity : 0), n.forceUpdate();
      }, n.renderOverlay = function () {
        (0, f.default)(n.openValue, 'should be set');
        var t = {
          opacity: n.openValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
            extrapolate: 'clamp'
          }),
          backgroundColor: n.props.overlayColor
        };
        return c.createElement(h.TapGestureHandler, {
          onHandlerStateChange: n.onTapHandlerStateChange
        }, c.createElement(w.Animated.View, {
          pointerEvents: n.drawerShown ? 'auto' : 'none',
          ref: n.pointerEventsView,
          style: [C.overlay, t]
        }));
      }, n.renderDrawer = function () {
        var t,
          o = n.props,
          l = o.drawerBackgroundColor,
          s = o.drawerWidth,
          u = o.drawerPosition,
          p = o.drawerType,
          h = o.drawerContainerStyle,
          v = o.contentContainerStyle,
          y = 'left' === u,
          S = 'back' !== p,
          b = 'front' !== p,
          V = w.I18nManager.isRTL ? y : !y,
          A = {
            backgroundColor: l,
            width: s
          },
          D = n.openValue;
        ((0, f.default)(D, 'should be set'), b) && (t = {
          transform: [{
            translateX: D.interpolate({
              inputRange: [0, 1],
              outputRange: y ? [0, s] : [0, -s],
              extrapolate: 'clamp'
            })
          }]
        });
        var E = 0;
        if (S) {
          var R = y ? -s : s;
          E = D.interpolate({
            inputRange: [0, 1],
            outputRange: [R, 0],
            extrapolate: 'clamp'
          });
        }
        var O = {
          transform: [{
            translateX: E
          }],
          flexDirection: V ? 'row-reverse' : 'row'
        };
        return c.createElement(w.Animated.View, {
          style: C.main,
          onLayout: n.handleContainerLayout
        }, c.createElement(w.Animated.View, {
          style: ['front' === p ? C.containerOnBack : C.containerInFront, t, v],
          importantForAccessibility: n.drawerShown ? 'no-hide-descendants' : 'yes'
        }, 'function' == typeof n.props.children ? n.props.children(n.openValue) : n.props.children, n.renderOverlay()), c.createElement(w.Animated.View, {
          pointerEvents: "box-none",
          ref: n.accessibilityIsModalView,
          accessibilityViewIsModal: n.drawerShown,
          style: [C.drawerContainer, O, h]
        }, c.createElement(w.View, {
          style: A
        }, n.props.renderNavigationView(n.openValue))));
      }, n.setPanGestureRef = function (t) {
        n.panGestureHandler.current = t, null == n.props.onGestureRef || n.props.onGestureRef(t);
      };
      var l = new w.Animated.Value(0),
        s = new w.Animated.Value(0),
        u = new w.Animated.Value(0);
      return n.state = {
        dragX: l,
        touchX: s,
        drawerTranslation: u,
        containerWidth: 0
      }, n.updateAnimatedEvent(t, n.state), n;
    }
    return (0, l.default)(R, [{
      key: "UNSAFE_componentWillUpdate",
      value: function (t, n) {
        this.props.drawerPosition === t.drawerPosition && this.props.drawerWidth === t.drawerWidth && this.props.drawerType === t.drawerType && this.state.containerWidth === n.containerWidth || this.updateAnimatedEvent(t, n);
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.drawerPosition,
          o = t.drawerLockMode,
          l = t.edgeWidth,
          s = t.minSwipeDistance,
          u = 'left' === n,
          p = (u ? 1 : -1) * (this.drawerShown ? -1 : 1),
          f = u ? {
            left: 0,
            width: this.drawerShown ? void 0 : l
          } : {
            right: 0,
            width: this.drawerShown ? void 0 : l
          };
        return c.createElement(h.PanGestureHandler, {
          ref: this.setPanGestureRef,
          hitSlop: f,
          activeOffsetX: p * s,
          failOffsetY: [-15, 15],
          onGestureEvent: this.onGestureEvent,
          onHandlerStateChange: this.openingHandlerStateChange,
          enableTrackpadTwoFingerGesture: this.props.enableTrackpadTwoFingerGesture,
          enabled: 'locked-closed' !== o && 'locked-open' !== o
        }, this.renderDrawer());
      }
    }]), R;
  }(c.Component);
e.default = E, E.defaultProps = {
  drawerWidth: 200,
  drawerPosition: 'left',
  useNativeAnimations: !0,
  drawerType: 'front',
  edgeWidth: 20,
  minSwipeDistance: 3,
  overlayColor: 'rgba(0, 0, 0, 0.7)',
  drawerLockMode: 'unlocked',
  enableTrackpadTwoFingerGesture: !1
}, E.positions = {
  Left: 'left',
  Right: 'right'
};
var C = w.StyleSheet.create({
  drawerContainer: (0, n.default)({}, w.StyleSheet.absoluteFillObject, {
    zIndex: 1001,
    flexDirection: 'row'
  }),
  containerInFront: (0, n.default)({}, w.StyleSheet.absoluteFillObject, {
    zIndex: 1002
  }),
  containerOnBack: (0, n.default)({}, w.StyleSheet.absoluteFillObject),
  main: {
    flex: 1,
    zIndex: 0,
    overflow: 'hidden'
  },
  overlay: (0, n.default)({}, w.StyleSheet.absoluteFillObject, {
    zIndex: 1e3
  })
});
}
