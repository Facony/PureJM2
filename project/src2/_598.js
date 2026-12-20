/*!
 * module 598
 * deps: [1,58,155,156,157,159,162,55,2,584,594]
 */
export default function __module_598__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.TOUCHABLE_STATE = void 0;
var s = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  l = t(r(d[4])),
  u = t(r(d[5])),
  p = t(r(d[6])),
  c = function (t, s) {
    if (!s && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = E(s);
    if (o && o.has(t)) return o.get(t);
    var n = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, u) : null;
      p && (p.get || p.set) ? Object.defineProperty(n, u, p) : n[u] = t[u];
    }
    n.default = t, o && o.set(t, n);
    return n;
  }(r(d[7])),
  h = r(d[8]),
  T = r(d[9]),
  f = r(d[10]);
function E(t) {
  if ("function" != typeof WeakMap) return null;
  var s = new WeakMap(),
    o = new WeakMap();
  return (E = function (t) {
    return t ? o : s;
  })(t);
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = {
  UNDETERMINED: 0,
  BEGAN: 1,
  MOVED_OUTSIDE: 2
};
e.TOUCHABLE_STATE = y;
var S = function (t) {
  (0, l.default)(O, t);
  var E,
    S,
    D = (E = O, S = v(), function () {
      var t,
        s = (0, p.default)(E);
      if (S) {
        var o = (0, p.default)(this).constructor;
        t = Reflect.construct(s, arguments, o);
      } else t = s.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function O() {
    var t;
    (0, o.default)(this, O);
    for (var s = arguments.length, n = new Array(s), l = 0; l < s; l++) n[l] = arguments[l];
    return (t = D.call.apply(D, [this].concat(n))).longPressDetected = !1, t.pointerInside = !0, t.STATE = y.UNDETERMINED, t.onGestureEvent = function (s) {
      var o = s.nativeEvent.pointerInside;
      t.pointerInside !== o && (o ? t.onMoveIn() : t.onMoveOut()), t.pointerInside = o;
    }, t.onHandlerStateChange = function (s) {
      var o = s.nativeEvent.state;
      if (o === T.State.CANCELLED || o === T.State.FAILED) t.moveToState(y.UNDETERMINED);else if (o === ('android' !== h.Platform.OS ? T.State.ACTIVE : T.State.BEGAN) && t.STATE === y.UNDETERMINED) t.handlePressIn();else if (o === T.State.END) {
        var n = !t.longPressDetected && t.STATE !== y.MOVED_OUTSIDE && null === t.pressOutTimeout;
        t.handleGoToUndetermined(), n && (null == t.props.onPress || t.props.onPress());
      }
    }, t.onLongPressDetected = function () {
      t.longPressDetected = !0, null == t.props.onLongPress || t.props.onLongPress();
    }, t;
  }
  return (0, n.default)(O, [{
    key: "handlePressIn",
    value: function () {
      var t = this;
      if (this.props.delayPressIn ? this.pressInTimeout = setTimeout(function () {
        t.moveToState(y.BEGAN), t.pressInTimeout = null;
      }, this.props.delayPressIn) : this.moveToState(y.BEGAN), this.props.onLongPress) {
        var s = (this.props.delayPressIn || 0) + (this.props.delayLongPress || 0);
        this.longPressTimeout = setTimeout(this.onLongPressDetected, s);
      }
    }
  }, {
    key: "handleMoveOutside",
    value: function () {
      var t = this;
      this.props.delayPressOut ? this.pressOutTimeout = this.pressOutTimeout || setTimeout(function () {
        t.moveToState(y.MOVED_OUTSIDE), t.pressOutTimeout = null;
      }, this.props.delayPressOut) : this.moveToState(y.MOVED_OUTSIDE);
    }
  }, {
    key: "handleGoToUndetermined",
    value: function () {
      var t = this;
      clearTimeout(this.pressOutTimeout), this.props.delayPressOut ? this.pressOutTimeout = setTimeout(function () {
        t.STATE === y.UNDETERMINED && t.moveToState(y.BEGAN), t.moveToState(y.UNDETERMINED), t.pressOutTimeout = null;
      }, this.props.delayPressOut) : (this.STATE === y.UNDETERMINED && this.moveToState(y.BEGAN), this.moveToState(y.UNDETERMINED));
    }
  }, {
    key: "componentDidMount",
    value: function () {
      this.reset();
    }
  }, {
    key: "reset",
    value: function () {
      this.longPressDetected = !1, this.pointerInside = !0, clearTimeout(this.pressInTimeout), clearTimeout(this.pressOutTimeout), clearTimeout(this.longPressTimeout), this.pressOutTimeout = null, this.longPressTimeout = null, this.pressInTimeout = null;
    }
  }, {
    key: "moveToState",
    value: function (t) {
      var s, o;
      if (t !== this.STATE) {
        var n, l;
        if (t === y.BEGAN) null == (n = (l = this.props).onPressIn) || n.call(l);else if (t === y.MOVED_OUTSIDE) {
          var u, p;
          null == (u = (p = this.props).onPressOut) || u.call(p);
        } else if (t === y.UNDETERMINED) {
          var c, h;
          if (this.reset(), this.STATE === y.BEGAN) null == (c = (h = this.props).onPressOut) || c.call(h);
        }
        null == (s = (o = this.props).onStateChange) || s.call(o, this.STATE, t), this.STATE = t;
      }
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      this.reset();
    }
  }, {
    key: "onMoveIn",
    value: function () {
      this.STATE === y.MOVED_OUTSIDE && this.moveToState(y.BEGAN);
    }
  }, {
    key: "onMoveOut",
    value: function () {
      clearTimeout(this.longPressTimeout), this.longPressTimeout = null, this.STATE === y.BEGAN && this.handleMoveOutside();
    }
  }, {
    key: "render",
    value: function () {
      var t = {
        accessible: !1 !== this.props.accessible,
        accessibilityLabel: this.props.accessibilityLabel,
        accessibilityHint: this.props.accessibilityHint,
        accessibilityRole: this.props.accessibilityRole,
        accessibilityState: this.props.accessibilityState,
        nativeID: this.props.nativeID,
        onLayout: this.props.onLayout,
        hitSlop: this.props.hitSlop
      };
      return c.createElement(f.BaseButton, (0, s.default)({
        style: this.props.containerStyle,
        onHandlerStateChange: this.props.disabled ? void 0 : this.onHandlerStateChange,
        onGestureEvent: this.onGestureEvent,
        hitSlop: this.props.hitSlop,
        shouldActivateOnStart: this.props.shouldActivateOnStart,
        disallowInterruption: this.props.disallowInterruption,
        testID: this.props.testID
      }, this.props.extraButtonProps), c.createElement(h.Animated.View, (0, s.default)({}, t, {
        style: this.props.style
      }), this.props.children));
    }
  }]), O;
}(c.Component);
e.default = S, S.defaultProps = {
  delayLongPress: 600,
  extraButtonProps: {
    rippleColor: 'transparent'
  }
};
}
