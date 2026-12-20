/*!
 * module 785
 * deps: [742]
 */
export default function __module_785__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, u, s) {
  if (0 === s.duration) return (0, t.block)([(0, t.set)(u.position, s.toValue), (0, t.set)(u.finished, 1)]);
  var f = (0, t.cond)(u.time, u.time, n),
    l = (0, t.add)(u.frameTime, (0, t.sub)(n, f)),
    c = s.easing((0, t.divide)(l, s.duration)),
    p = s.easing((0, t.divide)(u.frameTime, s.duration));
  return o(n, u.time, u.frameTime, u.position, u.finished, s.toValue, s.duration, c, p, l);
};
var t = r(d[0]),
  o = (0, t.proc)(function (o, n, u, s, f, l, c, p, b, v) {
    var h = (0, t.sub)(l, s),
      _ = (0, t.divide)(h, (0, t.sub)(1, b)),
      k = (0, t.sub)(l, _),
      y = (0, t.add)(k, (0, t.multiply)(_, p));
    return (0, t.block)([(0, t.cond)((0, t.greaterOrEq)(v, c), [(0, t.set)(s, l), (0, t.set)(f, 1)], (0, t.set)(s, y)), (0, t.set)(u, v), (0, t.set)(n, o)]);
  });

}
