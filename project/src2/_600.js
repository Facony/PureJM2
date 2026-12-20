/*!
 * module 600
 * deps: [1,58,456,155,156,157,159,162,2,598,55]
 */
export default function __module_600__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  p = t(r(d[7])),
  s = r(d[8]),
  y = O(r(d[9])),
  h = O(r(d[10]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (v = function (t) {
    return t ? u : n;
  })(t);
}
function O(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = v(n);
  if (u && u.has(t)) return u.get(t);
  var o = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var f = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    f && (f.get || f.set) ? Object.defineProperty(o, c, f) : o[c] = t[c];
  }
  return o.default = t, u && u.set(t, o), o;
}
function E() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var T = function (t) {
  (0, c.default)(S, t);
  var v,
    O,
    T = (v = S, O = E(), function () {
      var t,
        n = (0, p.default)(v);
      if (O) {
        var u = (0, p.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function S() {
    var t;
    (0, o.default)(this, S);
    for (var n = arguments.length, u = new Array(n), l = 0; l < n; l++) u[l] = arguments[l];
    return (t = T.call.apply(T, [this].concat(u))).getChildStyleOpacityWithDefault = function () {
      var n = s.StyleSheet.flatten(t.props.style) || {};
      return null == n.opacity ? 1 : n.opacity;
    }, t.opacity = new s.Animated.Value(t.getChildStyleOpacityWithDefault()), t.setOpacityTo = function (n, u) {
      s.Animated.timing(t.opacity, {
        toValue: n,
        duration: u,
        easing: s.Easing.inOut(s.Easing.quad),
        useNativeDriver: !0
      }).start();
    }, t.onStateChange = function (n, u) {
      u === y.TOUCHABLE_STATE.BEGAN ? t.setOpacityTo(t.props.activeOpacity, 0) : u !== y.TOUCHABLE_STATE.UNDETERMINED && u !== y.TOUCHABLE_STATE.MOVED_OUTSIDE || t.setOpacityTo(t.getChildStyleOpacityWithDefault(), 150);
    }, t;
  }
  return (0, l.default)(S, [{
    key: "render",
    value: function () {
      var t = this.props,
        o = t.style,
        l = void 0 === o ? {} : o,
        c = (0, u.default)(t, ["style"]);
      return h.createElement(y.default, (0, n.default)({}, c, {
        style: [l, {
          opacity: this.opacity
        }],
        onStateChange: this.onStateChange
      }), this.props.children ? this.props.children : h.createElement(s.View, null));
    }
  }]), S;
}(h.Component);
e.default = T, T.defaultProps = (0, n.default)({}, y.default.defaultProps, {
  activeOpacity: .2
});
}
