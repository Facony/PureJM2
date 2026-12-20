/*!
 * module 520
 * deps: [1,440,459,55]
 */
export default function __module_520__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = f.useState(t),
    c = (0, u.default)(o, 1)[0],
    l = [!1, void 0];
  c.then(function (t) {
    l = [!0, t];
  });
  var s = f.useState(l),
    p = (0, u.default)(s, 2),
    v = p[0],
    y = p[1],
    O = (0, u.default)(v, 1)[0];
  return f.useEffect(function () {
    var t,
      u = !1;
    return O || n.default.async(function (f) {
      for (;;) switch (f.prev = f.next) {
        case 0:
          return f.prev = 0, f.next = 3, n.default.awrap(c);
        case 3:
          t = f.sent;
        case 4:
          return f.prev = 4, u || y([!0, t]), f.finish(4);
        case 7:
        case "end":
          return f.stop();
      }
    }, null, null, [[0,, 4, 7]], Promise), function () {
      u = !0;
    };
  }, [c, O]), v;
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = function (t, n) {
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
  }(r(d[3]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
}
