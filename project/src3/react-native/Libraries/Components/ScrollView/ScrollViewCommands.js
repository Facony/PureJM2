/*!
 * module 284
 * deps: [8,85,55]
 */
export default function __module_284__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1]));
!function (t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var f = n(o);
  if (f && f.has(t)) return f.get(t);
  var u = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    p && (p.get || p.set) ? Object.defineProperty(u, c, p) : u[c] = t[c];
  }
  u.default = t, f && f.set(t, u);
}(r(d[2]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    f = new WeakMap();
  return (n = function (t) {
    return t ? f : o;
  })(t);
}
var f = (0, o.default)({
  supportedCommands: ['flashScrollIndicators', 'scrollTo', 'scrollToEnd', 'zoomToRect']
});
e.default = f;
}
