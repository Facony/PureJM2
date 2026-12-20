/*!
 * module 1391
 * deps: [1,55,1047,1033]
 */
export default function __module_1391__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = o(n);
    if (u && u.has(t)) return u.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, c, s) : l[c] = t[c];
    }
    l.default = t, u && u.set(t, l);
    return l;
  }(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
var f = (0, n.memo)(function (t) {
  var o = t.tdoc,
    f = t.baseUrl,
    c = t.onDocumentMetadataLoaded,
    s = (0, n.useMemo)(function () {
      var t = o.context,
        n = t.baseHref,
        u = t.baseTarget,
        l = t.lang,
        c = t.links,
        s = t.meta,
        p = t.title,
        v = t.dir;
      return {
        baseTarget: u,
        baseUrl: null != f ? f : n,
        lang: l,
        dir: v,
        links: c,
        meta: s,
        title: p
      };
    }, [o.context, f]);
  return (0, n.useEffect)(function () {
    null == c || c.call(null, s);
  }, [c, s]), n.default.createElement(u.default, {
    value: s
  }, n.default.createElement(l.default, {
    renderIndex: 0,
    renderLength: 1,
    tnode: o
  }));
});
e.default = f;
}
