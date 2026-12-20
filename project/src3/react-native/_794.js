/*!
 * module 794
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_794__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = s(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var f = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, c, f) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[6])),
  p = r(d[7]);
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (s = function (t) {
    return t ? o : n;
  })(t);
}
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function b() {
  return (b = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var l in o) Object.prototype.hasOwnProperty.call(o, l) && (t[l] = o[l]);
    }
    return t;
  }).apply(this, arguments);
}
function O(t, n) {
  if (null == t) return {};
  var o,
    l,
    u = v(t, n);
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(t);
    for (l = 0; l < c.length; l++) o = c[l], n.indexOf(o) >= 0 || Object.prototype.propertyIsEnumerable.call(t, o) && (u[o] = t[o]);
  }
  return u;
}
function v(t, n) {
  if (null == t) return {};
  var o,
    l,
    u = {},
    c = Object.keys(t);
  for (l = 0; l < c.length; l++) o = c[l], n.indexOf(o) >= 0 || (u[o] = t[o]);
  return u;
}
var h,
  j,
  P,
  w = function (t) {
    (0, l.default)(j, t);
    var s,
      v,
      h = (s = j, v = y(), function () {
        var t,
          n = (0, c.default)(s);
        if (v) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function j() {
      return (0, n.default)(this, j), h.apply(this, arguments);
    }
    return (0, o.default)(j, [{
      key: "render",
      value: function () {
        var t = this.props,
          n = t.style,
          o = t.pressOpacity,
          l = t.pressColor,
          u = t.borderless,
          c = t.children,
          s = O(t, ["style", "pressOpacity", "pressColor", "borderless", "children"]);
        return 'android' === p.Platform.OS && p.Platform.Version >= 21 ? f.createElement(p.TouchableNativeFeedback, b({}, s, {
          background: p.TouchableNativeFeedback.Ripple(l, u)
        }), f.createElement(p.View, {
          style: n
        }, f.Children.only(c))) : f.createElement(p.TouchableOpacity, b({}, s, {
          style: n,
          activeOpacity: o
        }), c);
      }
    }]), j;
  }(f.Component);
e.default = w, P = {
  pressColor: 'rgba(255, 255, 255, .4)'
}, (j = "defaultProps") in (h = w) ? Object.defineProperty(h, j, {
  value: P,
  enumerable: !0,
  configurable: !0,
  writable: !0
}) : h[j] = P;
}
