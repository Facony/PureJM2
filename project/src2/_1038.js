/*!
 * module 1038
 * deps: [1,55,985,1039]
 */
export default function __module_1038__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useRendererConfig = function (t) {
  return n.default.useContext(l).getRendererConfigForTNode(t);
}, e.useInternalTextRenderer = function (t) {
  return n.default.useContext(l).getInternalTextRenderer(t.tagName);
}, e.default = function (t) {
  var f = t.children,
    c = t.elementModels,
    p = t.renderers,
    s = (0, u.default)({
      prop: 'renderers'
    }),
    v = (0, n.useMemo)(function () {
      return new o.default(p, c);
    }, [p, c, s]);
  return n.default.createElement(l.Provider, {
    value: v
  }, f);
}, e.RenderRegistryContext = void 0;
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = f(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(o, c, p) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (f = function (t) {
    return t ? u : n;
  })(t);
}
var l = n.default.createContext(null);
e.RenderRegistryContext = l;
}
