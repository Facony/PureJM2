/*!
 * module 603
 * deps: [1,58,155,156,157,159,162,55,2,587,584]
 */
export default function __module_603__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  l = t(r(d[4])),
  p = t(r(d[5])),
  u = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = w(n);
    if (o && o.has(t)) return o.get(t);
    var s = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
      var u = l ? Object.getOwnPropertyDescriptor(t, p) : null;
      u && (u.get || u.set) ? Object.defineProperty(s, p, u) : s[p] = t[p];
    }
    s.default = t, o && o.set(t, s);
    return s;
  }(r(d[7])),
  h = r(d[8]),
  c = r(d[9]),
  v = r(d[10]);
function w(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (w = function (t) {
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
var R = .05,
  O = function (t) {
    (0, l.default)(b, t);
    var w,
      O,
      A = (w = b, O = S(), function () {
        var t,
          n = (0, u.default)(w);
        if (O) {
          var o = (0, u.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, p.default)(this, t);
      });
    function b(t) {
      var s;
      (0, o.default)(this, b), (s = A.call(this, t)).updateAnimatedEvent = function (t, n) {
        var o = t.friction,
          l = t.overshootFriction,
          p = n.dragX,
          u = n.rowTranslation,
          f = n.leftWidth,
          c = void 0 === f ? 0 : f,
          v = n.rowWidth,
          w = void 0 === v ? 0 : v,
          S = n.rightOffset,
          R = void 0 === S ? w : S,
          O = Math.max(0, w - R),
          y = t.overshootLeft,
          A = void 0 === y ? c > 0 : y,
          b = t.overshootRight,
          W = void 0 === b ? O > 0 : b,
          E = h.Animated.add(u, p.interpolate({
            inputRange: [0, o],
            outputRange: [0, 1]
          })).interpolate({
            inputRange: [-O - (W ? 1 : l), -O, c, c + (A ? 1 : l)],
            outputRange: [-O - (W || l > 1 ? 1 : 0), -O, c, c + (A || l > 1 ? 1 : 0)]
          });
        s.transX = E, s.showLeftAction = c > 0 ? E.interpolate({
          inputRange: [-1, 0, c],
          outputRange: [0, 0, 1]
        }) : new h.Animated.Value(0), s.leftActionTranslate = s.showLeftAction.interpolate({
          inputRange: [0, Number.MIN_VALUE],
          outputRange: [-1e4, 0],
          extrapolate: 'clamp'
        }), s.showRightAction = O > 0 ? E.interpolate({
          inputRange: [-O, 0, 1],
          outputRange: [1, 0, 0]
        }) : new h.Animated.Value(0), s.rightActionTranslate = s.showRightAction.interpolate({
          inputRange: [0, Number.MIN_VALUE],
          outputRange: [-1e4, 0],
          extrapolate: 'clamp'
        });
      }, s.onTapHandlerStateChange = function (t) {
        t.nativeEvent.oldState === v.State.ACTIVE && s.close();
      }, s.onHandlerStateChange = function (t) {
        t.nativeEvent.oldState === v.State.ACTIVE && s.handleRelease(t);
      }, s.handleRelease = function (t) {
        var n = t.nativeEvent,
          o = n.velocityX,
          l = n.translationX,
          p = s.state,
          u = p.leftWidth,
          f = void 0 === u ? 0 : u,
          h = p.rowWidth,
          c = void 0 === h ? 0 : h,
          v = p.rowState,
          w = s.state.rightOffset,
          S = c - (void 0 === w ? c : w),
          O = s.props,
          y = O.friction,
          A = O.leftThreshold,
          b = void 0 === A ? f / 2 : A,
          W = O.rightThreshold,
          E = void 0 === W ? S / 2 : W,
          L = s.currentOffset() + l / y,
          T = (l + R * o) / y,
          V = 0;
        0 === v ? T > b ? V = f : T < -E && (V = -S) : 1 === v ? T > -b && (V = f) : T < E && (V = -S), s.animateRow(L, V, o / y);
      }, s.animateRow = function (t, o, l) {
        var p = s.state,
          u = p.dragX,
          f = p.rowTranslation;
        u.setValue(0), f.setValue(t), s.setState({
          rowState: Math.sign(o)
        }), h.Animated.spring(f, (0, n.default)({
          restSpeedThreshold: 1.7,
          restDisplacementThreshold: .4,
          velocity: l,
          bounciness: 0,
          toValue: o,
          useNativeDriver: s.props.useNativeAnimations
        }, s.props.animationOptions)).start(function (t) {
          t.finished && (o > 0 && s.props.onSwipeableLeftOpen ? s.props.onSwipeableLeftOpen() : o < 0 && s.props.onSwipeableRightOpen && s.props.onSwipeableRightOpen(), 0 === o ? null == s.props.onSwipeableClose || s.props.onSwipeableClose() : null == s.props.onSwipeableOpen || s.props.onSwipeableOpen());
        }), o > 0 && s.props.onSwipeableLeftWillOpen ? s.props.onSwipeableLeftWillOpen() : o < 0 && s.props.onSwipeableRightWillOpen && s.props.onSwipeableRightWillOpen(), 0 === o ? null == s.props.onSwipeableWillClose || s.props.onSwipeableWillClose() : null == s.props.onSwipeableWillOpen || s.props.onSwipeableWillOpen();
      }, s.onRowLayout = function (t) {
        var n = t.nativeEvent;
        s.setState({
          rowWidth: n.layout.width
        });
      }, s.currentOffset = function () {
        var t = s.state,
          n = t.leftWidth,
          o = void 0 === n ? 0 : n,
          l = t.rowWidth,
          p = void 0 === l ? 0 : l,
          u = t.rowState,
          f = s.state.rightOffset;
        return 1 === u ? o : -1 === u ? -(p - (void 0 === f ? p : f)) : 0;
      }, s.close = function () {
        s.animateRow(s.currentOffset(), 0);
      }, s.openLeft = function () {
        var t = s.state.leftWidth,
          n = void 0 === t ? 0 : t;
        s.animateRow(s.currentOffset(), n);
      }, s.openRight = function () {
        var t = s.state.rowWidth,
          n = void 0 === t ? 0 : t,
          o = s.state.rightOffset,
          l = n - (void 0 === o ? n : o);
        s.animateRow(s.currentOffset(), -l);
      };
      var l = new h.Animated.Value(0);
      return s.state = {
        dragX: l,
        rowTranslation: new h.Animated.Value(0),
        rowState: 0,
        leftWidth: void 0,
        rightOffset: void 0,
        rowWidth: void 0
      }, s.updateAnimatedEvent(t, s.state), s.onGestureEvent = h.Animated.event([{
        nativeEvent: {
          translationX: l
        }
      }], {
        useNativeDriver: t.useNativeAnimations
      }), s;
    }
    return (0, s.default)(b, [{
      key: "UNSAFE_componentWillUpdate",
      value: function (t, n) {
        this.props.friction === t.friction && this.props.overshootLeft === t.overshootLeft && this.props.overshootRight === t.overshootRight && this.props.overshootFriction === t.overshootFriction && this.state.leftWidth === n.leftWidth && this.state.rightOffset === n.rightOffset && this.state.rowWidth === n.rowWidth || this.updateAnimatedEvent(t, n);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          o = this.state.rowState,
          s = this.props,
          l = s.children,
          p = s.renderLeftActions,
          u = s.renderRightActions,
          v = p && f.createElement(h.Animated.View, {
            style: [y.leftActions, {
              transform: [{
                translateX: this.leftActionTranslate
              }]
            }]
          }, p(this.showLeftAction, this.transX), f.createElement(h.View, {
            onLayout: function (n) {
              var o = n.nativeEvent;
              return t.setState({
                leftWidth: o.layout.x
              });
            }
          })),
          w = u && f.createElement(h.Animated.View, {
            style: [y.rightActions, {
              transform: [{
                translateX: this.rightActionTranslate
              }]
            }]
          }, u(this.showRightAction, this.transX), f.createElement(h.View, {
            onLayout: function (n) {
              var o = n.nativeEvent;
              return t.setState({
                rightOffset: o.layout.x
              });
            }
          }));
        return f.createElement(c.PanGestureHandler, (0, n.default)({
          activeOffsetX: [-10, 10]
        }, this.props, {
          onGestureEvent: this.onGestureEvent,
          onHandlerStateChange: this.onHandlerStateChange
        }), f.createElement(h.Animated.View, {
          onLayout: this.onRowLayout,
          style: [y.container, this.props.containerStyle]
        }, v, w, f.createElement(c.TapGestureHandler, {
          enabled: 0 !== o,
          onHandlerStateChange: this.onTapHandlerStateChange
        }, f.createElement(h.Animated.View, {
          pointerEvents: 0 === o ? 'auto' : 'box-only',
          style: [{
            transform: [{
              translateX: this.transX
            }]
          }, this.props.childrenContainerStyle]
        }, l))));
      }
    }]), b;
  }(f.Component);
e.default = O, O.defaultProps = {
  friction: 1,
  overshootFriction: 1,
  useNativeAnimations: !0
};
var y = h.StyleSheet.create({
  container: {
    overflow: 'hidden'
  },
  leftActions: (0, n.default)({}, h.StyleSheet.absoluteFillObject, {
    flexDirection: h.I18nManager.isRTL ? 'row-reverse' : 'row'
  }),
  rightActions: (0, n.default)({}, h.StyleSheet.absoluteFillObject, {
    flexDirection: h.I18nManager.isRTL ? 'row' : 'row-reverse'
  })
});
}
