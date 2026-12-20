/*!
 * module 1047
 * deps: [55]
 */
export default function __module_1047__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useDocumentMetadata = function () {
  return (0, t.useContext)(u);
}, e.default = void 0;
var t = function (t, u) {
  if (!u && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = n(u);
  if (o && o.has(t)) return o.get(t);
  var f = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, c, p) : f[c] = t[c];
  }
  f.default = t, o && o.set(t, f);
  return f;
}(r(d[0]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    o = new WeakMap();
  return (n = function (t) {
    return t ? o : u;
  })(t);
}
var u = t.default.createContext({
  baseUrl: '',
  baseTarget: '_self',
  lang: 'en',
  links: [],
  meta: [],
  title: '',
  dir: 'ltr'
});
var o = u.Provider;
e.default = o;
}
