/*!
 * module 503
 * deps: [1,459,55,499]
 */
export default function __module_503__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = (0, f.default)(),
    c = u.useState(function () {
      return t(o.getState());
    }),
    l = (0, n.default)(c, 2)[1],
    p = u.useRef(t);
  return u.useEffect(function () {
    p.current = t;
  }), u.useEffect(function () {
    return o.addListener('state', function (t) {
      l(p.current(t.data.state));
    });
  }, [o]), t(o.getState());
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
      var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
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
