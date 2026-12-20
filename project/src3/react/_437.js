/*!
 * module 437
 * deps: [1,55,436,414,416,413]
 */
export default function __module_437__(g,r,i,a,m,e,d) {
"use strict";

var t = r(d[0]);
e.__esModule = !0, e.createSelectorHook = R, e.useSelector = void 0;
var u = r(d[1]),
  n = r(d[2]),
  c = t(r(d[3])),
  o = r(d[4]),
  s = r(d[5]),
  f = function (t, u) {
    return t === u;
  };
function v(t, n, s, f) {
  var v,
    R = (0, u.useReducer)(function (t) {
      return t + 1;
    }, 0)[1],
    h = (0, u.useMemo)(function () {
      return new c.default(s, f);
    }, [s, f]),
    l = (0, u.useRef)(),
    b = (0, u.useRef)(),
    x = (0, u.useRef)(),
    y = (0, u.useRef)(),
    S = s.getState();
  try {
    if (t !== b.current || S !== x.current || l.current) {
      var C = t(S);
      v = void 0 !== y.current && n(C, y.current) ? y.current : C;
    } else v = y.current;
  } catch (t) {
    throw l.current && (t.message += "\nThe error may be correlated with this previous error:\n" + l.current.stack + "\n\n"), t;
  }
  return (0, o.useIsomorphicLayoutEffect)(function () {
    b.current = t, x.current = S, y.current = v, l.current = void 0;
  }), (0, o.useIsomorphicLayoutEffect)(function () {
    function t() {
      try {
        var t = s.getState(),
          u = b.current(t);
        if (n(u, y.current)) return;
        y.current = u, x.current = t;
      } catch (t) {
        l.current = t;
      }
      R();
    }
    return h.onStateChange = t, h.trySubscribe(), t(), function () {
      return h.tryUnsubscribe();
    };
  }, [s, h]), v;
}
function R(t) {
  void 0 === t && (t = s.ReactReduxContext);
  var c = t === s.ReactReduxContext ? n.useReduxContext : function () {
    return (0, u.useContext)(t);
  };
  return function (t, n) {
    void 0 === n && (n = f);
    var o = c(),
      s = v(t, n, o.store, o.subscription);
    return (0, u.useDebugValue)(s), s;
  };
}
var h = R();
e.useSelector = h;
}
