/*!
 * module 488
 * deps: [1,58,55]
 */
export default function __module_488__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  n.useMemo(function () {
    return {
      current: new Map()
    };
  }, []);
  return t;
}, e.SUPPRESS_STATE_ACCESS_WARNING = void 0;
t(r(d[1]));
var n = function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = u(n);
  if (o && o.has(t)) return o.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
    var l = c ? Object.getOwnPropertyDescriptor(t, p) : null;
    l && (l.get || l.set) ? Object.defineProperty(f, p, l) : f[p] = t[p];
  }
  f.default = t, o && o.set(t, f);
  return f;
}(r(d[2]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
var o = {
  value: !1
};
e.SUPPRESS_STATE_ACCESS_WARNING = o;
}
