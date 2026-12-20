/*!
 * module 233
 * deps: [8,66,218,83,55]
 */
export default function __module_233__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.PressabilityDebugView = function (t) {
  t.color, t.hitSlop;
  return null;
}, e.isEnabled = function () {
  return !1;
};
t(r(d[1])), t(r(d[2])), t(r(d[3])), function (t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = n(o);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
  }
  f.default = t, u && u.set(t, f);
}(r(d[4]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    u = new WeakMap();
  return (n = function (t) {
    return t ? u : o;
  })(t);
}

}
