/*!
 * module 786
 * deps: [1,742,748]
 */
export default function __module_786__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var s = r(d[1]),
  l = t(r(d[2])),
  o = 64;
function n(t, n, u) {
  var p = (0, s.cond)(n.time, n.time, t),
    y = (0, s.min)((0, s.sub)(t, p), o),
    v = u.damping,
    c = u.mass,
    h = u.stiffness,
    f = (0, s.multiply)(-1, n.velocity),
    b = (0, s.sub)(u.toValue, n.position),
    T = (0, s.divide)(v, (0, s.multiply)(2, (0, s.sqrt)((0, s.multiply)(h, c)))),
    V = (0, s.sqrt)((0, s.divide)(h, c)),
    q = (0, s.multiply)(V, (0, s.sqrt)((0, s.sub)(1, (0, s.multiply)(T, T)))),
    P = (0, s.divide)(y, 1e3),
    _ = (0, s.sin)((0, s.multiply)(q, P)),
    C = (0, s.cos)((0, s.multiply)(q, P)),
    D = (0, s.exp)((0, s.multiply)(-1, T, V, P)),
    S = (0, s.multiply)(D, (0, s.add)((0, s.multiply)(_, (0, s.divide)((0, s.add)(f, (0, s.multiply)(T, V, b)), q)), (0, s.multiply)(b, C))),
    x = (0, s.sub)(u.toValue, S),
    j = (0, s.sub)((0, s.multiply)(T, V, S), (0, s.multiply)(D, (0, s.sub)((0, s.multiply)(C, (0, s.add)(f, (0, s.multiply)(T, V, b))), (0, s.multiply)(q, b, _)))),
    k = (0, s.exp)((0, s.multiply)(-1, V, P)),
    w = (0, s.sub)(u.toValue, (0, s.multiply)(k, (0, s.add)(b, (0, s.multiply)((0, s.add)(f, (0, s.multiply)(V, b)), P)))),
    M = (0, s.multiply)(k, (0, s.add)((0, s.multiply)(f, (0, s.sub)((0, s.multiply)(P, V), 1)), (0, s.multiply)(P, b, V, V))),
    O = n.prevPosition ? n.prevPosition : new l.default(0),
    z = (0, s.cond)((0, s.and)(u.overshootClamping, (0, s.neq)(u.stiffness, 0)), (0, s.cond)((0, s.lessThan)(O, u.toValue), (0, s.greaterThan)(n.position, u.toValue), (0, s.lessThan)(n.position, u.toValue))),
    A = (0, s.lessThan)((0, s.abs)(n.velocity), u.restSpeedThreshold),
    B = (0, s.or)((0, s.eq)(u.stiffness, 0), (0, s.lessThan)((0, s.abs)((0, s.sub)(u.toValue, n.position)), u.restDisplacementThreshold));
  return (0, s.block)([(0, s.set)(O, n.position), (0, s.cond)((0, s.lessThan)(T, 1), [(0, s.set)(n.position, x), (0, s.set)(n.velocity, j)], [(0, s.set)(n.position, w), (0, s.set)(n.velocity, M)]), (0, s.set)(n.time, t), (0, s.cond)((0, s.or)(z, (0, s.and)(A, B)), [(0, s.cond)((0, s.neq)(u.stiffness, 0), [(0, s.set)(n.velocity, 0), (0, s.set)(n.position, u.toValue)]), (0, s.set)(n.finished, 1)])]);
}
var u = (0, s.proc)(function (t, s, l, o, u, p, y, v, c, h, f, b, T) {
  return n(T, {
    finished: t,
    velocity: s,
    position: l,
    time: o,
    prevPosition: u
  }, {
    toValue: p,
    damping: y,
    mass: v,
    stiffness: c,
    overshootClamping: h,
    restDisplacementThreshold: b,
    restSpeedThreshold: f
  });
});
e.default = function (t, s, l) {
  var o = s.finished,
    n = s.velocity,
    p = s.position,
    y = s.time,
    v = s.prevPosition,
    c = l.toValue,
    h = l.damping,
    f = l.mass,
    b = l.stiffness,
    T = l.overshootClamping,
    V = l.restDisplacementThreshold,
    q = l.restSpeedThreshold;
  return u(o, n, p, y, v, c, h, f, b, T, q, V, t);
};
}
