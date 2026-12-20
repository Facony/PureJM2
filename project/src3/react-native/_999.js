/*!
 * module 999
 * deps: [1000,1009]
 */
export default function __module_999__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = {};
e.default = void 0;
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
}(r(d[0]));
Object.keys(n).forEach(function (o) {
  "default" !== o && "__esModule" !== o && (Object.prototype.hasOwnProperty.call(t, o) || o in e && e[o] === n[o] || Object.defineProperty(e, o, {
    enumerable: !0,
    get: function () {
      return n[o];
    }
  }));
});
var o = r(d[1]);
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
Object.keys(o).forEach(function (n) {
  "default" !== n && "__esModule" !== n && (Object.prototype.hasOwnProperty.call(t, n) || n in e && e[n] === o[n] || Object.defineProperty(e, n, {
    enumerable: !0,
    get: function () {
      return o[n];
    }
  }));
});
var f = n.default;
e.default = f;
}
