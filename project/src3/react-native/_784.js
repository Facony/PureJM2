/*!
 * module 784
 * deps: [742]
 */
export default function __module_784__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = r(d[0]),
  o = 5;
function n(n, l, c) {
  var s = (0, t.cond)(l.time, l.time, n),
    u = (0, t.sub)(n, s),
    v = (0, t.pow)(c.deceleration, u),
    f = (0, t.divide)((0, t.multiply)(c.deceleration, (0, t.sub)(1, v)), (0, t.sub)(1, c.deceleration)),
    p = (0, t.divide)(l.velocity, 1e3),
    y = (0, t.multiply)(p, v, 1e3),
    b = (0, t.add)(l.position, (0, t.multiply)(p, f));
  return (0, t.block)([(0, t.set)(l.position, b), (0, t.set)(l.velocity, y), (0, t.set)(l.time, n), (0, t.cond)((0, t.lessThan)((0, t.abs)(y), o), (0, t.set)(l.finished, 1))]);
}
var l = (0, t.proc)(function (t, o, l, c, s, u) {
  return n(t, {
    time: o,
    velocity: l,
    position: c,
    finished: s
  }, {
    deceleration: u
  });
});
e.default = function (t, o, n) {
  var c = o.time,
    s = o.velocity,
    u = o.position,
    v = o.finished,
    f = n.deceleration;
  return l(t, c, s, u, v, f);
};
}
