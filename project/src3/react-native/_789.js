/*!
 * module 789
 * deps: [1,742,751,765]
 */
export default function __module_789__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, t) {
  return function (o, s, l) {
    return void 0 !== l ? n(o, s, l) : c(n, t, o, s);
  };
};
var t = r(d[1]),
  o = n(r(d[2])),
  s = r(d[3]);
function c(n, c, l, f) {
  var u,
    _,
    h = new o.default(),
    p = c(),
    v = !1,
    y = !1,
    C = !1,
    b = {
      start: function (o) {
        _ = o, v ? _ && _({
          finished: !1
        }) : y ? console.warn('Animation has been finished before') : l.isNativelyInitialized() && (v = !0, (0, s.evaluateOnce)((0, t.set)(p.position, l), p.position, function () {
          u = (0, t.always)((0, t.set)(l, (0, t.block)([(0, t.cond)((0, t.clockRunning)(h), 0, (0, t.startClock)(h)), n(h, p, f), (0, t.cond)(p.finished, [(0, t.call)([], function () {
            v = !1, C || (y = !0), l.__detachAnimation(b), y = !0, C || (C = !1);
          }), (0, t.stopClock)(h)]), p.position]))), l.__attachAnimation(b), u.__addChild(l);
        }));
      },
      __detach: function () {
        _ && _({
          finished: y
        }), _ = null, l.__initialized && u.__removeChild(l);
      },
      stop: function () {
        y ? console.warn('Calling stop has no effect as the animation has already completed') : v ? (C = !0, (0, s.evaluateOnce)((0, t.set)(p.finished, 1), p.finished)) : console.warn("Calling stop has no effect as the animation hasn't been started");
      },
      __stopImmediately_testOnly: function (n) {
        b.stop(), y = n, l.__detachAnimation(b);
      }
    };
  return b;
}
}
