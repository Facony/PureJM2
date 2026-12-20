/*!
 * module 229
 * deps: [8,12,53,25,26,36,38,35,230,233,234,84,86,49,83,77,55,3]
 */
export default function __module_229__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  u = t(r(d[6])),
  p = t(r(d[7])),
  f = t(r(d[8])),
  h = (r(d[9]), t(r(d[10]))),
  b = r(d[11]),
  y = t(r(d[12])),
  v = t(r(d[13])),
  P = (t(r(d[14])), t(r(d[15]))),
  F = function (t, s) {
    if (!s && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = R(s);
    if (o && o.has(t)) return o.get(t);
    var n = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var u = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      u && (u.get || u.set) ? Object.defineProperty(n, c, u) : n[c] = t[c];
    }
    n.default = t, o && o.set(t, n);
    return n;
  }(r(d[16])),
  O = t(r(d[17]));
function R(t) {
  if ("function" != typeof WeakMap) return null;
  var s = new WeakMap(),
    o = new WeakMap();
  return (R = function (t) {
    return t ? o : s;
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
var _ = function (t) {
  (0, c.default)(_, t);
  var P,
    O,
    R = (P = _, O = S(), function () {
      var t,
        s = (0, p.default)(P);
      if (O) {
        var o = (0, p.default)(this).constructor;
        t = Reflect.construct(s, arguments, o);
      } else t = s.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function _() {
    var t;
    (0, n.default)(this, _);
    for (var s = arguments.length, o = new Array(s), l = 0; l < s; l++) o[l] = arguments[l];
    return (t = R.call.apply(R, [this].concat(o))).state = {
      pressability: new f.default(t._createPressabilityConfig())
    }, t;
  }
  return (0, l.default)(_, [{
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
        onLongPress: this.props.onLongPress,
        onPress: this.props.onPress,
        onPressIn: function (s) {
          'android' === v.default.OS && (t._dispatchPressedStateChange(!0), t._dispatchHotspotUpdate(s)), null != t.props.onPressIn && t.props.onPressIn(s);
        },
        onPressMove: function (s) {
          'android' === v.default.OS && t._dispatchHotspotUpdate(s);
        },
        onPressOut: function (s) {
          'android' === v.default.OS && t._dispatchPressedStateChange(!1), null != t.props.onPressOut && t.props.onPressOut(s);
        }
      };
    }
  }, {
    key: "_dispatchPressedStateChange",
    value: function (t) {
      if ('android' === v.default.OS) {
        var s = y.default.findHostInstance_DEPRECATED(this);
        null == s ? console.warn("Touchable: Unable to find HostComponent instance. Has your Touchable component been unmounted?") : b.Commands.setPressed(s, t);
      }
    }
  }, {
    key: "_dispatchHotspotUpdate",
    value: function (t) {
      if ('android' === v.default.OS) {
        var s = t.nativeEvent,
          o = s.locationX,
          n = s.locationY,
          l = y.default.findHostInstance_DEPRECATED(this);
        null == l ? console.warn("Touchable: Unable to find HostComponent instance. Has your Touchable component been unmounted?") : b.Commands.hotspotUpdate(l, null != o ? o : 0, null != n ? n : 0);
      }
    }
  }, {
    key: "render",
    value: function () {
      var t = F.Children.only(this.props.children),
        n = [t.props.children],
        l = this.state.pressability.getEventHandlers(),
        c = (l.onBlur, l.onFocus, (0, o.default)(l, ["onBlur", "onFocus"]));
      return F.cloneElement.apply(F, [t, (0, s.default)({}, c, k(void 0 === this.props.background ? _.SelectableBackground() : this.props.background, !0 === this.props.useForeground), {
        accessible: !1 !== this.props.accessible,
        accessibilityLabel: this.props.accessibilityLabel,
        accessibilityRole: this.props.accessibilityRole,
        accessibilityState: this.props.accessibilityState,
        accessibilityActions: this.props.accessibilityActions,
        onAccessibilityAction: this.props.onAccessibilityAction,
        accessibilityValue: this.props.accessibilityValue,
        importantForAccessibility: this.props.importantForAccessibility,
        accessibilityLiveRegion: this.props.accessibilityLiveRegion,
        accessibilityViewIsModal: this.props.accessibilityViewIsModal,
        accessibilityElementsHidden: this.props.accessibilityElementsHidden,
        hasTVPreferredFocus: this.props.hasTVPreferredFocus,
        hitSlop: this.props.hitSlop,
        focusable: !1 !== this.props.focusable && void 0 !== this.props.onPress && !this.props.disabled,
        nativeID: this.props.nativeID,
        nextFocusDown: this.props.nextFocusDown,
        nextFocusForward: this.props.nextFocusForward,
        nextFocusLeft: this.props.nextFocusLeft,
        nextFocusRight: this.props.nextFocusRight,
        nextFocusUp: this.props.nextFocusUp,
        onLayout: this.props.onLayout,
        testID: this.props.testID
      })].concat(n));
    }
  }, {
    key: "componentDidMount",
    value: function () {
      var t = this;
      v.default.isTV && (this._tvTouchable = new h.default(this, {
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
      v.default.isTV && null != this._tvTouchable && this._tvTouchable.destroy(), this.state.pressability.reset();
    }
  }]), _;
}(F.Component);
_.SelectableBackground = function (t) {
  return {
    type: 'ThemeAttrAndroid',
    attribute: 'selectableItemBackground',
    rippleRadius: t
  };
}, _.SelectableBackgroundBorderless = function (t) {
  return {
    type: 'ThemeAttrAndroid',
    attribute: 'selectableItemBackgroundBorderless',
    rippleRadius: t
  };
}, _.Ripple = function (t, s, o) {
  var n = (0, P.default)(t);
  return (0, O.default)(null == n || 'number' == typeof n, 'Unexpected color given for Ripple color'), {
    type: 'RippleAndroid',
    color: n,
    borderless: s,
    rippleRadius: o
  };
}, _.canUseNativeForeground = function () {
  return 'android' === v.default.OS && v.default.Version >= 23;
};
var k = 'android' === v.default.OS ? function (t, s) {
  return s && _.canUseNativeForeground() ? {
    nativeForegroundAndroid: t
  } : {
    nativeBackgroundAndroid: t
  };
} : function (t, s) {
  return null;
};
m.exports = _;
}
