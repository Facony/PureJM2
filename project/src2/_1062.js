/*!
 * module 1062
 * deps: [1,58,55,997]
 */
export default function __module_1062__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var f = n.source,
    c = n.concreteDimensions,
    s = (0, u.useRef)(c),
    l = (0, o.useSharedProps)().provideEmbeddedHeaders;
  return (0, u.useMemo)(function () {
    if (f.uri && 'function' == typeof l) {
      var n,
        u,
        o = l(f.uri, 'img', {
          printWidth: null == (n = s.current) ? void 0 : n.width,
          printHeight: null == (u = s.current) ? void 0 : u.height
        });
      if (o) return (0, t.default)({
        headers: o
      }, f);
    }
    return f;
  }, [l, f]);
};
var t = n(r(d[1])),
  u = r(d[2]),
  o = r(d[3]);
}
