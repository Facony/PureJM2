/*!
 * module 489
 * deps: [1,58,55,443,468,464,490]
 */
export default function __module_489__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var l = t.onAction,
    s = t.getState,
    p = t.emitter,
    y = t.router,
    v = o.useContext(f.default),
    O = o.useContext(c.default);
  return o.useMemo(function () {
    var t = function (t) {
        var n = 'function' == typeof t ? t(s()) : t,
          o = l(n);
        o || null == v || v(n);
      },
      o = (0, n.default)({}, y.actionCreators, u.CommonActions),
      c = Object.keys(o).reduce(function (n, u) {
        return n[u] = function () {
          return t(o[u].apply(o, arguments));
        }, n;
      }, {});
    return (0, n.default)({}, O, c, {
      dispatch: t,
      emit: p.emit,
      isFocused: O ? O.isFocused : function () {
        return !0;
      },
      canGoBack: function () {
        var t = s();
        return null !== y.getStateForAction(t, u.CommonActions.goBack(), {
          routeNames: t.routeNames,
          routeParamList: {},
          routeGetIdList: {}
        }) || (null == O ? void 0 : O.canGoBack()) || !1;
      },
      getParent: function () {
        return O;
      },
      getState: s,
      dangerouslyGetParent: function () {
        return O;
      },
      dangerouslyGetState: s
    });
  }, [p.emit, s, l, v, O, y]);
};
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = l(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, f) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, f, s) : u[f] = t[f];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  c = t(r(d[4])),
  f = t(r(d[5]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
r(d[6]).PrivateValueStore;
}
