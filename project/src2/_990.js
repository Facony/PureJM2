/*!
 * module 990
 * deps: [1,55,991,996,985]
 */
export default function __module_990__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useRendererProps = function (t) {
  return n.default.useContext(c)[t];
}, e.default = function (t) {
  var l = (0, f.default)({
      prop: 'renderersProps'
    }),
    p = (0, n.useMemo)(function () {
      return (0, u.default)(o.default, t.renderersProps || {});
    }, [t.renderersProps, l]);
  return n.default.createElement(c.Provider, {
    value: p
  }, t.children);
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = l(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(o, c, p) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (l = function (t) {
    return t ? u : n;
  })(t);
}
var c = n.default.createContext(o.default);

}
