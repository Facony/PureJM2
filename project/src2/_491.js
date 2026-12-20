/*!
 * module 491
 * deps: [1,55,465,492]
 */
export default function __module_491__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var f = t.router,
    c = t.getState,
    s = t.setState,
    l = t.key,
    v = t.actionListeners,
    p = t.beforeRemoveListeners,
    y = t.routerConfigOptions,
    b = t.emitter,
    O = n.useContext(o.default),
    h = O.onAction,
    k = O.onRouteFocus,
    j = O.addListener,
    P = O.onDispatchAction,
    w = n.useRef(y);
  n.useEffect(function () {
    w.current = y;
  });
  var _ = n.useCallback(function (t) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set(),
      o = c();
    if (n.has(o.key)) return !1;
    if (n.add(o.key), 'string' != typeof t.target || t.target === o.key) {
      var y = f.getStateForAction(o, t, w.current);
      if (null !== (y = null === y && t.target === o.key ? o : y)) {
        if (P(t, o === y), o !== y) {
          var O = (0, u.shouldPreventRemove)(b, p, o.routes, y.routes, t);
          if (O) return !0;
          s(y);
        }
        if (void 0 !== k) {
          var j = f.shouldActionChangeFocus(t);
          j && void 0 !== l && k(l);
        }
        return !0;
      }
    }
    if (void 0 !== h && h(t, n)) return !0;
    for (var _ = v.length - 1; _ >= 0; _--) {
      var M = v[_];
      if (M(t, n)) return !0;
    }
    return !1;
  }, [v, p, b, c, l, h, P, k, f, s]);
  return (0, u.default)({
    getState: c,
    emitter: b,
    beforeRemoveListeners: p
  }), n.useEffect(function () {
    return null == j ? void 0 : j('action', _);
  }, [j, _]), _;
};
var n = c(r(d[1])),
  o = t(r(d[2])),
  u = c(r(d[3]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (f = function (t) {
    return t ? o : n;
  })(t);
}
function c(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = f(n);
  if (o && o.has(t)) return o.get(t);
  var u = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
    var l = c ? Object.getOwnPropertyDescriptor(t, s) : null;
    l && (l.get || l.set) ? Object.defineProperty(u, s, l) : u[s] = t[s];
  }
  return u.default = t, o && o.set(t, u), u;
}
}
