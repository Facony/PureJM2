/*!
 * module 2151
 * deps: [1,63]
 */
export default function __module_2151__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.processFonts = function (n) {
  var t,
    u = null == (t = o.default.fontFamily) ? void 0 : t.process;
  if ('function' == typeof u) return n.map(u);
  return n;
};
var o = n(r(d[1]));
}
