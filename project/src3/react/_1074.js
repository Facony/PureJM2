/*!
 * module 1074
 * deps: [1,58,456,55,1075,1076]
 */
export default function __module_1074__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.children,
    p = t.Container,
    y = void 0 === p ? f.Fragment : p,
    v = (0, u.default)(t, ["children", "Container"]),
    O = f.Children.toArray(c),
    s = (0, o.default)((0, n.default)({}, v, {
      length: O.length
    }));
  return f.default.createElement(y, {}, O.map(function (t, u) {
    return f.default.createElement(l.default, (0, n.default)({
      key: u,
      index: u
    }, s), t);
  }));
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = c(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var o in t) if ("default" !== o && Object.prototype.hasOwnProperty.call(t, o)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, o) : null;
      p && (p.get || p.set) ? Object.defineProperty(f, o, p) : f[o] = t[o];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (c = function (t) {
    return t ? u : n;
  })(t);
}
}
