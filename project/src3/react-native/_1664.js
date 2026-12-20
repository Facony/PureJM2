/*!
 * module 1664
 * deps: [1665]
 */
export default function __module_1664__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = {};
Object.defineProperty(e, "default", {
  enumerable: !0,
  get: function () {
    return n.default;
  }
});
var n = function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = o(n);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
  }
  f.default = t, u && u.set(t, f);
  return f;
}(r(d[0]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
Object.keys(n).forEach(function (o) {
  "default" !== o && "__esModule" !== o && (Object.prototype.hasOwnProperty.call(t, o) || o in e && e[o] === n[o] || Object.defineProperty(e, o, {
    enumerable: !0,
    get: function () {
      return n[o];
    }
  }));
});

}
