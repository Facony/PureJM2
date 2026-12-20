/*!
 * module 1643
 * deps: [1,459,456,55,1644,1641]
 */
export default function __module_1643__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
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
function p() {
  return (p = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var u = arguments[n];
      for (var f in u) Object.prototype.hasOwnProperty.call(u, f) && (t[f] = u[f]);
    }
    return t;
  }).apply(this, arguments);
}
var v = function (t) {
  var c = t.children,
    v = (0, u.default)(t, ["children"]),
    s = (0, f.useRef)(null),
    y = (0, f.useState)(null),
    O = (0, n.default)(y, 2),
    b = O[0],
    j = O[1];
  return (0, f.useEffect)(function () {
    j(s.current);
  }, []), f.default.createElement(l.default.Provider, {
    value: b
  }, c, f.default.createElement(o.default, p({
    ref: s
  }, v)));
};
e.default = v;
}
