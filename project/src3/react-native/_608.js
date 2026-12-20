/*!
 * module 608
 * deps: [1,58,456,155,156,157,159,162,55,2,607]
 */
export default function __module_608__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.MaybeScreen = e.MaybeScreenContainer = e.shouldUseActivityState = void 0;
var n,
  l,
  c = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  s = t(r(d[5])),
  y = t(r(d[6])),
  p = t(r(d[7])),
  v = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var l = h(n);
    if (l && l.has(t)) return l.get(t);
    var c = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var o in t) if ("default" !== o && Object.prototype.hasOwnProperty.call(t, o)) {
      var f = u ? Object.getOwnPropertyDescriptor(t, o) : null;
      f && (f.get || f.set) ? Object.defineProperty(c, o, f) : c[o] = t[o];
    }
    c.default = t, l && l.set(t, c);
    return c;
  }(r(d[8])),
  b = r(d[9]);
function h(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (h = function (t) {
    return t ? l : n;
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
try {
  l = r(d[10]);
} catch (t) {}
var O = function (t) {
    (0, s.default)(O, t);
    var n,
      l,
      h = (n = O, l = S(), function () {
        var t,
          c = (0, p.default)(n);
        if (l) {
          var u = (0, p.default)(this).constructor;
          t = Reflect.construct(c, arguments, u);
        } else t = c.apply(this, arguments);
        return (0, y.default)(this, t);
      });
    function O() {
      return (0, o.default)(this, O), h.apply(this, arguments);
    }
    return (0, f.default)(O, [{
      key: "render",
      value: function () {
        var t = this.props,
          n = t.active,
          l = t.style,
          o = (0, u.default)(t, ["active", "style"]);
        return v.createElement(b.View, (0, c.default)({
          hidden: !n,
          style: [l, {
            display: n ? 'flex' : 'none'
          }]
        }, o));
      }
    }]), O;
  }(v.Component),
  w = b.Animated.createAnimatedComponent(O),
  E = null == (n = l) ? void 0 : n.shouldUseActivityState;
e.shouldUseActivityState = E;
e.MaybeScreenContainer = function (t) {
  var n,
    o = t.enabled,
    f = (0, u.default)(t, ["enabled"]);
  return o && 'web' !== b.Platform.OS && null != (n = l) && n.screensEnabled() ? v.createElement(l.ScreenContainer, (0, c.default)({
    enabled: o
  }, f)) : v.createElement(b.View, f);
};
e.MaybeScreen = function (t) {
  var n,
    o = t.enabled,
    f = t.active,
    s = (0, u.default)(t, ["enabled", "active"]);
  return o && 'web' === b.Platform.OS ? v.createElement(w, (0, c.default)({
    active: f
  }, s)) : o && null != (n = l) && n.screensEnabled() ? E ? v.createElement(l.Screen, (0, c.default)({
    enabled: o,
    activityState: f
  }, s)) : v.createElement(l.Screen, (0, c.default)({
    enabled: o,
    active: f
  }, s)) : v.createElement(b.View, s);
};
}
