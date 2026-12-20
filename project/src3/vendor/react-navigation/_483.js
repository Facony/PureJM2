/*!
 * module 483
 * deps: [1,459,55,446,463]
 */
export default function __module_483__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var t = o.useState(function () {
      return (0, u.nanoid)();
    }),
    c = (0, n.default)(t, 1)[0],
    p = o.useContext(f.SingleNavigatorContext);
  if (void 0 === p) throw new Error("Couldn't register the navigator. Have you wrapped your app with 'NavigationContainer'?");
  return o.useEffect(function () {
    var t = p.register,
      n = p.unregister;
    return t(c), function () {
      return n(c);
    };
  }, [p, c]), c;
};
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, p) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, p, l) : u[p] = t[p];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  f = r(d[4]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
}
