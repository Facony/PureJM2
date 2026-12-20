/*!
 * module 597
 * deps: [1,58,456,155,156,157,159,162,2,55,598]
 */
export default function __module_597__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  p = t(r(d[6])),
  s = t(r(d[7])),
  c = r(d[8]),
  y = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, f, p) : u[f] = t[f];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[9])),
  b = t(r(d[10]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var B = function (t) {
  (0, f.default)(P, t);
  var c,
    v,
    B = (c = P, v = h(), function () {
      var t,
        n = (0, s.default)(c);
      if (v) {
        var o = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, p.default)(this, t);
    });
  function P() {
    return (0, u.default)(this, P), B.apply(this, arguments);
  }
  return (0, l.default)(P, [{
    key: "getExtraButtonProps",
    value: function () {
      var t = {},
        n = this.props.background;
      return n && ('RippleAndroid' === n.type ? (t.borderless = n.borderless, t.rippleColor = n.color) : 'ThemeAttrAndroid' === n.type && (t.borderless = 'selectableItemBackgroundBorderless' === n.attribute), t.rippleRadius = n.rippleRadius), t.foreground = this.props.useForeground, t;
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        u = t.style,
        l = void 0 === u ? {} : u,
        f = (0, o.default)(t, ["style"]);
      return y.createElement(b.default, (0, n.default)({}, f, {
        style: l,
        extraButtonProps: this.getExtraButtonProps()
      }));
    }
  }]), P;
}(y.Component);
e.default = B, B.defaultProps = (0, n.default)({}, b.default.defaultProps, {
  useForeground: !0,
  extraButtonProps: {
    rippleColor: null
  }
}), B.SelectableBackground = function (t) {
  return {
    type: 'ThemeAttrAndroid',
    attribute: 'selectableItemBackground',
    rippleRadius: t
  };
}, B.SelectableBackgroundBorderless = function (t) {
  return {
    type: 'ThemeAttrAndroid',
    attribute: 'selectableItemBackgroundBorderless',
    rippleRadius: t
  };
}, B.Ripple = function (t, n, o) {
  return {
    type: 'RippleAndroid',
    color: t,
    borderless: n,
    rippleRadius: o
  };
}, B.canUseNativeForeground = function () {
  return c.Platform.Version >= 23;
};
}
