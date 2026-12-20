/*!
 * module 793
 * deps: [1,155,156,161,157,159,162,55,2,794,740,795]
 */
export default function __module_793__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var l = h(n);
    if (l && l.has(t)) return l.get(t);
    var o = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(o, c, s) : o[c] = t[c];
    }
    o.default = t, l && l.set(t, o);
    return o;
  }(r(d[7])),
  p = r(d[8]),
  y = t(r(d[9])),
  v = t(r(d[10])),
  b = t(r(d[11]));
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (h = function (t) {
    return t ? l : n;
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
function w(t, n, l) {
  return n in t ? Object.defineProperty(t, n, {
    value: l,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = l, t;
}
var P = v.default.interpolateNode || v.default.interpolate,
  S = function (t) {
    (0, u.default)(j, t);
    var h,
      S,
      R = (h = j, S = O(), function () {
        var t,
          n = (0, s.default)(h);
        if (S) {
          var l = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, l);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function j() {
      var t;
      (0, n.default)(this, j);
      for (var l = arguments.length, u = new Array(l), c = 0; c < l; c++) u[c] = arguments[c];
      return t = R.call.apply(R, [this].concat(u)), w((0, o.default)(t), "getActiveOpacity", (0, b.default)(function (t, n, l) {
        if (n.length > 1) {
          var o = n.map(function (t, n) {
            return n;
          });
          return P(t, {
            inputRange: o,
            outputRange: o.map(function (t) {
              return t === l ? 1 : 0;
            })
          });
        }
        return 1;
      })), w((0, o.default)(t), "getInactiveOpacity", (0, b.default)(function (t, n, l) {
        if (n.length > 1) {
          var o = n.map(function (t, n) {
            return n;
          });
          return P(t, {
            inputRange: o,
            outputRange: o.map(function (t) {
              return t === l ? 0 : 1;
            })
          });
        }
        return 0;
      })), t;
    }
    return (0, l.default)(j, [{
      key: "render",
      value: function () {
        var t = this.props,
          n = t.route,
          l = t.position,
          o = t.navigationState,
          u = t.renderLabel,
          c = t.renderIcon,
          s = t.renderBadge,
          b = t.getLabelText,
          h = t.getTestID,
          O = t.getAccessibilityLabel,
          w = t.getAccessible,
          P = t.activeColor,
          S = void 0 === P ? "rgba(255, 255, 255, 1)" : P,
          R = t.inactiveColor,
          j = void 0 === R ? "rgba(255, 255, 255, 0.7)" : R,
          C = t.pressColor,
          L = t.pressOpacity,
          V = t.labelStyle,
          x = t.style,
          I = t.onLayout,
          T = t.onPress,
          _ = t.onLongPress,
          k = o.routes.indexOf(n),
          A = o.index === k,
          M = this.getActiveOpacity(l, o.routes, k),
          D = this.getInactiveOpacity(l, o.routes, k),
          B = null,
          W = null;
        if (c) {
          var F = c({
              route: n,
              focused: !0,
              color: S
            }),
            H = c({
              route: n,
              focused: !1,
              color: j
            });
          null != H && null != F && (B = f.createElement(p.View, {
            style: E.icon
          }, f.createElement(v.default.View, {
            style: {
              opacity: D
            }
          }, H), f.createElement(v.default.View, {
            style: [p.StyleSheet.absoluteFill, {
              opacity: M
            }]
          }, F)));
        }
        var N = void 0 !== u ? u : function (t) {
          var n = t.route,
            l = t.color,
            o = b({
              route: n
            });
          return 'string' == typeof o ? f.createElement(v.default.Text, {
            style: [E.label, B ? {
              marginTop: 0
            } : null, V, {
              color: l
            }]
          }, o) : o;
        };
        if (N) {
          var q = N({
              route: n,
              focused: !0,
              color: S
            }),
            z = N({
              route: n,
              focused: !1,
              color: j
            });
          W = f.createElement(p.View, null, f.createElement(v.default.View, {
            style: {
              opacity: D
            }
          }, z), f.createElement(v.default.View, {
            style: [p.StyleSheet.absoluteFill, {
              opacity: M
            }]
          }, q));
        }
        var G = p.StyleSheet.flatten(x),
          J = void 0 !== (null === G || void 0 === G ? void 0 : G.width) ? null : {
            flex: 1
          },
          K = {
            route: n
          },
          Q = O(K);
        Q = void 0 !== Q ? Q : b(K);
        var U = s ? s(K) : null;
        return f.createElement(y.default, {
          borderless: !0,
          testID: h(K),
          accessible: w(K),
          accessibilityLabel: Q,
          accessibilityTraits: A ? ['button', 'selected'] : 'button',
          accessibilityComponentType: "button",
          accessibilityRole: "tab",
          accessibilityState: {
            selected: A
          },
          accessibilityStates: A ? ['selected'] : [],
          pressColor: C,
          pressOpacity: L,
          delayPressIn: 0,
          onLayout: I,
          onPress: T,
          onLongPress: _,
          style: J
        }, f.createElement(p.View, {
          pointerEvents: "none",
          style: [E.item, G]
        }, B, W, null != U ? f.createElement(p.View, {
          style: E.badge
        }, U) : null));
      }
    }]), j;
  }(f.Component);
e.default = S;
var E = p.StyleSheet.create({
  label: {
    margin: 4,
    backgroundColor: 'transparent'
  },
  icon: {
    margin: 2
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    minHeight: 48
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0
  }
});
}
