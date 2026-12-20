/*!
 * module 800
 * deps: [1,155,156,157,159,162,55]
 */
export default function __module_800__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  return function (n) {
    var o = n.route,
      u = n.jumpTo,
      f = n.position;
    return l.createElement(O, {
      key: o.key,
      component: t[o.key],
      route: o,
      jumpTo: u,
      position: f
    });
  };
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, c, l) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[6]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (p = function (t) {
    return t ? o : n;
  })(t);
}
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function y(t, n) {
  if (null == t) return {};
  var o,
    u,
    f = v(t, n);
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(t);
    for (u = 0; u < c.length; u++) o = c[u], n.indexOf(o) >= 0 || Object.prototype.propertyIsEnumerable.call(t, o) && (f[o] = t[o]);
  }
  return f;
}
function v(t, n) {
  if (null == t) return {};
  var o,
    u,
    f = {},
    c = Object.keys(t);
  for (u = 0; u < c.length; u++) o = c[u], n.indexOf(o) >= 0 || (f[o] = t[o]);
  return f;
}
var O = function (t) {
  (0, u.default)(b, t);
  var p,
    v,
    O = (p = b, v = s(), function () {
      var t,
        n = (0, c.default)(p);
      if (v) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function b() {
    return (0, n.default)(this, b), O.apply(this, arguments);
  }
  return (0, o.default)(b, [{
    key: "render",
    value: function () {
      var t = this.props,
        n = t.component,
        o = y(t, ["component"]);
      return l.createElement(n, o);
    }
  }]), b;
}(l.PureComponent);

}
