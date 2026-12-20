/*!
 * module 494
 * deps: [1,55,465]
 */
export default function __module_494__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var u = t.router,
    f = t.getState,
    c = t.key,
    l = t.setState,
    p = n.useContext(o.default).onRouteFocus;
  return n.useCallback(function (t) {
    var n = f(),
      o = u.getStateForRouteFocus(n, t);
    o !== n && l(o), void 0 !== p && void 0 !== c && p(c);
  }, [f, p, u, l, c]);
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = u(n);
    if (o && o.has(t)) return o.get(t);
    var f = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
    }
    f.default = t, o && o.set(t, f);
    return f;
  }(r(d[1])),
  o = t(r(d[2]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
}
