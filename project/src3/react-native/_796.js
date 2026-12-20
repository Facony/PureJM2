/*!
 * module 796
 * deps: [1,448,155,156,161,157,159,162,55,2,740,795]
 */
export default function __module_796__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  s = w(r(d[8])),
  h = r(d[9]),
  y = w(r(d[10])),
  v = t(r(d[11]));
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (b = function (t) {
    return t ? o : n;
  })(t);
}
function w(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = b(n);
  if (o && o.has(t)) return o.get(t);
  var u = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
    c && (c.get || c.set) ? Object.defineProperty(u, f, c) : u[f] = t[f];
  }
  return u.default = t, o && o.set(t, u), u;
}
function O() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function I(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var P = y.EasingNode || y.Easing,
  R = y.default.multiply,
  M = y.default.Extrapolate,
  j = y.default.interpolateNode || y.default.interpolate,
  k = function (t) {
    (0, f.default)(W, t);
    var b,
      w,
      k = (b = W, w = O(), function () {
        var t,
          n = (0, p.default)(b);
        if (w) {
          var o = (0, p.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function W() {
      var t;
      (0, o.default)(this, W);
      for (var u = arguments.length, f = new Array(u), c = 0; c < u; c++) f[c] = arguments[c];
      return t = k.call.apply(k, [this].concat(f)), I((0, l.default)(t), "fadeInIndicator", function () {
        var n = t.props,
          o = n.navigationState,
          u = n.layout,
          l = n.width,
          f = n.getTabWidth;
        !t.isIndicatorShown && 'auto' === l && u.width && o.routes.every(function (t, n) {
          return f(n);
        }) && (t.isIndicatorShown = !0, y.default.timing(t.opacity, {
          duration: 150,
          toValue: 1,
          easing: P.in(P.linear)
        }).start());
      }), I((0, l.default)(t), "isIndicatorShown", !1), I((0, l.default)(t), "opacity", new y.default.Value('auto' === t.props.width ? 0 : 1)), I((0, l.default)(t), "getTranslateX", (0, v.default)(function (t, o, u) {
        var l = o.map(function (t, n) {
            return n;
          }),
          f = o.reduce(function (t, o, l) {
            return 0 === l ? [0] : [].concat((0, n.default)(t), [t[l - 1] + u(l - 1)]);
          }, []),
          c = j(t, {
            inputRange: l,
            outputRange: f,
            extrapolate: M.CLAMP
          });
        return R(c, h.I18nManager.isRTL ? -1 : 1);
      })), I((0, l.default)(t), "getWidth", (0, v.default)(function (t, n, o) {
        var u = n.map(function (t, n) {
            return n;
          }),
          l = u.map(o);
        return j(t, {
          inputRange: u,
          outputRange: l,
          extrapolate: M.CLAMP
        });
      })), t;
    }
    return (0, u.default)(W, [{
      key: "componentDidMount",
      value: function () {
        this.fadeInIndicator();
      }
    }, {
      key: "componentDidUpdate",
      value: function () {
        this.fadeInIndicator();
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.position,
          o = t.navigationState,
          u = t.getTabWidth,
          l = t.width,
          f = t.style,
          c = t.layout,
          p = o.routes,
          h = p.length > 1 ? this.getTranslateX(n, p, u) : 0,
          v = 'auto' === l ? p.length > 1 ? this.getWidth(n, p, u) : u(0) : l;
        return s.createElement(y.default.View, {
          style: [S.indicator, {
            width: v
          }, c.width ? {
            transform: [{
              translateX: h
            }]
          } : {
            left: "".concat(100 / p.length * o.index, "%")
          }, 'auto' === l ? {
            opacity: this.opacity
          } : null, f]
        });
      }
    }]), W;
  }(s.Component);
e.default = k;
var S = h.StyleSheet.create({
  indicator: {
    backgroundColor: '#ffeb3b',
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    height: 2
  }
});
}
