/*!
 * module 235
 * deps: [8,12,53,25,26,36,38,35,230,233,234,236,264,82,49,55]
 */
export default function __module_235__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  p = t(r(d[6])),
  u = t(r(d[7])),
  f = t(r(d[8])),
  y = (r(d[9]), t(r(d[10]))),
  h = t(r(d[11])),
  b = t(r(d[12])),
  v = t(r(d[13])),
  P = t(r(d[14])),
  F = function (t, s) {
    if (!s && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = O(s);
    if (o && o.has(t)) return o.get(t);
    var n = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(n, l, p) : n[l] = t[l];
    }
    n.default = t, o && o.set(t, n);
    return n;
  }(r(d[15]));
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var s = new WeakMap(),
    o = new WeakMap();
  return (O = function (t) {
    return t ? o : s;
  })(t);
}
function _() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = function (t) {
  (0, l.default)(D, t);
  var O,
    R,
    w = (O = D, R = _(), function () {
      var t,
        s = (0, u.default)(O);
      if (R) {
        var o = (0, u.default)(this).constructor;
        t = Reflect.construct(s, arguments, o);
      } else t = s.apply(this, arguments);
      return (0, p.default)(this, t);
    });
  function D() {
    var t;
    (0, n.default)(this, D);
    for (var s = arguments.length, o = new Array(s), c = 0; c < s; c++) o[c] = arguments[c];
    return (t = w.call.apply(w, [this].concat(o))).state = {
      anim: new h.default.Value(t._getChildStyleOpacityWithDefault()),
      pressability: new f.default(t._createPressabilityConfig())
    }, t;
  }
  return (0, c.default)(D, [{
    key: "_createPressabilityConfig",
    value: function () {
      var t = this;
      return {
        cancelable: !this.props.rejectResponderTermination,
        disabled: this.props.disabled,
        hitSlop: this.props.hitSlop,
        delayLongPress: this.props.delayLongPress,
        delayPressIn: this.props.delayPressIn,
        delayPressOut: this.props.delayPressOut,
        pressRectOffset: this.props.pressRetentionOffset,
        onBlur: function (s) {
          P.default.isTV && t._opacityInactive(250), null != t.props.onBlur && t.props.onBlur(s);
        },
        onFocus: function (s) {
          P.default.isTV && t._opacityActive(150), null != t.props.onFocus && t.props.onFocus(s);
        },
        onLongPress: this.props.onLongPress,
        onPress: this.props.onPress,
        onPressIn: function (s) {
          t._opacityActive('onResponderGrant' === s.dispatchConfig.registrationName ? 0 : 150), null != t.props.onPressIn && t.props.onPressIn(s);
        },
        onPressOut: function (s) {
          t._opacityInactive(250), null != t.props.onPressOut && t.props.onPressOut(s);
        }
      };
    }
  }, {
    key: "_setOpacityTo",
    value: function (t, s) {
      h.default.timing(this.state.anim, {
        toValue: t,
        duration: s,
        easing: b.default.inOut(b.default.quad),
        useNativeDriver: !0
      }).start();
    }
  }, {
    key: "_opacityActive",
    value: function (t) {
      var s;
      this._setOpacityTo(null != (s = this.props.activeOpacity) ? s : .2, t);
    }
  }, {
    key: "_opacityInactive",
    value: function (t) {
      this._setOpacityTo(this._getChildStyleOpacityWithDefault(), t);
    }
  }, {
    key: "_getChildStyleOpacityWithDefault",
    value: function () {
      var t,
        s = null == (t = (0, v.default)(this.props.style)) ? void 0 : t.opacity;
      return 'number' == typeof s ? s : 1;
    }
  }, {
    key: "render",
    value: function () {
      var t = this.state.pressability.getEventHandlers(),
        n = (t.onBlur, t.onFocus, (0, o.default)(t, ["onBlur", "onFocus"]));
      return F.createElement(h.default.View, (0, s.default)({
        accessible: !1 !== this.props.accessible,
        accessibilityLabel: this.props.accessibilityLabel,
        accessibilityHint: this.props.accessibilityHint,
        accessibilityRole: this.props.accessibilityRole,
        accessibilityState: this.props.accessibilityState,
        accessibilityActions: this.props.accessibilityActions,
        onAccessibilityAction: this.props.onAccessibilityAction,
        accessibilityValue: this.props.accessibilityValue,
        importantForAccessibility: this.props.importantForAccessibility,
        accessibilityLiveRegion: this.props.accessibilityLiveRegion,
        accessibilityViewIsModal: this.props.accessibilityViewIsModal,
        accessibilityElementsHidden: this.props.accessibilityElementsHidden,
        style: [this.props.style, {
          opacity: this.state.anim
        }],
        nativeID: this.props.nativeID,
        testID: this.props.testID,
        onLayout: this.props.onLayout,
        nextFocusDown: this.props.nextFocusDown,
        nextFocusForward: this.props.nextFocusForward,
        nextFocusLeft: this.props.nextFocusLeft,
        nextFocusRight: this.props.nextFocusRight,
        nextFocusUp: this.props.nextFocusUp,
        hasTVPreferredFocus: this.props.hasTVPreferredFocus,
        hitSlop: this.props.hitSlop,
        focusable: !1 !== this.props.focusable && void 0 !== this.props.onPress,
        ref: this.props.hostRef
      }, n), this.props.children, null);
    }
  }, {
    key: "componentDidMount",
    value: function () {
      var t = this;
      P.default.isTV && (this._tvTouchable = new y.default(this, {
        getDisabled: function () {
          return !0 === t.props.disabled;
        },
        onBlur: function (s) {
          null != t.props.onBlur && t.props.onBlur(s);
        },
        onFocus: function (s) {
          null != t.props.onFocus && t.props.onFocus(s);
        },
        onPress: function (s) {
          null != t.props.onPress && t.props.onPress(s);
        }
      }));
    }
  }, {
    key: "componentDidUpdate",
    value: function (t, s) {
      this.state.pressability.configure(this._createPressabilityConfig()), this.props.disabled !== t.disabled && this._opacityInactive(250);
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      P.default.isTV && null != this._tvTouchable && this._tvTouchable.destroy(), this.state.pressability.reset();
    }
  }]), D;
}(F.Component);
m.exports = F.forwardRef(function (t, o) {
  return F.createElement(R, (0, s.default)({}, t, {
    hostRef: o
  }));
});
}
