/*!
 * module 799
 * deps: [1,459,448,155,156,161,157,159,162,55,2,582,740,795]
 */
export default function __module_799__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  s = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  u = t(r(d[5])),
  p = t(r(d[6])),
  f = t(r(d[7])),
  c = t(r(d[8])),
  h = I(r(d[9])),
  v = r(d[10]),
  y = r(d[11]),
  w = I(r(d[12])),
  x = t(r(d[13]));
function S(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    s = new WeakMap();
  return (S = function (t) {
    return t ? s : n;
  })(t);
}
function I(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var s = S(n);
  if (s && s.has(t)) return s.get(t);
  var o = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
    var p = l ? Object.getOwnPropertyDescriptor(t, u) : null;
    p && (p.get || p.set) ? Object.defineProperty(o, u, p) : o[u] = t[u];
  }
  return o.default = t, s && s.set(t, o), o;
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function T() {
  return (T = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var s = arguments[n];
      for (var o in s) Object.prototype.hasOwnProperty.call(s, o) && (t[o] = s[o]);
    }
    return t;
  }).apply(this, arguments);
}
function V(t, n) {
  var s = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    n && (o = o.filter(function (n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable;
    })), s.push.apply(s, o);
  }
  return s;
}
function C(t) {
  for (var n = 1; n < arguments.length; n++) {
    var s = null != arguments[n] ? arguments[n] : {};
    n % 2 ? V(Object(s), !0).forEach(function (n) {
      E(t, n, s[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(s)) : V(Object(s)).forEach(function (n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(s, n));
    });
  }
  return t;
}
function E(t, n, s) {
  return n in t ? Object.defineProperty(t, n, {
    value: s,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = s, t;
}
var O = w.EasingNode || w.Easing,
  P = w.default.Clock,
  X = w.default.Value,
  j = w.default.onChange,
  k = w.default.and,
  R = w.default.or,
  H = w.default.abs,
  D = w.default.add,
  L = w.default.block,
  M = w.default.call,
  G = w.default.ceil,
  F = w.default.clockRunning,
  W = w.default.cond,
  _ = w.default.divide,
  A = w.default.eq,
  U = w.default.event,
  N = w.default.floor,
  q = w.default.greaterThan,
  B = w.default.lessThan,
  K = w.default.max,
  Y = w.default.min,
  z = w.default.multiply,
  J = w.default.neq,
  Q = w.default.not,
  Z = w.default.round,
  $ = w.default.set,
  ee = w.default.spring,
  te = w.default.startClock,
  ne = w.default.stopClock,
  ie = w.default.sub,
  ae = w.default.timing,
  re = h.createContext({}),
  se = 1,
  oe = 0,
  le = 0,
  de = -1,
  ue = 1,
  pe = -1,
  fe = 20,
  ce = .2,
  ge = {
    stiffness: 1e3,
    damping: 500,
    mass: 3,
    overshootClamping: !0,
    restDisplacementThreshold: .01,
    restSpeedThreshold: .01
  },
  he = 1,
  ve = {
    duration: 200,
    easing: O.out(O.cubic)
  },
  ye = function (t) {
    (0, p.default)(O, t);
    var S,
      I,
      V = (S = O, I = b(), function () {
        var t,
          n = (0, c.default)(S);
        if (I) {
          var s = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, s);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function O() {
      var t;
      (0, o.default)(this, O);
      for (var l = arguments.length, p = new Array(l), f = 0; f < l; f++) p[f] = arguments[f];
      return t = V.call.apply(V, [this].concat(p)), E((0, u.default)(t), "state", {
        enabled: !0,
        childPanGestureHandlerRefs: []
      }), E((0, u.default)(t), "mounted", !1), E((0, u.default)(t), "providerVal", {
        addGestureHandlerRef: function (n) {
          !t.state.childPanGestureHandlerRefs.includes(n) && t.mounted && t.setState(function (t) {
            return {
              childPanGestureHandlerRefs: [].concat((0, s.default)(t.childPanGestureHandlerRefs), [n])
            };
          });
        }
      }), E((0, u.default)(t), "gestureHandlerRef", h.createRef()), E((0, u.default)(t), "clock", new P()), E((0, u.default)(t), "velocityX", new X(0)), E((0, u.default)(t), "gestureX", new X(0)), E((0, u.default)(t), "gestureState", new X(y.State.UNDETERMINED)), E((0, u.default)(t), "offsetX", new X(0)), E((0, u.default)(t), "gesturesEnabled", new X(1)), E((0, u.default)(t), "progress", new X(t.props.navigationState.index * t.props.layout.width * pe)), E((0, u.default)(t), "index", new X(t.props.navigationState.index)), E((0, u.default)(t), "nextIndex", new X(de)), E((0, u.default)(t), "lastEnteredIndex", new X(t.props.navigationState.index)), E((0, u.default)(t), "isSwiping", new X(oe)), E((0, u.default)(t), "isSwipeGesture", new X(oe)), E((0, u.default)(t), "indexAtSwipeEnd", new X(t.props.navigationState.index)), E((0, u.default)(t), "routesLength", new X(t.props.navigationState.routes.length)), E((0, u.default)(t), "layoutWidth", new X(t.props.layout.width)), E((0, u.default)(t), "swipeVelocityImpact", new X(void 0 !== t.props.swipeVelocityImpact ? t.props.swipeVelocityImpact : ce)), E((0, u.default)(t), "springVelocityScale", new X(void 0 !== t.props.springVelocityScale ? t.props.springVelocityScale : he)), E((0, u.default)(t), "position", W(t.layoutWidth, _(z(t.progress, -1), t.layoutWidth), t.index)), E((0, u.default)(t), "springConfig", {
        damping: new X(void 0 !== t.props.springConfig.damping ? t.props.springConfig.damping : ge.damping),
        mass: new X(void 0 !== t.props.springConfig.mass ? t.props.springConfig.mass : ge.mass),
        stiffness: new X(void 0 !== t.props.springConfig.stiffness ? t.props.springConfig.stiffness : ge.stiffness),
        restSpeedThreshold: new X(void 0 !== t.props.springConfig.restSpeedThreshold ? t.props.springConfig.restSpeedThreshold : ge.restSpeedThreshold),
        restDisplacementThreshold: new X(void 0 !== t.props.springConfig.restDisplacementThreshold ? t.props.springConfig.restDisplacementThreshold : ge.restDisplacementThreshold)
      }), E((0, u.default)(t), "timingConfig", {
        duration: new X(void 0 !== t.props.timingConfig.duration ? t.props.timingConfig.duration : ve.duration)
      }), E((0, u.default)(t), "initialVelocityForSpring", new X(0)), E((0, u.default)(t), "currentIndexValue", t.props.navigationState.index), E((0, u.default)(t), "pendingIndexValue", void 0), E((0, u.default)(t), "previouslyFocusedTextInput", null), E((0, u.default)(t), "enterListeners", []), E((0, u.default)(t), "interactionHandle", null), E((0, u.default)(t), "jumpToIndex", function (n) {
        t.isSwipeGesture.setValue(oe), t.nextIndex.setValue(n);
      }), E((0, u.default)(t), "jumpTo", function (n) {
        var s = t.props,
          o = s.navigationState,
          l = s.keyboardDismissMode,
          u = s.onIndexChange,
          p = o.routes.findIndex(function (t) {
            return t.key === n;
          });
        o.index === p ? t.jumpToIndex(p) : (u(p), 'auto' === l && v.Keyboard.dismiss());
      }), E((0, u.default)(t), "addListener", function (n, s) {
        switch (n) {
          case 'enter':
            t.enterListeners.push(s);
        }
      }), E((0, u.default)(t), "removeListener", function (n, s) {
        switch (n) {
          case 'enter':
            var o = t.enterListeners.indexOf(s);
            o > -1 && t.enterListeners.splice(o, 1);
        }
      }), E((0, u.default)(t), "handleEnteredIndexChange", function (s) {
        var o = (0, n.default)(s, 1)[0],
          l = Math.max(0, Math.min(o, t.props.navigationState.routes.length - 1));
        t.enterListeners.forEach(function (t) {
          return t(l);
        });
      }), E((0, u.default)(t), "transitionTo", function (n) {
        var s = new X(0),
          o = new X(0),
          l = {
            position: t.progress,
            time: new X(0),
            finished: new X(oe)
          };
        return L([W(F(t.clock), le, [$(s, z(n, t.layoutWidth, pe)), $(o, 0), $(l.time, 0), $(l.finished, oe), $(t.index, n)]), W(t.isSwipeGesture, [W(Q(F(t.clock)), v.I18nManager.isRTL ? $(t.initialVelocityForSpring, z(-1, t.velocityX, t.springVelocityScale)) : $(t.initialVelocityForSpring, z(t.velocityX, t.springVelocityScale))), ee(t.clock, C(C({}, l), {}, {
          velocity: t.initialVelocityForSpring
        }), C(C(C({}, ge), t.springConfig), {}, {
          toValue: s
        }))], ae(t.clock, C(C({}, l), {}, {
          frameTime: o
        }), C(C(C({}, ve), t.timingConfig), {}, {
          toValue: s
        }))), W(Q(F(t.clock)), te(t.clock)), W(l.finished, [$(t.isSwipeGesture, oe), $(t.gestureX, 0), $(t.velocityX, 0), ne(t.clock)])]);
      }), E((0, u.default)(t), "handleGestureEvent", U([{
        nativeEvent: {
          translationX: t.gestureX,
          velocityX: t.velocityX,
          state: t.gestureState
        }
      }])), E((0, u.default)(t), "extrapolatedPosition", D(t.gestureX, z(t.velocityX, t.swipeVelocityImpact))), E((0, u.default)(t), "toggleEnabled", function () {
        t.state.enabled && t.mounted && t.setState({
          enabled: !1
        }, function () {
          t.setState({
            enabled: !0
          });
        });
      }), E((0, u.default)(t), "maybeCancel", L([W(k(t.gesturesEnabled, R(k(A(t.index, ie(t.routesLength, 1)), B(t.gestureX, 0)), k(A(t.index, 0), q(t.gestureX, 0)))), $(t.gesturesEnabled, 0))])), E((0, u.default)(t), "translateX", L([j(t.gesturesEnabled, W(Q(t.gesturesEnabled), M([t.gesturesEnabled], t.toggleEnabled))), j(t.index, M([t.index], function (s) {
        var o = (0, n.default)(s, 1)[0];
        t.currentIndexValue = o, o !== t.props.navigationState.index && (t.props.onIndexChange(o), t.pendingIndexValue = o, t.mounted && t.forceUpdate());
      })), j(t.position, W(v.I18nManager.isRTL ? B(t.gestureX, 0) : q(t.gestureX, 0), W(J(N(t.position), t.lastEnteredIndex), [$(t.lastEnteredIndex, N(t.position)), M([N(t.position)], t.handleEnteredIndexChange)]), W(J(G(t.position), t.lastEnteredIndex), [$(t.lastEnteredIndex, G(t.position)), M([G(t.position)], t.handleEnteredIndexChange)]))), j(t.isSwiping, [W(Q(t.isSwiping), $(t.gesturesEnabled, 1)), M([t.isSwiping, t.indexAtSwipeEnd, t.index], function (s) {
        var o = (0, n.default)(s, 3),
          l = o[0],
          u = o[1],
          p = o[2],
          f = t.props,
          c = f.keyboardDismissMode,
          h = f.onSwipeStart,
          y = f.onSwipeEnd;
        if (l === se) {
          if (null === h || void 0 === h || h(), t.interactionHandle = v.InteractionManager.createInteractionHandle(), 'auto' === c) {
            var w = v.TextInput.State.currentlyFocusedInput ? v.TextInput.State.currentlyFocusedInput() : v.TextInput.State.currentlyFocusedField();
            v.TextInput.State.blurTextInput(w), t.previouslyFocusedTextInput = w;
          } else 'on-drag' === c && v.Keyboard.dismiss();
        } else if (null === y || void 0 === y || y(), null !== t.interactionHandle && v.InteractionManager.clearInteractionHandle(t.interactionHandle), 'auto' === c) {
          if (u === p) {
            var x = t.previouslyFocusedTextInput;
            x && v.TextInput.State.focusTextInput(x);
          }
          t.previouslyFocusedTextInput = null;
        }
      })]), j(t.nextIndex, W(J(t.nextIndex, de), [W(F(t.clock), ne(t.clock)), $(t.gestureX, 0), $(t.index, t.nextIndex), $(t.nextIndex, de)])), W(A(t.gestureState, y.State.ACTIVE), [t.maybeCancel, W(t.isSwiping, le, [$(t.isSwiping, se), $(t.isSwipeGesture, se), $(t.offsetX, t.progress)]), $(t.progress, v.I18nManager.isRTL ? ie(t.offsetX, t.gestureX) : D(t.offsetX, t.gestureX)), ne(t.clock)], [$(t.isSwiping, oe), $(t.indexAtSwipeEnd, t.index), t.transitionTo(W(k(q(H(t.gestureX), fe), q(H(t.extrapolatedPosition), _(t.layoutWidth, 2))), Z(Y(K(0, ie(t.index, W(q(t.extrapolatedPosition, 0), v.I18nManager.isRTL ? pe : ue, v.I18nManager.isRTL ? ue : pe))), ie(t.routesLength, 1))), t.index))]), t.progress])), E((0, u.default)(t), "getTranslateX", (0, x.default)(function (t, n, s) {
        return z(Y(K(z(t, ie(n, 1), pe), s), 0), v.I18nManager.isRTL ? -1 : 1);
      })), t;
    }
    return (0, l.default)(O, [{
      key: "componentDidMount",
      value: function () {
        this.mounted = !0, this.context && this.context.addGestureHandlerRef && this.context.addGestureHandlerRef(this.gestureHandlerRef);
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        var n = this.props,
          s = n.navigationState,
          o = n.layout,
          l = n.swipeVelocityImpact,
          u = n.springVelocityScale,
          p = n.springConfig,
          f = n.timingConfig,
          c = s.index,
          h = s.routes;
        (c !== t.navigationState.index && c !== this.currentIndexValue || 'number' == typeof this.pendingIndexValue && c !== this.pendingIndexValue) && this.jumpToIndex(c), this.pendingIndexValue = void 0, t.navigationState.routes.length !== h.length && this.routesLength.setValue(h.length), t.layout.width !== o.width && (this.progress.setValue(-c * o.width), this.layoutWidth.setValue(o.width)), t.swipeVelocityImpact !== l && this.swipeVelocityImpact.setValue(void 0 !== l ? l : ce), t.springVelocityScale !== u && this.springVelocityScale.setValue(void 0 !== u ? u : he), t.springConfig !== p && (this.springConfig.damping.setValue(void 0 !== p.damping ? p.damping : ge.damping), this.springConfig.mass.setValue(void 0 !== p.mass ? p.mass : ge.mass), this.springConfig.stiffness.setValue(void 0 !== p.stiffness ? p.stiffness : ge.stiffness), this.springConfig.restSpeedThreshold.setValue(void 0 !== p.restSpeedThreshold ? p.restSpeedThreshold : ge.restSpeedThreshold), this.springConfig.restDisplacementThreshold.setValue(void 0 !== p.restDisplacementThreshold ? p.restDisplacementThreshold : ge.restDisplacementThreshold)), t.timingConfig !== f && this.timingConfig.duration.setValue(void 0 !== f.duration ? f.duration : ve.duration);
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.mounted = !1, null !== this.interactionHandle && v.InteractionManager.clearInteractionHandle(this.interactionHandle);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          n = this.props,
          s = n.layout,
          o = n.navigationState,
          l = n.swipeEnabled,
          u = n.children,
          p = n.removeClippedSubviews,
          f = n.gestureHandlerProps,
          c = this.getTranslateX(this.layoutWidth, this.routesLength, this.translateX);
        return u({
          position: this.position,
          addListener: this.addListener,
          removeListener: this.removeListener,
          jumpTo: this.jumpTo,
          render: function (n) {
            return h.createElement(y.PanGestureHandler, T({
              ref: t.gestureHandlerRef,
              simultaneousHandlers: t.state.childPanGestureHandlerRefs,
              waitFor: t.state.childPanGestureHandlerRefs,
              enabled: 0 !== s.width && l && t.state.enabled,
              onGestureEvent: t.handleGestureEvent,
              onHandlerStateChange: t.handleGestureEvent,
              activeOffsetX: [-20, fe],
              failOffsetY: [-20, fe]
            }, f), h.createElement(w.default.View, {
              removeClippedSubviews: p,
              style: [me.container, s.width ? {
                width: s.width * o.routes.length,
                transform: [{
                  translateX: c
                }]
              } : null]
            }, h.createElement(re.Provider, {
              value: t.providerVal
            }, n)));
          }
        });
      }
    }]), O;
  }(h.Component);
e.default = ye, E(ye, "defaultProps", {
  swipeVelocityImpact: ce,
  springVelocityScale: he
}), E(ye, "contextType", re);
var me = v.StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row'
  }
});
}
