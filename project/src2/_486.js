/*!
 * module 486
 * deps: [55]
 */
export default function __module_486__(g,r,i,a,m,e,d) {
function t(n) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    f = new WeakMap();
  return (t = function (t) {
    return t ? f : u;
  })(n);
}
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = function (n, u) {
  if (!u && n && n.__esModule) return n;
  if (null === n || "object" != typeof n && "function" != typeof n) return {
    default: n
  };
  var f = t(u);
  if (f && f.has(n)) return f.get(n);
  var o = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in n) if ("default" !== l && Object.prototype.hasOwnProperty.call(n, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(n, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(o, l, p) : o[l] = n[l];
  }
  o.default = n, f && f.set(n, o);
  return o;
}(r(d[0])).memo(function (t) {
  return t.children;
}, function (t, n) {
  var u = Object.keys(t),
    f = Object.keys(n);
  if (u.length !== f.length) return !1;
  for (var o = 0, c = u; o < c.length; o++) {
    var l = c[o];
    if ('children' !== l && t[l] !== n[l]) return !1;
  }
  return !0;
});
e.default = n;
}
