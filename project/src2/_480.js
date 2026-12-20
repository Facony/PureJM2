/*!
 * module 480
 * deps: [1,459,481,58,456,448,55,420,443,466,467,478,477,482,473,483,484,489,491,493,494,470,495,471,496,469,498,497,490]
 */
export default function __module_480__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, h) {
  var M = (0, O.default)(),
    x = f.useContext(v.default),
    F = h.children,
    K = (0, s.default)(h, ["children"]),
    V = f.useRef(t((0, u.default)({}, K, null != x && x.params && null == x.params.state && !1 !== x.params.initial && 'string' == typeof x.params.screen ? {
      initialRouteName: x.params.screen
    } : null))).current,
    W = _(F),
    D = W.reduce(function (t, n) {
      if (n.name in t) throw new Error("A navigator cannot contain multiple 'Screen' components with the same name (found duplicate screen named '" + n.name + "')");
      return t[n.name] = n, t;
    }, {}),
    T = W.map(function (t) {
      return t.name;
    }),
    H = T.reduce(function (t, n) {
      var o,
        s,
        l,
        f = D[n].initialParams,
        c = null == (null == x ? void 0 : null == (o = x.params) ? void 0 : o.state) && !1 !== (null == x ? void 0 : null == (s = x.params) ? void 0 : s.initial) && (null == x ? void 0 : null == (l = x.params) ? void 0 : l.screen) === n ? x.params.params : void 0;
      return t[n] = void 0 !== f || void 0 !== c ? (0, u.default)({}, f, c) : void 0, t;
    }, {}),
    J = T.reduce(function (t, n) {
      return (0, u.default)(t, (0, o.default)({}, n, D[n].getId));
    }, {});
  if (!T.length) throw new Error("Couldn't find any screens for the navigator. Have you defined any screens as its children?");
  var q = f.useCallback(function (t) {
      return void 0 === t.type || t.type === V.type;
    }, [V.type]),
    z = f.useCallback(function (t) {
      return void 0 !== t && !1 === t.stale && q(t);
    }, [q]),
    B = f.useContext(p.default),
    Q = B.state,
    U = B.getState,
    X = B.setState,
    Y = B.setKey,
    Z = B.getKey,
    $ = B.getIsInitial,
    ee = f.useMemo(function () {
      var t, n, o;
      return void 0 !== Q && q(Q) || null != (null == x ? void 0 : null == (t = x.params) ? void 0 : t.state) ? [V.getRehydratedState(null != (n = null == x ? void 0 : null == (o = x.params) ? void 0 : o.state) ? n : Q, {
        routeNames: T,
        routeParamList: H,
        routeGetIdList: J
      }), !1] : [V.getInitialState({
        routeNames: T,
        routeParamList: H,
        routeGetIdList: J
      }), !0];
    }, [Q, V, q]),
    te = (0, n.default)(ee, 2),
    ne = te[0],
    re = te[1],
    ae = z(Q) ? Q : ne,
    ie = ae;
  (0, G.default)(ae.routeNames, T) || (ie = V.getStateForRouteNamesChange(ae, {
    routeNames: T,
    routeParamList: H,
    routeGetIdList: J
  }));
  var oe = f.useRef(null == x ? void 0 : x.params);
  if (f.useEffect(function () {
    oe.current = null == x ? void 0 : x.params;
  }, [null == x ? void 0 : x.params]), null != x && x.params) {
    var ue,
      se = oe.current;
    'object' == typeof x.params.state && null != x.params.state && x.params.state !== (null == se ? void 0 : se.state) ? ue = c.CommonActions.reset(x.params.state) : 'string' == typeof x.params.screen && (!1 === x.params.initial && re || x.params !== se) && (ue = c.CommonActions.navigate(x.params.screen, x.params.params));
    var le = ue ? V.getStateForAction(ie, ue, {
      routeNames: T,
      routeParamList: H,
      routeGetIdList: J
    }) : null;
    ie = null !== le ? V.getRehydratedState(le, {
      routeNames: T,
      routeParamList: H,
      routeGetIdList: J
    }) : ie;
  }
  var de = ae !== ie;
  (0, E.default)(function () {
    de && X(ie);
  }), ae = ie, f.useEffect(function () {
    return Y(M), $() || X(ie), function () {
      setTimeout(function () {
        void 0 !== U() && Z() === M && X(void 0);
      }, 0);
    };
  }, []);
  var fe = f.useRef();
  fe.current = ne;
  var ce = f.useCallback(function () {
      var t = U();
      return z(t) ? t : fe.current;
    }, [U, z]),
    pe = (0, L.default)(function (t) {
      var n,
        o,
        u,
        s = [];
      t.target ? (o = ae.routes.find(function (n) {
        return n.key === t.target;
      }), null != (u = o) && u.name && s.push(o.name)) : (o = ae.routes[ae.index], s.push.apply(s, (0, l.default)(Object.keys(D).filter(function (t) {
        var n;
        return (null == (n = o) ? void 0 : n.name) === t;
      }))));
      if (null != o) {
        var f = ke[o.key].navigation,
          c = (n = []).concat.apply(n, (0, l.default)(s.map(function (n) {
            var u = D[n].listeners,
              s = 'function' == typeof u ? u({
                route: o,
                navigation: f
              }) : u;
            return s ? Object.keys(s).filter(function (n) {
              return n === t.type;
            }).map(function (t) {
              return null == s ? void 0 : s[t];
            }) : void 0;
          }))).filter(function (t, n, o) {
            return t && o.lastIndexOf(t) === n;
          });
        c.forEach(function (n) {
          return null == n ? void 0 : n(t);
        });
      }
    });
  (0, w.default)({
    state: ae,
    emitter: pe
  }), f.useEffect(function () {
    pe.emit({
      type: 'state',
      data: {
        state: ae
      }
    });
  }, [pe, ae]);
  var me = (0, j.default)(),
    ve = me.listeners,
    ye = me.addListener,
    ge = (0, N.default)(),
    he = ge.keyedListeners,
    Se = ge.addKeyedListener,
    Le = (0, P.default)({
      router: V,
      getState: ce,
      setState: X,
      key: null == x ? void 0 : x.key,
      actionListeners: ve.action,
      beforeRemoveListeners: he.beforeRemove,
      routerConfigOptions: {
        routeNames: T,
        routeParamList: H,
        routeGetIdList: J
      },
      emitter: pe
    }),
    Oe = (0, C.default)({
      router: V,
      key: null == x ? void 0 : x.key,
      getState: ce,
      setState: X
    }),
    be = (0, k.default)({
      onAction: Le,
      getState: ce,
      emitter: pe,
      router: V
    });
  (0, I.default)({
    navigation: be,
    focusedListeners: ve.focus
  }), (0, R.default)({
    getState: ce,
    getStateListeners: he.getState
  });
  var ke = (0, b.default)({
    state: ae,
    screens: D,
    navigation: be,
    screenOptions: h.screenOptions,
    defaultScreenOptions: h.defaultScreenOptions,
    onAction: Le,
    getState: ce,
    setState: X,
    onRouteFocus: Oe,
    addListener: ye,
    addKeyedListener: Se,
    router: V,
    emitter: pe
  });
  (0, A.default)({
    state: ae,
    navigation: be,
    descriptors: ke
  });
  var Pe = (0, S.default)(y.default.Provider, {
    value: be
  });
  return {
    state: ae,
    navigation: be,
    descriptors: ke,
    NavigationContent: Pe
  };
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  l = t(r(d[5])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = M(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var f = s ? Object.getOwnPropertyDescriptor(t, l) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, l, f) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[6])),
  c = (r(d[7]), r(d[8])),
  p = t(r(d[9])),
  v = t(r(d[10])),
  y = t(r(d[11])),
  h = t(r(d[12])),
  S = t(r(d[13])),
  L = t(r(d[14])),
  O = t(r(d[15])),
  b = t(r(d[16])),
  k = t(r(d[17])),
  P = t(r(d[18])),
  w = t(r(d[19])),
  C = t(r(d[20])),
  j = t(r(d[21])),
  I = t(r(d[22])),
  N = t(r(d[23])),
  R = t(r(d[24])),
  E = t(r(d[25])),
  A = t(r(d[26])),
  G = t(r(d[27]));
function M(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (M = function (t) {
    return t ? o : n;
  })(t);
}
r(d[28]).PrivateValueStore;
var _ = function t(n) {
  return f.Children.toArray(n).reduce(function (n, o) {
    var u, s;
    if (f.isValidElement(o)) {
      if (o.type === h.default) return n.push(o.props), n;
      if (o.type === f.Fragment) return n.push.apply(n, (0, l.default)(t(o.props.children))), n;
    }
    throw new Error("A navigator can only contain 'Screen' components as its direct children (found " + (f.isValidElement(o) ? "'" + ('string' == typeof o.type ? o.type : null == (u = o.type) ? void 0 : u.name) + "'" + (null != (s = o.props) && s.name ? " for the screen '" + o.props.name + "'" : '') : 'object' == typeof o ? JSON.stringify(o) : "'" + String(o) + "'") + "). To render this component in the navigator, pass it in the 'component' prop to 'Screen'.");
  }, []);
};
}
