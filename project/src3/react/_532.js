/*!
 * module 532
 * deps: [1,58,55,442,519]
 */
export default function __module_532__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var t = o.useContext(u.NavigationHelpersContext),
    n = o.useContext(f.default);
  return o.useCallback(function (o, f) {
    var l = n.options;
    if (!1 !== (null == l ? void 0 : l.enabled)) {
      var p = t ? c(t, {
          index: 0,
          routes: [{
            name: o,
            params: f
          }]
        }) : {
          index: 0,
          routes: [{
            name: o,
            params: f
          }]
        },
        s = null != l && l.getPathFromState ? l.getPathFromState(p, null == l ? void 0 : l.config) : (0, u.getPathFromState)(p, null == l ? void 0 : l.config);
      return s;
    }
  }, [n, t]);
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
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, c, p) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  f = t(r(d[4]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
var c = function t(o, u) {
  var f = o.getParent();
  if (f) {
    var l = f.getState();
    return t(f, {
      index: 0,
      routes: [(0, n.default)({}, l.routes[l.index], {
        state: u
      })]
    });
  }
  return u;
};
}
