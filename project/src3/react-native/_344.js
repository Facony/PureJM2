/*!
 * module 344
 * deps: [8,12,53,25,26,36,38,35,49,55,59,345,346]
 */
export default function __module_344__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  h = t(r(d[8])),
  p = b(r(d[9])),
  v = t(r(d[10])),
  C = b(r(d[11])),
  y = b(r(d[12]));
function R(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (R = function (t) {
    return t ? o : n;
  })(t);
}
function b(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = R(n);
  if (o && o.has(t)) return o.get(t);
  var l = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var s = u ? Object.getOwnPropertyDescriptor(t, c) : null;
    s && (s.get || s.set) ? Object.defineProperty(l, c, s) : l[c] = t[c];
  }
  return l.default = t, o && o.set(t, l), l;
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
var w = function (t) {
    (0, c.default)(O, t);
    var R,
      b,
      w = (R = O, b = _(), function () {
        var t,
          n = (0, f.default)(R);
        if (b) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function O() {
      var t;
      (0, l.default)(this, O);
      for (var n = arguments.length, o = new Array(n), u = 0; u < n; u++) o[u] = arguments[u];
      return (t = w.call.apply(w, [this].concat(o)))._handleChange = function (n) {
        null != t.props.onChange && t.props.onChange(n), null != t.props.onValueChange && t.props.onValueChange(n.nativeEvent.value), t._lastNativeValue = n.nativeEvent.value, t.forceUpdate();
      }, t._handleSwitchNativeComponentRef = function (n) {
        t._nativeSwitchRef = n;
      }, t;
    }
    return (0, u.default)(O, [{
      key: "render",
      value: function () {
        var t,
          l = this.props,
          u = l.disabled,
          c = l.ios_backgroundColor,
          s = (l.onChange, l.onValueChange, l.style),
          f = l.thumbColor,
          R = l.trackColor,
          b = l.value,
          _ = (0, o.default)(l, ["disabled", "ios_backgroundColor", "onChange", "onValueChange", "style", "thumbColor", "trackColor", "value"]),
          w = null == R ? void 0 : R.false,
          O = null == R ? void 0 : R.true;
        if ('android' === h.default.OS) {
          var V,
            j = {
              enabled: !0 !== u,
              on: !0 === b,
              style: s,
              thumbTintColor: f,
              trackColorForFalse: w,
              trackColorForTrue: O,
              trackTintColor: !0 === b ? O : w
            };
          return p.createElement(C.default, (0, n.default)({}, _, j, {
            accessibilityRole: null != (V = _.accessibilityRole) ? V : 'switch',
            onChange: this._handleChange,
            onResponderTerminationRequest: S,
            onStartShouldSetResponder: k,
            ref: this._handleSwitchNativeComponentRef
          }));
        }
        var N = {
          disabled: u,
          onTintColor: O,
          style: v.default.compose({
            height: 31,
            width: 51
          }, v.default.compose(s, null == c ? null : {
            backgroundColor: c,
            borderRadius: 16
          })),
          thumbTintColor: f,
          tintColor: w,
          value: !0 === b
        };
        return p.createElement(y.default, (0, n.default)({}, _, N, {
          accessibilityRole: null != (t = _.accessibilityRole) ? t : 'switch',
          onChange: this._handleChange,
          onResponderTerminationRequest: S,
          onStartShouldSetResponder: k,
          ref: this._handleSwitchNativeComponentRef
        }));
      }
    }, {
      key: "componentDidUpdate",
      value: function () {
        var t = {},
          n = !0 === this.props.value;
        this._lastNativeValue !== n && (t.value = n), Object.keys(t).length > 0 && this._nativeSwitchRef && this._nativeSwitchRef.setNativeProps && ('android' === h.default.OS ? C.Commands.setNativeValue(this._nativeSwitchRef, t.value) : y.Commands.setValue(this._nativeSwitchRef, t.value));
      }
    }]), O;
  }(p.Component),
  S = function () {
    return !1;
  },
  k = function () {
    return !0;
  };
m.exports = w;
}
