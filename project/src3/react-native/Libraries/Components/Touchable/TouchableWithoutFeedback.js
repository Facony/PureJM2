/*!
 * module 349
 * deps: [8,12,53,25,26,36,38,35,230,233,234,49,83,55]
 */
export default function __module_349__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  l = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  y = (r(d[9]), t(r(d[10]))),
  b = t(r(d[11])),
  h = (t(r(d[12])), function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var s = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, u) : null;
      c && (c.get || c.set) ? Object.defineProperty(s, u, c) : s[u] = t[u];
    }
    s.default = t, o && o.set(t, s);
    return s;
  }(r(d[13])));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function P(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = O(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var s = 0;
    return function () {
      return s >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[s++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function O(t, n) {
  if (t) {
    if ("string" == typeof t) return w(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? w(t, n) : void 0;
  }
}
function w(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, s = new Array(n); o < n; o++) s[o] = t[o];
  return s;
}
function I() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var A = ['accessibilityActions', 'accessibilityElementsHidden', 'accessibilityHint', 'accessibilityIgnoresInvertColors', 'accessibilityLabel', 'accessibilityLiveRegion', 'accessibilityRole', 'accessibilityState', 'accessibilityValue', 'accessibilityViewIsModal', 'hitSlop', 'importantForAccessibility', 'nativeID', 'onAccessibilityAction', 'onBlur', 'onFocus', 'onLayout', 'testID'],
  S = function (t) {
    (0, u.default)(S, t);
    var v,
      O,
      w = (v = S, O = I(), function () {
        var t,
          n = (0, f.default)(v);
        if (O) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function S() {
      var t;
      (0, s.default)(this, S);
      for (var n = arguments.length, o = new Array(n), l = 0; l < n; l++) o[l] = arguments[l];
      return (t = w.call.apply(w, [this].concat(o))).state = {
        pressability: new p.default(j(t.props))
      }, t;
    }
    return (0, l.default)(S, [{
      key: "render",
      value: function () {
        for (var t, s = h.Children.only(this.props.children), l = [s.props.children], u = this.state.pressability.getEventHandlers(), c = (u.onBlur, u.onFocus, (0, o.default)(u, ["onBlur", "onFocus"])), f = (0, n.default)({}, c, {
            accessible: !1 !== this.props.accessible,
            focusable: !1 !== this.props.focusable && void 0 !== this.props.onPress
          }), p = P(A); !(t = p()).done;) {
          var y = t.value;
          void 0 !== this.props[y] && (f[y] = this.props[y]);
        }
        return h.cloneElement.apply(h, [s, f].concat(l));
      }
    }, {
      key: "componentDidMount",
      value: function () {
        var t = this;
        b.default.isTV && (this._tvTouchable = new y.default(this, {
          getDisabled: function () {
            return !0 === t.props.disabled;
          },
          onBlur: function (n) {
            null != t.props.onBlur && t.props.onBlur(n);
          },
          onFocus: function (n) {
            null != t.props.onFocus && t.props.onFocus(n);
          },
          onPress: function (n) {
            null != t.props.onPress && t.props.onPress(n);
          }
        }));
      }
    }, {
      key: "componentDidUpdate",
      value: function () {
        this.state.pressability.configure(j(this.props));
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        b.default.isTV && null != this._tvTouchable && this._tvTouchable.destroy(), this.state.pressability.reset();
      }
    }]), S;
  }(h.Component);
function j(t) {
  return {
    cancelable: !t.rejectResponderTermination,
    disabled: t.disabled,
    hitSlop: t.hitSlop,
    delayLongPress: t.delayLongPress,
    delayPressIn: t.delayPressIn,
    delayPressOut: t.delayPressOut,
    pressRectOffset: t.pressRetentionOffset,
    android_disableSound: t.touchSoundDisabled,
    onBlur: t.onBlur,
    onFocus: t.onFocus,
    onLongPress: t.onLongPress,
    onPress: t.onPress,
    onPressIn: t.onPressIn,
    onPressOut: t.onPressOut
  };
}
m.exports = S;
}
