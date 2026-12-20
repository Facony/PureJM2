/*!
 * module 474
 * deps: [1,459,55]
 */
export default function __module_474__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = u.useRef(f),
    o = u.useRef(!1),
    l = u.useRef(!0);
  u.useEffect(function () {
    return l.current = !0, function () {
      l.current = !1;
    };
  }, []), c.current === f && (c.current = 'function' == typeof t ? t() : t);
  var s = u.useState(c.current),
    p = (0, n.default)(s, 2),
    y = p[0],
    b = p[1],
    v = u.useCallback(function () {
      return c.current;
    }, []),
    O = u.useCallback(function (t) {
      t !== c.current && l.current && (c.current = t, o.current || b(t));
    }, []),
    j = u.useCallback(function (t) {
      o.current = !0;
      try {
        t();
      } finally {
        o.current = !1;
      }
    }, []),
    k = u.useCallback(function () {
      l.current && b(c.current);
    }, []);
  y !== c.current && b(c.current);
  var P = c.current;
  return u.useDebugValue(P), [P, v, O, j, k];
};
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = c(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = o ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(f, l, s) : f[l] = t[l];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[2]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (c = function (t) {
    return t ? u : n;
  })(t);
}
var f = {};

}
