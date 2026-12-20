/*!
 * module 572
 * deps: [1,58,456,55,2,441,573]
 */
export default function __module_572__(g,r,i,a,m,e,d) {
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
    var o = s(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, c, l) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3])),
  f = r(d[4]),
  c = r(d[5]),
  l = t(r(d[6]));
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (s = function (t) {
    return t ? o : n;
  })(t);
}
var p = (0, c.createNavigatorFactory)(function (t) {
  var s = t.initialRouteName,
    p = t.children,
    v = t.screenOptions,
    O = (0, o.default)(t, ["initialRouteName", "children", "screenOptions"]),
    y = {
      gestureEnabled: 'ios' === f.Platform.OS,
      animationEnabled: 'web' !== f.Platform.OS && 'windows' !== f.Platform.OS && 'macos' !== f.Platform.OS
    },
    P = (0, c.useNavigationBuilder)(c.StackRouter, {
      initialRouteName: s,
      children: p,
      screenOptions: 'function' == typeof v ? function () {
        return (0, n.default)({}, y, v.apply(void 0, arguments));
      } : (0, n.default)({}, y, v)
    }),
    b = P.state,
    w = P.descriptors,
    j = P.navigation;
  return u.useEffect(function () {
    return null == j.addListener ? void 0 : j.addListener('tabPress', function (t) {
      var o = j.isFocused();
      requestAnimationFrame(function () {
        b.index > 0 && o && !t.defaultPrevented && j.dispatch((0, n.default)({}, c.StackActions.popToTop(), {
          target: b.key
        }));
      });
    });
  }, [j, b.index, b.key]), u.createElement(l.default, (0, n.default)({}, O, {
    state: b,
    descriptors: w,
    navigation: j
  }));
});
e.default = p;
}
