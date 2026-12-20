/*!
 * module 1390
 * deps: [1,55,1386,997,856]
 */
export default function __module_1390__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var t = n.document,
    o = (0, f.useAmbientTRenderEngine)(),
    c = (0, u.useMemo)(function () {
      return 'string' == typeof t ? o.buildTTree(t) : o.buildTTreeFromDoc(t);
    }, [t, o]);
  return l(c), c;
};
var u = r(d[1]),
  t = n(r(d[2])),
  o = r(d[3]),
  f = r(d[4]);
function l(n) {
  var f = (0, u.useContext)(t.default).onTTreeChange,
    l = (0, o.useSharedProps)().debug;
  (0, u.useRef)(0);
  (0, u.useEffect)(function () {
    null == f || f.call(null, n);
  }, [n, f, l]);
}

}
