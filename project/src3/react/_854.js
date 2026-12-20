/*!
 * module 854
 * deps: [1,55,855]
 */
export default function __module_854__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var f = u(n);
  if (f && f.has(t)) return f.get(t);
  var o = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    p && (p.get || p.set) ? Object.defineProperty(o, c, p) : o[c] = t[c];
  }
  o.default = t, f && f.set(t, o);
  return o;
}(r(d[1]));
t(r(d[2]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    f = new WeakMap();
  return (u = function (t) {
    return t ? f : n;
  })(t);
}
var f = function (t) {
  return n.default.createElement(n.Fragment, null, t.children);
};
e.default = f;
}
