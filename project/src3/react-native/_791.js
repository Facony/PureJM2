/*!
 * module 791
 * deps: [1,58,456,742,748]
 */
export default function __module_791__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = n(r(d[1])),
  u = n(r(d[2])),
  o = r(d[3]),
  l = n(r(d[4]));
function f(n) {
  return 3.62 * (n - 30) + 194;
}
function s(n) {
  return 3 * (n - 8) + 25;
}
function p(n) {
  return (0, o.add)((0, o.multiply)((0, o.sub)(n, 30), 3.62), 194);
}
function c(n) {
  return (0, o.add)((0, o.multiply)((0, o.sub)(n, 8), 3), 25);
}
function y(n, u, l) {
  function f(n, t, u) {
    return (0, o.divide)((0, o.sub)(n, t), (0, o.sub)(u, t));
  }
  function s(n, t, u) {
    return (0, o.add)(t, (0, o.multiply)(n, (0, o.sub)(u, t)));
  }
  function y(n, t, u) {
    return (0, o.add)((0, o.multiply)(n, u), (0, o.multiply)((0, o.sub)(1, n), t));
  }
  function b(n) {
    return (0, o.add)((0, o.sub)((0, o.multiply)(44e-6, (0, o.pow)(n, 3)), (0, o.multiply)(.006, (0, o.pow)(n, 2))), (0, o.multiply)(.36, n), 2);
  }
  function w(n) {
    return (0, o.add)((0, o.sub)((0, o.multiply)(4.5e-7, (0, o.pow)(n, 3)), (0, o.multiply)(332e-6, (0, o.pow)(n, 2))), (0, o.multiply)(.1078, n), 5.84);
  }
  var v = f((0, o.divide)(n, 1.7), 0, 20);
  v = s(v, 0, .8);
  var h,
    M,
    C,
    O,
    T,
    _ = s(f((0, o.divide)(u, 1.7), 0, 20), .5, 200),
    k = (h = v, O = _, M = (0, o.cond)((0, o.lessOrEq)(O, 18), (T = O, (0, o.add)((0, o.sub)((0, o.multiply)(7e-4, (0, o.pow)(T, 3)), (0, o.multiply)(.031, (0, o.pow)(T, 2))), (0, o.multiply)(.64, T), 1.28)), (0, o.cond)((0, o.and)((0, o.greaterThan)(O, 18), (0, o.lessOrEq)(O, 44)), b(O), w(O))), C = .01, y((0, o.sub)((0, o.multiply)(2, h), (0, o.multiply)(h, h)), M, C));
  return (0, t.default)({}, l, {
    stiffness: p(_),
    damping: c(k)
  });
}
function b(n, u, o) {
  function l(n, t, u) {
    return (n - t) / (u - t);
  }
  function p(n, t, u) {
    return t + n * (u - t);
  }
  function c(n, t, u) {
    return n * u + (1 - n) * t;
  }
  function y(n) {
    return 44e-6 * Math.pow(n, 3) - .006 * Math.pow(n, 2) + .36 * n + 2;
  }
  function b(n) {
    return 4.5e-7 * Math.pow(n, 3) - 332e-6 * Math.pow(n, 2) + .1078 * n + 5.84;
  }
  var w = l(n / 1.7, 0, 20);
  w = p(w, 0, .8);
  var v,
    h,
    M,
    C,
    O = p(l(u / 1.7, 0, 20), .5, 200),
    T = (v = w, h = (M = O) <= 18 ? (C = M, 7e-4 * Math.pow(C, 3) - .031 * Math.pow(C, 2) + .64 * C + 1.28) : M > 18 && M <= 44 ? y(M) : b(M), c(2 * v - v * v, h, .01));
  return (0, t.default)({}, o, {
    stiffness: f(O),
    damping: s(T)
  });
}
var w = {
  makeDefaultConfig: function () {
    return {
      stiffness: new l.default(100),
      mass: new l.default(1),
      damping: new l.default(10),
      overshootClamping: !1,
      restSpeedThreshold: .001,
      restDisplacementThreshold: .001,
      toValue: new l.default(0)
    };
  },
  makeConfigFromBouncinessAndSpeed: function (n) {
    var t = n.bounciness,
      o = n.speed,
      l = (0, u.default)(n, ["bounciness", "speed"]);
    return 'number' == typeof t && 'number' == typeof o ? b(t, o, l) : y(t, o, l);
  },
  makeConfigFromOrigamiTensionAndFriction: function (n) {
    var o = n.tension,
      l = n.friction,
      y = (0, u.default)(n, ["tension", "friction"]);
    return (0, t.default)({}, y, {
      stiffness: 'number' == typeof o ? f(o) : p(o),
      damping: 'number' == typeof l ? s(l) : c(l)
    });
  }
};
e.default = w;
}
