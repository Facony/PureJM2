/*!
 * module 778
 * deps: [1,742,748]
 */
export default function __module_778__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, t) {
  var c = new o.default();
  return u(n, t, c);
};
var t = r(d[1]),
  o = n(r(d[2])),
  u = (0, t.proc)(function (n, o, u) {
    return (0, t.block)([(0, t.cond)((0, t.not)((0, t.defined)(u)), (0, t.set)(u, n)), (0, t.cond)((0, t.neq)(n, u), [(0, t.set)(u, n), o])]);
  });

}
