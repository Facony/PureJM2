/*!
 * module 2148
 * deps: [1,58,456,441,55,607,2149]
 */
export default function __module_2148__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = r(d[3]),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = f(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, l, s) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[4])),
  l = r(d[5]),
  s = t(r(d[6]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (f = function (t) {
    return t ? o : n;
  })(t);
}
var p = (0, u.createNavigatorFactory)(function (t) {
  var f = t.initialRouteName,
    p = t.children,
    v = t.screenOptions,
    y = (0, o.default)(t, ["initialRouteName", "children", "screenOptions"]);
  if (!(0, l.screensEnabled)()) throw new Error('Native stack is only available if React Native Screens is enabled.');
  var O = (0, u.useNavigationBuilder)(u.StackRouter, {
      initialRouteName: f,
      children: p,
      screenOptions: v
    }),
    b = O.state,
    k = O.descriptors,
    P = O.navigation;
  return c.useEffect(function () {
    return null == P ? void 0 : null == P.addListener ? void 0 : P.addListener('tabPress', function (t) {
      var o = P.isFocused();
      requestAnimationFrame(function () {
        b.index > 0 && o && !t.defaultPrevented && P.dispatch((0, n.default)({}, u.StackActions.popToTop(), {
          target: b.key
        }));
      });
    });
  }, [P, b.index, b.key]), c.createElement(s.default, (0, n.default)({}, y, {
    state: b,
    navigation: P,
    descriptors: k
  }));
});
e.default = p;
}
