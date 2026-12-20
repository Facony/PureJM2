/*!
 * module 736
 * deps: [1,58,456,55,441,737]
 */
export default function __module_736__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = l(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var p = c ? Object.getOwnPropertyDescriptor(t, f) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, f, p) : u[f] = t[f];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3])),
  c = r(d[4]),
  f = t(r(d[5]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
var p = (0, c.createNavigatorFactory)(function (t) {
  var l = t.initialRouteName,
    p = t.backBehavior,
    s = t.children,
    v = t.screenOptions,
    O = (0, o.default)(t, ["initialRouteName", "backBehavior", "children", "screenOptions"]),
    b = (0, c.useNavigationBuilder)(c.TabRouter, {
      initialRouteName: l,
      backBehavior: p,
      children: s,
      screenOptions: v
    }),
    y = b.state,
    h = b.descriptors,
    j = b.navigation;
  return u.createElement(f.default, (0, n.default)({}, O, {
    state: y,
    navigation: j,
    descriptors: h
  }));
});
e.default = p;
}
