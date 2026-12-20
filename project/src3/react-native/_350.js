/*!
 * module 350
 * deps: [8,12,53,25,26,36,38,35,230,233,59,234,49,83,55]
 */
export default function __module_350__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  l = t(r(d[4])),
  u = t(r(d[5])),
  p = t(r(d[6])),
  c = t(r(d[7])),
  h = t(r(d[8])),
  f = (r(d[9]), t(r(d[10]))),
  y = t(r(d[11])),
  b = t(r(d[12])),
  _ = t(r(d[13])),
  P = function (t, s) {
    if (!s && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(s);
    if (o && o.has(t)) return o.get(t);
    var n = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, u) : null;
      p && (p.get || p.set) ? Object.defineProperty(n, u, p) : n[u] = t[u];
    }
    n.default = t, o && o.set(t, n);
    return n;
  }(r(d[14]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var s = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : s;
  })(t);
}
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var F = function (t) {
  (0, u.default)(O, t);
  var v,
    F,
    w = (v = O, F = T(), function () {
      var t,
        s = (0, c.default)(v);
      if (F) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(s, arguments, o);
      } else t = s.apply(this, arguments);
      return (0, p.default)(this, t);
    });
  function O() {
    var t;
    (0, n.default)(this, O);
    for (var s = arguments.length, o = new Array(s), l = 0; l < s; l++) o[l] = arguments[l];
    return (t = w.call.apply(w, [this].concat(o)))._isMounted = !1, t.state = {
      pressability: new h.default(t._createPressabilityConfig()),
      extraStyles: !0 === t.props.testOnly_pressed ? t._createExtraStyles() : null
    }, t;
  }
  return (0, l.default)(O, [{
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
        android_disableSound: this.props.touchSoundDisabled,
        onBlur: function (s) {
          b.default.isTV && t._hideUnderlay(), null != t.props.onBlur && t.props.onBlur(s);
        },
        onFocus: function (s) {
          b.default.isTV && t._showUnderlay(), null != t.props.onFocus && t.props.onFocus(s);
        },
        onLongPress: function (s) {
          null != t.props.onLongPress && t.props.onLongPress(s);
        },
        onPress: function (s) {
          var o;
          (null != t._hideTimeout && clearTimeout(t._hideTimeout), b.default.isTV) || (t._showUnderlay(), t._hideTimeout = setTimeout(function () {
            t._hideUnderlay();
          }, null != (o = t.props.delayPressOut) ? o : 0));
          null != t.props.onPress && t.props.onPress(s);
        },
        onPressIn: function (s) {
          null != t._hideTimeout && (clearTimeout(t._hideTimeout), t._hideTimeout = null), t._showUnderlay(), null != t.props.onPressIn && t.props.onPressIn(s);
        },
        onPressOut: function (s) {
          null == t._hideTimeout && t._hideUnderlay(), null != t.props.onPressOut && t.props.onPressOut(s);
        }
      };
    }
  }, {
    key: "_createExtraStyles",
    value: function () {
      var t;
      return {
        child: {
          opacity: null != (t = this.props.activeOpacity) ? t : .85
        },
        underlay: {
          backgroundColor: void 0 === this.props.underlayColor ? 'black' : this.props.underlayColor
        }
      };
    }
  }, {
    key: "_showUnderlay",
    value: function () {
      this._isMounted && this._hasPressHandler() && (this.setState({
        extraStyles: this._createExtraStyles()
      }), null != this.props.onShowUnderlay && this.props.onShowUnderlay());
    }
  }, {
    key: "_hideUnderlay",
    value: function () {
      null != this._hideTimeout && (clearTimeout(this._hideTimeout), this._hideTimeout = null), !0 !== this.props.testOnly_pressed && this._hasPressHandler() && (this.setState({
        extraStyles: null
      }), null != this.props.onHideUnderlay && this.props.onHideUnderlay());
    }
  }, {
    key: "_hasPressHandler",
    value: function () {
      return null != this.props.onPress || null != this.props.onPressIn || null != this.props.onPressOut || null != this.props.onLongPress;
    }
  }, {
    key: "render",
    value: function () {
      var t,
        n,
        l = P.Children.only(this.props.children),
        u = this.state.pressability.getEventHandlers(),
        p = (u.onBlur, u.onFocus, (0, o.default)(u, ["onBlur", "onFocus"]));
      return P.createElement(_.default, (0, s.default)({
        accessible: !1 !== this.props.accessible,
        accessibilityLabel: this.props.accessibilityLabel,
        accessibilityHint: this.props.accessibilityHint,
        accessibilityRole: this.props.accessibilityRole,
        accessibilityState: this.props.accessibilityState,
        accessibilityValue: this.props.accessibilityValue,
        accessibilityActions: this.props.accessibilityActions,
        onAccessibilityAction: this.props.onAccessibilityAction,
        importantForAccessibility: this.props.importantForAccessibility,
        accessibilityLiveRegion: this.props.accessibilityLiveRegion,
        accessibilityViewIsModal: this.props.accessibilityViewIsModal,
        accessibilityElementsHidden: this.props.accessibilityElementsHidden,
        style: f.default.compose(this.props.style, null == (t = this.state.extraStyles) ? void 0 : t.underlay),
        onLayout: this.props.onLayout,
        hitSlop: this.props.hitSlop,
        hasTVPreferredFocus: this.props.hasTVPreferredFocus,
        nextFocusDown: this.props.nextFocusDown,
        nextFocusForward: this.props.nextFocusForward,
        nextFocusLeft: this.props.nextFocusLeft,
        nextFocusRight: this.props.nextFocusRight,
        nextFocusUp: this.props.nextFocusUp,
        focusable: !1 !== this.props.focusable && void 0 !== this.props.onPress,
        nativeID: this.props.nativeID,
        testID: this.props.testID,
        ref: this.props.hostRef
      }, p), P.cloneElement(l, {
        style: f.default.compose(l.props.style, null == (n = this.state.extraStyles) ? void 0 : n.child)
      }), null);
    }
  }, {
    key: "componentDidMount",
    value: function () {
      var t = this;
      this._isMounted = !0, b.default.isTV && (this._tvTouchable = new y.default(this, {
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
      this.state.pressability.configure(this._createPressabilityConfig());
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      this._isMounted = !1, null != this._hideTimeout && clearTimeout(this._hideTimeout), b.default.isTV && null != this._tvTouchable && this._tvTouchable.destroy(), this.state.pressability.reset();
    }
  }]), O;
}(P.Component);
m.exports = P.forwardRef(function (t, o) {
  return P.createElement(F, (0, s.default)({}, t, {
    hostRef: o
  }));
});
}
