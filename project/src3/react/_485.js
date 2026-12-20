/*!
 * module 485
 * deps: [1,58,55,466,486,463,472]
 */
export default function __module_485__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var s = t.screen,
    p = t.route,
    v = t.navigation,
    y = t.routeState,
    k = t.getState,
    b = t.setState,
    O = t.options,
    j = t.clearOptions,
    C = u.useRef(),
    P = u.useCallback(function () {
      return C.current;
    }, []),
    E = (0, l.default)({
      key: p.key,
      options: O,
      navigation: v
    }).addOptionsGetter,
    M = u.useCallback(function (t) {
      C.current = t;
    }, []),
    _ = u.useCallback(function () {
      var t = k(),
        n = t.routes.find(function (t) {
          return t.key === p.key;
        });
      return n ? n.state : void 0;
    }, [k, p.key]),
    h = u.useCallback(function (t) {
      var u = k();
      b((0, n.default)({}, u, {
        routes: u.routes.map(function (u) {
          return u.key === p.key ? (0, n.default)({}, u, {
            state: t
          }) : u;
        })
      }));
    }, [k, p.key, b]),
    w = u.useRef(!0);
  u.useEffect(function () {
    w.current = !1;
  }), u.useEffect(function () {
    return j;
  }, []);
  var S = u.useCallback(function () {
      return w.current;
    }, []),
    W = u.useMemo(function () {
      return {
        state: y,
        getState: _,
        setState: h,
        getKey: P,
        setKey: M,
        getIsInitial: S,
        addOptionsGetter: E
      };
    }, [y, _, h, P, M, S, E]),
    D = s.getComponent ? s.getComponent() : s.component;
  return u.createElement(o.default.Provider, {
    value: W
  }, u.createElement(f.default, null, u.createElement(c.default, {
    name: s.name,
    render: D || s.children,
    navigation: v,
    route: p
  }, void 0 !== D ? u.createElement(D, {
    navigation: v,
    route: p
  }) : void 0 !== s.children ? s.children({
    navigation: v,
    route: p
  }) : null)));
};
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = s(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var l = c ? Object.getOwnPropertyDescriptor(t, f) : null;
      l && (l.get || l.set) ? Object.defineProperty(o, f, l) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[2])),
  o = t(r(d[3])),
  c = t(r(d[4])),
  f = t(r(d[5])),
  l = t(r(d[6]));
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (s = function (t) {
    return t ? u : n;
  })(t);
}
}
