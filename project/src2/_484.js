/*!
 * module 484
 * deps: [1,456,58,459,55,485,465,487,488,468,467]
 */
export default function __module_484__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var O = t.state,
    j = t.screens,
    P = t.navigation,
    S = t.screenOptions,
    k = t.defaultScreenOptions,
    h = t.onAction,
    w = t.getState,
    M = t.setState,
    _ = t.addListener,
    E = t.addKeyedListener,
    A = t.onRouteFocus,
    D = t.router,
    L = t.emitter,
    C = f.useState({}),
    W = (0, u.default)(C, 2),
    F = W[0],
    K = W[1],
    R = f.useContext(s.default),
    x = R.onDispatchAction,
    N = R.onOptionsChange,
    T = f.useMemo(function () {
      return {
        navigation: P,
        onAction: h,
        addListener: _,
        addKeyedListener: E,
        onRouteFocus: A,
        onDispatchAction: x,
        onOptionsChange: N
      };
    }, [P, h, _, E, A, x, N]),
    q = (0, l.default)({
      state: O,
      getState: w,
      navigation: P,
      setOptions: K,
      router: D,
      emitter: L
    });
  return (0, p.default)(O.routes).reduce(function (t, u, l) {
    var p = j[u.name],
      P = q[u.key],
      h = (0, o.default)({}, 'object' == typeof S || null == S ? S : S({
        route: u,
        navigation: P
      }), 'object' == typeof p.options || null == p.options ? p.options : p.options({
        route: u,
        navigation: P
      }), F[u.key]),
      _ = (0, o.default)({}, 'function' == typeof k ? k({
        route: u,
        navigation: P,
        options: h
      }) : k, h),
      E = function () {
        return K(function (t) {
          if (u.key in t) {
            var o = u.key,
              f = (t[o], (0, n.default)(t, [o].map(b)));
            return f;
          }
          return t;
        });
      };
    return t[u.key] = {
      navigation: P,
      render: function () {
        return f.createElement(s.default.Provider, {
          key: u.key,
          value: T
        }, f.createElement(v.default.Provider, {
          value: P
        }, f.createElement(y.default.Provider, {
          value: u
        }, f.createElement(c.default, {
          navigation: P,
          route: u,
          screen: p,
          routeState: O.routes[l].state,
          getState: w,
          setState: M,
          options: _,
          clearOptions: E
        }))));
      },
      options: _
    }, t;
  }, {});
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = O(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  l = t(r(d[7])),
  p = t(r(d[8])),
  v = t(r(d[9])),
  y = t(r(d[10]));
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (O = function (t) {
    return t ? o : n;
  })(t);
}
function b(t) {
  var n = j(t, "string");
  return "symbol" == typeof n ? n : String(n);
}
function j(t, n) {
  if ("object" != typeof t || null === t) return t;
  var o = t[Symbol.toPrimitive];
  if (void 0 !== o) {
    var u = o.call(t, n || "default");
    if ("object" != typeof u) return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === n ? String : Number)(t);
}
}
