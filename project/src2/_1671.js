/*!
 * module 1671
 * deps: [1672]
 */
export default function __module_1671__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  if ('number' == typeof n && n >>> 0 === n && n >= 0 && n <= 4294967295) return (0, t.integerColor)(n);
  if (!n || 'none' === n) return null;
  if ('currentColor' === n) return u;
  if ('context-fill' === n) return f;
  if ('context-stroke' === n) return l;
  var c = 'string' == typeof n && n.match(o);
  if (c) return [1, c[1]];
  var p = (0, t.default)(n);
  if ('number' == typeof p) return p;
  return console.warn("\"" + n + "\" is not a valid color or brush"), null;
};
var t = function (t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = n(o);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, c, p) : f[c] = t[c];
  }
  f.default = t, u && u.set(t, f);
  return f;
}(r(d[0]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    u = new WeakMap();
  return (n = function (t) {
    return t ? u : o;
  })(t);
}
var o = /^url\(#(.+)\)$/,
  u = [2],
  f = [3],
  l = [4];

}
