/*!
 * module 475
 * deps: [1,448]
 */
export default function __module_475__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  return o(t, new Set(), []);
};
var n = t(r(d[1])),
  o = function t(o, l, f) {
    if (void 0 === o || null === o || 'boolean' == typeof o || 'number' == typeof o || 'string' == typeof o) return {
      serializable: !0
    };
    if ('[object Object]' !== Object.prototype.toString.call(o) && !Array.isArray(o)) return {
      serializable: !1,
      location: f,
      reason: 'function' == typeof o ? 'Function' : String(o)
    };
    if (l.has(o)) return {
      serializable: !1,
      reason: 'Circular reference',
      location: f
    };
    if (l.add(o), Array.isArray(o)) for (var u = 0; u < o.length; u++) {
      var c = t(o[u], new Set(l), [].concat((0, n.default)(f), [u]));
      if (!c.serializable) return c;
    } else for (var s in o) {
      var b = t(o[s], new Set(l), [].concat((0, n.default)(f), [s]));
      if (!b.serializable) return b;
    }
    return {
      serializable: !0
    };
  };
}
