/*!
 * module 622
 * deps: [1,456,58,155,156,157,159,162,55,2,623,632,580,633,634,635,620]
 */
export default function __module_622__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  h = t(r(d[7])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = V(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var c = s ? Object.getOwnPropertyDescriptor(t, u) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, u, c) : l[u] = t[u];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[8])),
  p = r(d[9]),
  v = t(r(d[10])),
  y = t(r(d[11])),
  w = r(d[12]),
  b = t(r(d[13])),
  E = t(r(d[14])),
  S = t(r(d[15])),
  C = t(r(d[16]));
function V(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (V = function (t) {
    return t ? o : n;
  })(t);
}
function A() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var O = 1,
  x = 0,
  D = 'web' !== p.Platform.OS,
  I = function (t) {
    (0, u.default)(G, t);
    var V,
      I,
      P = (V = G, I = A(), function () {
        var t,
          n = (0, h.default)(V);
        if (I) {
          var o = (0, h.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function G() {
      var t;
      (0, l.default)(this, G);
      for (var n = arguments.length, s = new Array(n), u = 0; u < n; u++) s[u] = arguments[u];
      return (t = P.call.apply(P, [this].concat(s))).isCurrentlyMounted = !1, t.isClosing = new p.Animated.Value(x), t.inverted = new p.Animated.Value((0, S.default)(t.props.gestureDirection)), t.layout = {
        width: new p.Animated.Value(t.props.layout.width),
        height: new p.Animated.Value(t.props.layout.height)
      }, t.isSwiping = new p.Animated.Value(x), t.animate = function (n) {
        var l = n.closing,
          s = n.velocity,
          u = t.props,
          c = u.gesture,
          h = u.transitionSpec,
          f = u.onOpen,
          v = u.onClose,
          y = u.onTransition,
          w = t.getAnimateToValue((0, o.default)({}, t.props, {
            closing: l
          }));
        t.lastToValue = w;
        var b = l ? h.close : h.open,
          E = 'spring' === b.animation ? p.Animated.spring : p.Animated.timing;
        t.setPointerEventsEnabled(!l), t.handleStartInteraction(), clearTimeout(t.pendingGestureCallback), null == y || y({
          closing: l,
          gesture: void 0 !== s
        }), E(c, (0, o.default)({}, b.config, {
          velocity: s,
          toValue: w,
          useNativeDriver: D,
          isInteraction: !1
        })).start(function (n) {
          var o = n.finished;
          t.handleEndInteraction(), clearTimeout(t.pendingGestureCallback), o && (l ? v() : f(), t.isCurrentlyMounted && t.forceUpdate());
        });
      }, t.getAnimateToValue = function (t) {
        var n = t.closing,
          o = t.layout,
          l = t.gestureDirection;
        return n ? (0, E.default)(o, l) : 0;
      }, t.setPointerEventsEnabled = function (n) {
        var o,
          l = n ? 'box-none' : 'none';
        null == (o = t.contentRef.current) || o.setNativeProps({
          pointerEvents: l
        });
      }, t.handleStartInteraction = function () {
        void 0 === t.interactionHandle && (t.interactionHandle = p.InteractionManager.createInteractionHandle());
      }, t.handleEndInteraction = function () {
        void 0 !== t.interactionHandle && (p.InteractionManager.clearInteractionHandle(t.interactionHandle), t.interactionHandle = void 0);
      }, t.handleGestureStateChange = function (n) {
        var o = n.nativeEvent,
          l = t.props,
          s = l.layout,
          u = l.onClose,
          c = l.onGestureBegin,
          h = l.onGestureCanceled,
          f = l.onGestureEnd,
          p = l.gestureDirection,
          v = l.gestureVelocityImpact;
        switch (o.state) {
          case w.GestureState.BEGAN:
            t.isSwiping.setValue(O), t.handleStartInteraction(), null == c || c();
            break;
          case w.GestureState.CANCELLED:
            t.isSwiping.setValue(x), t.handleEndInteraction();
            var y = 'vertical' === p || 'vertical-inverted' === p ? o.velocityY : o.velocityX;
            t.animate({
              closing: t.props.closing,
              velocity: y
            }), null == h || h();
            break;
          case w.GestureState.END:
            var b, E, C;
            t.isSwiping.setValue(x), 'vertical' === p || 'vertical-inverted' === p ? (b = s.height, E = o.translationY, C = o.velocityY) : (b = s.width, E = o.translationX, C = o.velocityX);
            var V = (E + C * v) * (0, S.default)(p) > b / 2 ? 0 !== C || 0 !== E : t.props.closing;
            t.animate({
              closing: V,
              velocity: C
            }), V && (t.pendingGestureCallback = setTimeout(function () {
              u(), t.forceUpdate();
            }, 32)), null == f || f();
        }
      }, t.getInterpolatedStyle = (0, C.default)(function (n, o, l, s, u, c, h, f, p) {
        return n({
          index: o,
          current: {
            progress: l
          },
          next: s && {
            progress: s
          },
          closing: t.isClosing,
          swiping: t.isSwiping,
          inverted: t.inverted,
          layouts: {
            screen: u
          },
          insets: {
            top: c,
            right: h,
            bottom: f,
            left: p
          }
        });
      }), t.getCardAnimationContext = (0, C.default)(function (n, o, l, s, u, c, h, f) {
        return {
          index: n,
          current: {
            progress: o
          },
          next: l && {
            progress: l
          },
          closing: t.isClosing,
          swiping: t.isSwiping,
          inverted: t.inverted,
          layouts: {
            screen: s
          },
          insets: {
            top: u,
            right: c,
            bottom: h,
            left: f
          }
        };
      }), t.contentRef = f.createRef(), t;
    }
    return (0, s.default)(G, [{
      key: "componentDidMount",
      value: function () {
        this.animate({
          closing: this.props.closing
        }), this.isCurrentlyMounted = !0;
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        var n = this.props,
          o = n.layout,
          l = n.gestureDirection,
          s = n.closing,
          u = o.width,
          c = o.height;
        u !== t.layout.width && this.layout.width.setValue(u), c !== t.layout.height && this.layout.height.setValue(c), l !== t.gestureDirection && this.inverted.setValue((0, S.default)(l));
        var h = this.getAnimateToValue(this.props);
        this.getAnimateToValue(t) === h && this.lastToValue === h || this.animate({
          closing: s
        });
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.isCurrentlyMounted = !1, this.handleEndInteraction();
      }
    }, {
      key: "gestureActivationCriteria",
      value: function () {
        var t = this.props,
          n = t.layout,
          o = t.gestureDirection,
          l = t.gestureResponseDistance,
          s = 'vertical' === o || 'vertical-inverted' === o ? void 0 !== (null == l ? void 0 : l.vertical) ? l.vertical : 135 : void 0 !== (null == l ? void 0 : l.horizontal) ? l.horizontal : 50;
        if ('vertical' === o) return {
          maxDeltaX: 15,
          minOffsetY: 5,
          hitSlop: {
            bottom: -n.height + s
          }
        };
        if ('vertical-inverted' === o) return {
          maxDeltaX: 15,
          minOffsetY: -5,
          hitSlop: {
            top: -n.height + s
          }
        };
        var u = -n.width + s;
        return 1 === (0, S.default)(o) ? {
          minOffsetX: 5,
          maxDeltaY: 20,
          hitSlop: {
            right: u
          }
        } : {
          minOffsetX: -5,
          maxDeltaY: 20,
          hitSlop: {
            left: u
          }
        };
      }
    }, {
      key: "render",
      value: function () {
        var t,
          l = this.props,
          s = l.styleInterpolator,
          u = l.index,
          c = l.current,
          h = l.gesture,
          E = l.next,
          S = l.layout,
          C = l.insets,
          V = l.overlay,
          A = l.overlayEnabled,
          O = l.shadowEnabled,
          x = l.gestureEnabled,
          I = l.gestureDirection,
          P = l.pageOverflowEnabled,
          G = l.children,
          R = l.containerStyle,
          H = l.contentStyle,
          M = (0, n.default)(l, ["styleInterpolator", "index", "current", "gesture", "next", "layout", "insets", "overlay", "overlayEnabled", "shadowEnabled", "gestureEnabled", "gestureDirection", "pageOverflowEnabled", "children", "containerStyle", "contentStyle"]),
          T = this.getInterpolatedStyle(s, u, c, E, S, C.top, C.right, C.bottom, C.left),
          X = this.getCardAnimationContext(u, c, E, S, C.top, C.right, C.bottom, C.left),
          Y = T.containerStyle,
          j = T.cardStyle,
          z = T.overlayStyle,
          B = T.shadowStyle,
          N = x ? p.Animated.event([{
            nativeEvent: 'vertical' === I || 'vertical-inverted' === I ? {
              translationY: h
            } : {
              translationX: h
            }
          }], {
            useNativeDriver: D
          }) : void 0,
          _ = p.StyleSheet.flatten(H || {}).backgroundColor,
          L = 'string' == typeof _ && 0 === (0, v.default)(_).alpha();
        return f.createElement(b.default.Provider, {
          value: X
        }, f.createElement(p.Animated.View, {
          style: {
            opacity: c
          },
          collapsable: !1
        }), f.createElement(p.View, (0, o.default)({
          pointerEvents: "box-none"
        }, M), A ? f.createElement(p.View, {
          pointerEvents: "box-none",
          style: p.StyleSheet.absoluteFill
        }, V({
          style: z
        })) : null, f.createElement(p.Animated.View, {
          needsOffscreenAlphaCompositing: (t = Y, !!t && null != p.StyleSheet.flatten(t).opacity),
          style: [k.container, Y, R],
          pointerEvents: "box-none"
        }, f.createElement(w.PanGestureHandler, (0, o.default)({
          enabled: 0 !== S.width && x,
          onGestureEvent: N,
          onHandlerStateChange: this.handleGestureStateChange
        }, this.gestureActivationCriteria()), f.createElement(p.Animated.View, {
          style: [k.container, j]
        }, O && B && !L ? f.createElement(p.Animated.View, {
          style: [k.shadow, 'horizontal' === I ? [k.shadowHorizontal, k.shadowLeft] : 'horizontal-inverted' === I ? [k.shadowHorizontal, k.shadowRight] : 'vertical' === I ? [k.shadowVertical, k.shadowTop] : [k.shadowVertical, k.shadowBottom], {
            backgroundColor: _
          }, B],
          pointerEvents: "none"
        }) : null, f.createElement(y.default, {
          ref: this.contentRef,
          enabled: P,
          layout: S,
          style: H
        }, G))))));
      }
    }]), G;
  }(f.Component);
e.default = I, I.defaultProps = {
  overlayEnabled: 'ios' !== p.Platform.OS,
  shadowEnabled: !0,
  gestureEnabled: !0,
  gestureVelocityImpact: .3,
  overlay: function (t) {
    var n = t.style;
    return n ? f.createElement(p.Animated.View, {
      pointerEvents: "none",
      style: [k.overlay, n]
    }) : null;
  }
};
var k = p.StyleSheet.create({
  container: {
    flex: 1
  },
  overlay: {
    flex: 1,
    backgroundColor: '#000'
  },
  shadow: {
    position: 'absolute',
    shadowRadius: 5,
    shadowColor: '#000',
    shadowOpacity: .3
  },
  shadowHorizontal: {
    top: 0,
    bottom: 0,
    width: 3,
    shadowOffset: {
      width: -1,
      height: 1
    }
  },
  shadowLeft: {
    left: 0
  },
  shadowRight: {
    right: 0
  },
  shadowVertical: {
    left: 0,
    right: 0,
    height: 3,
    shadowOffset: {
      width: 1,
      height: -1
    }
  },
  shadowTop: {
    top: 0
  },
  shadowBottom: {
    bottom: 0
  }
});
}
