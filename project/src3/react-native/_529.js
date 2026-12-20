/*!
 * module 529
 * deps: [1,58,456,55,2,530]
 */
export default function __module_529__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.to,
    s = t.action,
    p = (0, o.default)(t, ["to", "action"]),
    P = (0, l.default)({
      to: c,
      action: s
    }),
    y = function (t) {
      'onPress' in p && (null == p.onPress || p.onPress(t)), P.onPress(t);
    };
  return u.createElement(f.Text, (0, n.default)({}, P, p, f.Platform.select({
    web: {
      onClick: y
    },
    default: {
      onPress: y
    }
  })));
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, l, s) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3])),
  f = r(d[4]),
  l = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}

}
