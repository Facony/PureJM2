/*!
 * module 502
 * deps: [1,459,55,499]
 */
export default function __module_502__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var t = (0, f.default)(),
    o = (0, u.useState)(t.isFocused),
    c = (0, n.default)(o, 2),
    l = c[0],
    s = c[1],
    p = t.isFocused();
  l !== p && s(p);
  return u.useEffect(function () {
    var n = t.addListener('focus', function () {
        return s(!0);
      }),
      u = t.addListener('blur', function () {
        return s(!1);
      });
    return function () {
      n(), u();
    };
  }, [t]), u.useDebugValue(p), p;
};
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = o(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(f, l, s) : f[l] = t[l];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[2])),
  f = t(r(d[3]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}

}
