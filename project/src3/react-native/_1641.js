/*!
 * module 1641
 * deps: [1,58,448,155,156,161,157,159,162,55,2,1642]
 */
export default function __module_1641__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  s = t(r(d[5])),
  l = t(r(d[6])),
  c = t(r(d[7])),
  p = t(r(d[8])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = h(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, s) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, s, l) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[9])),
  y = r(d[10]),
  b = t(r(d[11]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (h = function (t) {
    return t ? o : n;
  })(t);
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
function j() {
  return (j = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (t[u] = o[u]);
    }
    return t;
  }).apply(this, arguments);
}
function w(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var P = y.Dimensions.get("window"),
  x = function (t) {
    (0, l.default)(M, t);
    var h,
      P,
      x = (h = M, P = O(), function () {
        var t,
          n = (0, p.default)(h);
        if (P) {
          var o = (0, p.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function M(t) {
      var f;
      return (0, u.default)(this, M), f = x.call(this, t), w((0, s.default)(f), "show", function (t, u) {
        var s = (null === u || void 0 === u ? void 0 : u.id) || Math.random().toString(),
          l = function () {
            return f.hide(s);
          };
        return requestAnimationFrame(function () {
          f.setState({
            toasts: f.state.toasts.filter(function (t) {
              return t.id !== s;
            })
          }), f.setState({
            toasts: [(0, n.default)({
              id: s,
              onClose: l,
              message: t
            }, u)].concat((0, o.default)(f.state.toasts))
          });
        }), s;
      }), w((0, s.default)(f), "update", function (t, o, u) {
        f.setState({
          toasts: f.state.toasts.map(function (f) {
            return f.id === t ? (0, n.default)({}, f, {
              message: o
            }, u) : f;
          })
        });
      }), w((0, s.default)(f), "hide", function (t) {
        f.setState({
          toasts: f.state.toasts.filter(function (n) {
            return n.id !== t;
          })
        });
      }), f.state = {
        toasts: []
      }, f;
    }
    return (0, f.default)(M, [{
      key: "render",
      value: function () {
        var t = this,
          n = this.state.toasts,
          o = this.props,
          u = o.placement,
          f = o.offset,
          s = {
            bottom: "bottom" === u ? f : void 0,
            top: "top" === u ? f : void 0,
            justifyContent: "bottom" === u ? "flex-end" : "flex-start",
            flexDirection: "bottom" === u ? "column" : "column-reverse"
          };
        return v.default.createElement(y.KeyboardAvoidingView, {
          behavior: "ios" === y.Platform.OS ? "position" : void 0,
          style: [S.container, s],
          pointerEvents: "box-none"
        }, n.map(function (n) {
          return v.default.createElement(b.default, j({
            key: n.id
          }, t.props, n));
        }));
      }
    }]), M;
  }(v.Component);
w(x, "defaultProps", {
  placement: "bottom",
  offset: 60
});
var S = y.StyleSheet.create({
    container: {
      flex: 0,
      position: "absolute",
      maxWidth: 10 * P.width * 9,
      bottom: 100,
      justifyContent: "flex-end",
      alignItems: "center",
      borderRadius: 5,
      zIndex: 999,
      left: "10%",
      right: "10%"
    },
    message: {
      color: "#333"
    }
  }),
  M = x;
e.default = M;
}
