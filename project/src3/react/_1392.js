/*!
 * module 1392
 * deps: [1,55,1389]
 */
export default function __module_1392__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = f(t).html;
  return n.default.createElement(u.default, {
    document: o,
    baseUrl: t.source.baseUrl
  });
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = o(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(f, c, p) : f[c] = t[c];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[1])),
  u = t(r(d[2]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
function f(t) {
  var u = t.source,
    o = t.onHTMLLoaded,
    f = u.html;
  return (0, n.useEffect)(function () {
    f && (null == o || o.call(null, f));
  }, [f, o]), u;
}

}
