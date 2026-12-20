/*!
 * module 458
 * deps: [1,459,58,456,55,443,463,464,465,466,467,468,469,470,471,472,473,474,475]
 */
export default function __module_458__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = S(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[4])),
  c = r(d[5]),
  s = t(r(d[6])),
  f = t(r(d[7])),
  v = t(r(d[8])),
  p = t(r(d[9])),
  h = t(r(d[10])),
  y = t(r(d[11])),
  b = r(d[12]),
  k = t(r(d[13])),
  C = t(r(d[14])),
  O = t(r(d[15])),
  w = t(r(d[16])),
  E = t(r(d[17]));
t(r(d[18]));
function S(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (S = function (t) {
    return t ? o : n;
  })(t);
}
var _ = "The 'navigation' object hasn't been initialized yet. This might happen if you don't have a navigator mounted, or if the navigator hasn't finished mounting. See https://reactnavigation.org/docs/5.x/navigating-without-navigation-prop#handling-initialization for more details.";
try {
  Object.defineProperty(g, 'REACT_NAVIGATION_REDUX_DEVTOOLS_EXTENSION_INTEGRATION_ENABLED', {
    set: function (t) {
      console.warn("Redux devtools extension integration can be enabled with the '@react-navigation/devtools' package. For more details, see https://reactnavigation.org/docs/5.x/devtools");
    }
  });
} catch (t) {}
var P = function t(n) {
    if (void 0 !== n) {
      n.key, n.routeNames;
      var l = (0, u.default)(n, ["key", "routeNames"]);
      return (0, o.default)({}, l, {
        stale: !0,
        routes: n.routes.map(function (n) {
          return void 0 === n.state ? n : (0, o.default)({}, n, {
            state: t(n.state)
          });
        })
      });
    }
  },
  R = l.forwardRef(function (t, u) {
    var S = t.initialState,
      R = t.onStateChange,
      N = t.onUnhandledAction,
      A = t.independent,
      j = t.children;
    if (!l.useContext(p.default).isDefault && !A) throw new Error("Looks like you have nested a 'NavigationContainer' inside another. Normally you need only one container at the root of the app, so this was probably an error. If this was intentional, pass 'independent={true}' explicitely. Note that this will make the child navigators disconnected from the parent and you won't be able to navigate between them.");
    var x = (0, E.default)(function () {
        return P(null == S ? void 0 : S);
      }),
      I = (0, n.default)(x, 5),
      G = I[0],
      L = I[1],
      M = I[2],
      T = I[3],
      D = I[4],
      U = l.useRef(!0),
      K = l.useRef(),
      B = l.useCallback(function () {
        return K.current;
      }, []),
      W = l.useCallback(function (t) {
        K.current = t;
      }, []),
      z = (0, k.default)(),
      V = z.listeners,
      X = z.addListener,
      F = (0, C.default)(),
      H = F.keyedListeners,
      q = F.addKeyedListener,
      J = function (t) {
        if (null == V.focus[0]) throw new Error(_);
        V.focus[0](function (n) {
          return n.dispatch(t);
        });
      },
      Q = function () {
        if (null == V.focus[0]) return !1;
        var t = V.focus[0](function (t) {
            return t.canGoBack();
          }),
          n = t.result;
        return !!t.handled && n;
      },
      Y = l.useCallback(function (t) {
        var n,
          u = null != (n = null == t ? void 0 : t.key) ? n : null == H.getState.root ? void 0 : H.getState.root().key;
        if (null == u) throw new Error(_);
        V.focus[0](function (n) {
          return n.dispatch((0, o.default)({}, c.CommonActions.reset(t), {
            target: u
          }));
        });
      }, [H.getState, V.focus]),
      Z = l.useCallback(function () {
        return null == H.getState.root ? void 0 : H.getState.root();
      }, [H.getState]),
      $ = l.useCallback(function () {
        var t = Z();
        if (void 0 !== t) {
          for (; void 0 !== t.routes[t.index].state;) t = t.routes[t.index].state;
          return t.routes[t.index];
        }
      }, [Z]),
      ee = (0, w.default)(),
      te = (0, O.default)({}),
      ne = te.addOptionsGetter,
      re = te.getCurrentOptions;
    l.useImperativeHandle(u, function () {
      return (0, o.default)({}, Object.keys(c.CommonActions).reduce(function (t, n) {
        return t[n] = function () {
          return J(c.CommonActions[n].apply(c.CommonActions, arguments));
        }, t;
      }, {}), ee.create('root'), {
        resetRoot: Y,
        dispatch: J,
        canGoBack: Q,
        getRootState: Z,
        getState: function () {
          return G;
        },
        getParent: function () {},
        dangerouslyGetState: function () {
          return G;
        },
        dangerouslyGetParent: function () {},
        getCurrentRoute: $,
        getCurrentOptions: re
      });
    });
    var ae = l.useCallback(function (t, n) {
        ee.emit({
          type: '__unsafe_action__',
          data: {
            action: t,
            noop: n
          }
        });
      }, [ee]),
      oe = l.useRef(),
      ue = l.useCallback(function (t) {
        oe.current !== t && (oe.current = t, ee.emit({
          type: 'options',
          data: {
            options: t
          }
        }));
      }, [ee]),
      ie = l.useMemo(function () {
        return {
          addListener: X,
          addKeyedListener: q,
          onDispatchAction: ae,
          onOptionsChange: ue
        };
      }, [X, q, ae, ue]),
      le = l.useMemo(function () {
        return {
          scheduleUpdate: T,
          flushUpdates: D
        };
      }, [T, D]),
      ce = l.useRef(!0),
      se = l.useCallback(function () {
        return ce.current;
      }, []),
      de = l.useMemo(function () {
        return {
          state: G,
          getState: L,
          setState: M,
          getKey: B,
          setKey: W,
          getIsInitial: se,
          addOptionsGetter: ne
        };
      }, [G, L, M, B, W, se, ne]),
      fe = l.useRef(R);
    l.useEffect(function () {
      ce.current = !1, fe.current = R;
    }), l.useEffect(function () {
      ee.emit({
        type: 'state',
        data: {
          state: G
        }
      }), !U.current && fe.current && fe.current(Z()), U.current = !1;
    }, [Z, ee, G]);
    var ve = l.useCallback(function (t) {}, []),
      pe = l.createElement(b.ScheduleUpdateContext.Provider, {
        value: le
      }, l.createElement(v.default.Provider, {
        value: ie
      }, l.createElement(p.default.Provider, {
        value: de
      }, l.createElement(f.default.Provider, {
        value: null != N ? N : ve
      }, l.createElement(s.default, null, j)))));
    return A && (pe = l.createElement(h.default.Provider, {
      value: void 0
    }, l.createElement(y.default.Provider, {
      value: void 0
    }, pe))), pe;
  });
e.default = R;
}
