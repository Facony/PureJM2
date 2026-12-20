/*!
 * module 247
 * deps: [12,238,248,249,250,240,251,252,241,253,256,257,239,258,259,261,263,266]
 */
export default function __module_247__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]),
  t = r(d[1]),
  o = t.AnimatedEvent,
  u = t.attachNativeEvent,
  s = r(d[2]),
  c = r(d[3]),
  f = r(d[4]),
  v = r(d[5]),
  p = r(d[6]),
  l = r(d[7]),
  h = r(d[8]),
  _ = r(d[9]),
  N = r(d[10]),
  w = r(d[11]),
  E = r(d[12]),
  y = r(d[13]),
  D = r(d[14]),
  L = r(d[15]),
  A = r(d[16]),
  U = r(d[17]),
  k = function (n, t) {
    return n && t.onComplete ? function () {
      t.onComplete && t.onComplete.apply(t, arguments), n && n.apply(void 0, arguments);
    } : n || t.onComplete;
  },
  V = function (t, o, u) {
    if (t instanceof y) {
      var s = n({}, o),
        c = n({}, o);
      for (var f in o) {
        var v = o[f],
          p = v.x,
          l = v.y;
        void 0 !== p && void 0 !== l && (s[f] = p, c[f] = l);
      }
      var h = u(t.x, s),
        _ = u(t.y, c);
      return x([h, _], {
        stopTogether: !1
      });
    }
    return null;
  },
  C = function t(o, u) {
    var s = function (n, t, o) {
      o = k(o, t);
      var u = n,
        s = t;
      u.stopTracking(), t.toValue instanceof h ? u.track(new w(u, t.toValue, A, s, o)) : u.animate(new A(s), o);
    };
    return V(o, u, t) || {
      start: function (n) {
        s(o, u, n);
      },
      stop: function () {
        o.stopAnimation();
      },
      reset: function () {
        o.resetAnimation();
      },
      _startNativeLoop: function (t) {
        var c = n({}, u, {
          iterations: t
        });
        s(o, c);
      },
      _isUsingNativeDriver: function () {
        return u.useNativeDriver || !1;
      }
    };
  },
  T = function (n) {
    var t = 0;
    return {
      start: function (o) {
        0 === n.length ? o && o({
          finished: !0
        }) : n[t].start(function u(s) {
          s.finished && ++t !== n.length ? n[t].start(u) : o && o(s);
        });
      },
      stop: function () {
        t < n.length && n[t].stop();
      },
      reset: function () {
        n.forEach(function (n, o) {
          o <= t && n.reset();
        }), t = 0;
      },
      _startNativeLoop: function () {
        throw new Error('Loops run using the native driver cannot contain Animated.sequence animations');
      },
      _isUsingNativeDriver: function () {
        return !1;
      }
    };
  },
  x = function (n, t) {
    var o = 0,
      u = {},
      s = !(t && !1 === t.stopTogether),
      c = {
        start: function (t) {
          o !== n.length ? n.forEach(function (f, v) {
            var p = function (f) {
              if (u[v] = !0, ++o === n.length) return o = 0, void (t && t(f));
              !f.finished && s && c.stop();
            };
            f ? f.start(p) : p({
              finished: !0
            });
          }) : t && t({
            finished: !0
          });
        },
        stop: function () {
          n.forEach(function (n, t) {
            !u[t] && n.stop(), u[t] = !0;
          });
        },
        reset: function () {
          n.forEach(function (n, t) {
            n.reset(), u[t] = !1, o = 0;
          });
        },
        _startNativeLoop: function () {
          throw new Error('Loops run using the native driver cannot contain Animated.parallel animations');
        },
        _isUsingNativeDriver: function () {
          return !1;
        }
      };
    return c;
  },
  q = function (n) {
    return C(new E(0), {
      toValue: 0,
      delay: n,
      duration: 0,
      useNativeDriver: !1
    });
  };
m.exports = {
  Value: E,
  ValueXY: y,
  Interpolation: v,
  Node: h,
  decay: function t(o, u) {
    var s = function (n, t, o) {
      o = k(o, t);
      var u = n,
        s = t;
      u.stopTracking(), u.animate(new D(s), o);
    };
    return V(o, u, t) || {
      start: function (n) {
        s(o, u, n);
      },
      stop: function () {
        o.stopAnimation();
      },
      reset: function () {
        o.resetAnimation();
      },
      _startNativeLoop: function (t) {
        var c = n({}, u, {
          iterations: t
        });
        s(o, c);
      },
      _isUsingNativeDriver: function () {
        return u.useNativeDriver || !1;
      }
    };
  },
  timing: C,
  spring: function t(o, u) {
    var s = function (n, t, o) {
      o = k(o, t);
      var u = n,
        s = t;
      u.stopTracking(), t.toValue instanceof h ? u.track(new w(u, t.toValue, L, s, o)) : u.animate(new L(s), o);
    };
    return V(o, u, t) || {
      start: function (n) {
        s(o, u, n);
      },
      stop: function () {
        o.stopAnimation();
      },
      reset: function () {
        o.resetAnimation();
      },
      _startNativeLoop: function (t) {
        var c = n({}, u, {
          iterations: t
        });
        s(o, c);
      },
      _isUsingNativeDriver: function () {
        return u.useNativeDriver || !1;
      }
    };
  },
  add: function (n, t) {
    return new s(n, t);
  },
  subtract: function (n, t) {
    return new N(n, t);
  },
  divide: function (n, t) {
    return new f(n, t);
  },
  multiply: function (n, t) {
    return new l(n, t);
  },
  modulo: function (n, t) {
    return new p(n, t);
  },
  diffClamp: function (n, t, o) {
    return new c(n, t, o);
  },
  delay: q,
  sequence: T,
  parallel: x,
  stagger: function (n, t) {
    return x(t.map(function (t, o) {
      return T([q(n * o), t]);
    }));
  },
  loop: function (n) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      o = t.iterations,
      u = void 0 === o ? -1 : o,
      s = t.resetBeforeIteration,
      c = void 0 === s || s,
      f = !1,
      v = 0;
    return {
      start: function (t) {
        n && 0 !== u ? n._isUsingNativeDriver() ? n._startNativeLoop(u) : function o() {
          var s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            finished: !0
          };
          f || v === u || !1 === s.finished ? t && t(s) : (v++, c && n.reset(), n.start(o));
        }() : t && t({
          finished: !0
        });
      },
      stop: function () {
        f = !0, n.stop();
      },
      reset: function () {
        v = 0, f = !1, n.reset();
      },
      _startNativeLoop: function () {
        throw new Error('Loops run using the native driver cannot contain Animated.loop animations');
      },
      _isUsingNativeDriver: function () {
        return n._isUsingNativeDriver();
      }
    };
  },
  event: function (n, t) {
    var u = new o(n, t);
    return u.__isNative ? u : u.__getHandler();
  },
  createAnimatedComponent: U,
  attachNativeEvent: u,
  forkEvent: function (n, t) {
    return n ? n instanceof o ? (n.__addListener(t), n) : function () {
      'function' == typeof n && n.apply(void 0, arguments), t.apply(void 0, arguments);
    } : t;
  },
  unforkEvent: function (n, t) {
    n && n instanceof o && n.__removeListener(t);
  },
  Event: o,
  __PropsOnlyForTests: _
};
}
