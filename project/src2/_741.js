/*!
 * module 741
 * deps: [1,155,156,742,769]
 */
export default function __module_741__(g,r,i,a,m,e,d) {
var u = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = u(r(d[1])),
  t = u(r(d[2])),
  l = r(d[3]),
  o = u(r(d[4])),
  c = function () {
    function u() {
      (0, n.default)(this, u);
    }
    return (0, t.default)(u, null, [{
      key: "linear",
      value: function (u) {
        return u;
      }
    }, {
      key: "ease",
      value: function (u) {
        return new o.default(u, .42, 0, 1, 1);
      }
    }, {
      key: "quad",
      value: function (u) {
        return (0, l.multiply)(u, u);
      }
    }, {
      key: "cubic",
      value: function (u) {
        return (0, l.multiply)(u, u, u);
      }
    }, {
      key: "poly",
      value: function (u) {
        return function (n) {
          return (0, l.pow)(n, u);
        };
      }
    }, {
      key: "sin",
      value: function (u) {
        return (0, l.sub)(1, (0, l.cos)((0, l.multiply)(u, Math.PI, .5)));
      }
    }, {
      key: "circle",
      value: function (u) {
        return (0, l.sub)(1, (0, l.sqrt)((0, l.sub)(1, (0, l.multiply)(u, u))));
      }
    }, {
      key: "exp",
      value: function (u) {
        return (0, l.pow)(2, (0, l.multiply)(10, (0, l.sub)(u, 1)));
      }
    }, {
      key: "elastic",
      value: function () {
        var u = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1) * Math.PI;
        return function (n) {
          return (0, l.sub)(1, (0, l.multiply)((0, l.pow)((0, l.cos)((0, l.multiply)(n, Math.PI, .5)), 3), (0, l.cos)((0, l.multiply)(n, u))));
        };
      }
    }, {
      key: "back",
      value: function (u) {
        return void 0 === u && (u = 1.70158), function (n) {
          return (0, l.multiply)(n, n, (0, l.sub)((0, l.multiply)((0, l.add)(u, 1), n), u));
        };
      }
    }, {
      key: "bounce",
      value: function (u) {
        var n = function (u) {
          return (0, l.multiply)(7.5625, u, u);
        };
        return (0, l.cond)((0, l.lessThan)(u, .36363636363636365), n(u), (0, l.cond)((0, l.lessThan)(u, .7272727272727273), (0, l.add)(.75, n((0, l.sub)(u, .5454545454545454))), (0, l.cond)((0, l.lessThan)(u, .9057971014492754), (0, l.add)(.9375, n((0, l.sub)(u, .8181818181818182))), (0, l.add)(.984375, n((0, l.sub)(u, .9545454545454546))))));
      }
    }, {
      key: "bezier",
      value: function (u, n, t, l) {
        return function (c) {
          return new o.default(c, u, n, t, l);
        };
      }
    }, {
      key: "in",
      value: function (u) {
        return u;
      }
    }, {
      key: "out",
      value: function (u) {
        return function (n) {
          return (0, l.sub)(1, u((0, l.sub)(1, n)));
        };
      }
    }, {
      key: "inOut",
      value: function (u) {
        return function (n) {
          return (0, l.cond)((0, l.lessThan)(n, .5), (0, l.divide)(u((0, l.multiply)(n, 2)), 2), (0, l.sub)(1, (0, l.divide)(u((0, l.multiply)((0, l.sub)(1, n), 2)), 2)));
        };
      }
    }]), u;
  }();
e.default = c;
}
