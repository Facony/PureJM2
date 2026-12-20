/*!
 * module 1439
 * deps: [1433]
 */
export default function __module_1439__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, u, o) {
  var f = t.merge({}, n, u),
    c = t.pick(o, t.keys(f));
  return t.merge({}, c, f);
};
var t = function (t, u) {
  if (!u && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = n(u);
  if (o && o.has(t)) return o.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
    var l = c ? Object.getOwnPropertyDescriptor(t, p) : null;
    l && (l.get || l.set) ? Object.defineProperty(f, p, l) : f[p] = t[p];
  }
  f.default = t, o && o.set(t, f);
  return f;
}(r(d[0]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    o = new WeakMap();
  return (n = function (t) {
    return t ? o : u;
  })(t);
}

}
