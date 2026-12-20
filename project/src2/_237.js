/*!
 * module 237
 * deps: [12,238,247,240,241,253,239,258,266]
 */
export default function __module_237__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  u = n.AnimatedEvent,
  o = n.attachNativeEvent,
  f = r(d[2]),
  c = r(d[3]),
  l = r(d[4]),
  s = r(d[5]),
  v = r(d[6]),
  p = r(d[7]),
  E = r(d[8]),
  V = {
    start: function () {},
    stop: function () {},
    reset: function () {},
    _startNativeLoop: function () {},
    _isUsingNativeDriver: function () {
      return !1;
    }
  };
m.exports = {
  Value: v,
  ValueXY: p,
  Interpolation: c,
  Node: l,
  decay: function (t, n) {
    return V;
  },
  timing: function (n, u) {
    var o = n;
    return t({}, V, {
      start: function (t) {
        o.setValue(u.toValue), t && t({
          finished: !0
        });
      }
    });
  },
  spring: function (n, u) {
    var o = n;
    return t({}, V, {
      start: function (t) {
        o.setValue(u.toValue), t && t({
          finished: !0
        });
      }
    });
  },
  add: f.add,
  subtract: f.subtract,
  divide: f.divide,
  multiply: f.multiply,
  modulo: f.modulo,
  diffClamp: f.diffClamp,
  delay: function (t) {
    return V;
  },
  sequence: function (t) {
    return V;
  },
  parallel: function (t, n) {
    return V;
  },
  stagger: function (t, n) {
    return V;
  },
  loop: function (t) {
    (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).iterations;
    return V;
  },
  event: function (t, n) {
    return null;
  },
  createAnimatedComponent: E,
  attachNativeEvent: o,
  forkEvent: f.forkEvent,
  unforkEvent: f.unforkEvent,
  Event: u,
  __PropsOnlyForTests: s
};
}
