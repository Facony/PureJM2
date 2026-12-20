/*!
 * module 417
 * deps: [412,1,58,418,419,55,420,414,416,413]
 */
export default function __module_417__(g,r,i,a,m,e,d) {
"use strict";

var t = r(d[0]),
  n = r(d[1]);
e.__esModule = !0, e.default = function (t, n) {
  void 0 === n && (n = {});
  var p = n,
    x = p.getDisplayName,
    M = void 0 === x ? function (t) {
      return "ConnectAdvanced(" + t + ")";
    } : x,
    b = p.methodName,
    E = void 0 === b ? 'connectAdvanced' : b,
    B = p.renderCountProp,
    D = void 0 === B ? void 0 : B,
    P = p.shouldHandleStateChanges,
    _ = void 0 === P || P,
    A = p.storeKey,
    F = void 0 === A ? 'store' : A,
    H = (p.withRef, p.forwardRef),
    K = void 0 !== H && H,
    W = p.context,
    T = void 0 === W ? v.ReactReduxContext : W,
    U = (0, o.default)(p, ["getDisplayName", "methodName", "renderCountProp", "shouldHandleStateChanges", "storeKey", "withRef", "forwardRef", "context"]),
    I = T;
  return function (n) {
    var p = n.displayName || n.name || 'Component',
      v = M(p),
      x = (0, u.default)({}, U, {
        getDisplayName: M,
        methodName: E,
        renderCountProp: D,
        shouldHandleStateChanges: _,
        storeKey: F,
        displayName: v,
        wrappedComponentName: p,
        WrappedComponent: n
      }),
      b = U.pure;
    function B(n) {
      return t(n.dispatch, x);
    }
    var P = b ? f.useMemo : function (t) {
      return t();
    };
    function A(t) {
      var c = (0, f.useMemo)(function () {
          var n = t.reactReduxForwardedRef,
            u = (0, o.default)(t, ["reactReduxForwardedRef"]);
          return [t.context, n, u];
        }, [t]),
        p = c[0],
        v = c[1],
        x = c[2],
        M = (0, f.useMemo)(function () {
          return p && p.Consumer && (0, l.isContextConsumer)(f.default.createElement(p.Consumer, null)) ? p : I;
        }, [p, I]),
        b = (0, f.useContext)(M),
        E = Boolean(t.store) && Boolean(t.store.getState) && Boolean(t.store.dispatch),
        D = (Boolean(b) && Boolean(b.store), E ? t.store : b.store),
        A = (0, f.useMemo)(function () {
          return B(D);
        }, [D]),
        F = (0, f.useMemo)(function () {
          if (!_) return C;
          var t = new s.default(D, E ? null : b.subscription),
            n = t.notifyNestedSubs.bind(t);
          return [t, n];
        }, [D, E, b]),
        H = F[0],
        K = F[1],
        W = (0, f.useMemo)(function () {
          return E ? b : (0, u.default)({}, b, {
            subscription: H
          });
        }, [E, b, H]),
        T = (0, f.useReducer)(h, y, S),
        U = T[0],
        L = U[0],
        O = T[1];
      if (L && L.error) throw L.error;
      var j = (0, f.useRef)(),
        k = (0, f.useRef)(x),
        q = (0, f.useRef)(),
        z = (0, f.useRef)(!1),
        G = P(function () {
          return q.current && x === k.current ? q.current : A(D.getState(), x);
        }, [D, L, x]);
      R(N, [k, j, z, x, G, q, K]), R(w, [_, D, H, A, k, j, z, q, K, O], [D, H, A]);
      var J = (0, f.useMemo)(function () {
          return f.default.createElement(n, (0, u.default)({}, G, {
            ref: v
          }));
        }, [v, n, G]),
        Q = (0, f.useMemo)(function () {
          return _ ? f.default.createElement(M.Provider, {
            value: W
          }, J) : J;
        }, [M, J, W]);
      return Q;
    }
    var H = b ? f.default.memo(A) : A;
    if (H.WrappedComponent = n, H.displayName = A.displayName = v, K) {
      var W = f.default.forwardRef(function (t, n) {
        return f.default.createElement(H, (0, u.default)({}, t, {
          reactReduxForwardedRef: n
        }));
      });
      return W.displayName = v, W.WrappedComponent = n, (0, c.default)(W, n);
    }
    return (0, c.default)(H, n);
  };
};
var u = n(r(d[2])),
  o = n(r(d[3])),
  c = n(r(d[4])),
  f = t(r(d[5])),
  l = r(d[6]),
  s = n(r(d[7])),
  p = r(d[8]),
  v = r(d[9]),
  y = [],
  C = [null, null];
function h(t, n) {
  var u = t[1];
  return [n.payload, u + 1];
}
function R(t, n, u) {
  (0, p.useIsomorphicLayoutEffect)(function () {
    return t.apply(void 0, n);
  }, u);
}
function N(t, n, u, o, c, f, l) {
  t.current = o, n.current = c, u.current = !1, f.current && (f.current = null, l());
}
function w(t, n, u, o, c, f, l, s, p, v) {
  if (t) {
    var y = !1,
      C = null,
      h = function () {
        if (!y) {
          var t,
            u,
            h = n.getState();
          try {
            t = o(h, c.current);
          } catch (t) {
            u = t, C = t;
          }
          u || (C = null), t === f.current ? l.current || p() : (f.current = t, s.current = t, l.current = !0, v({
            type: 'STORE_UPDATED',
            payload: {
              error: u
            }
          }));
        }
      };
    u.onStateChange = h, u.trySubscribe(), h();
    return function () {
      if (y = !0, u.tryUnsubscribe(), u.onStateChange = null, C) throw C;
    };
  }
}
var S = function () {
  return [null, 0];
};
}
