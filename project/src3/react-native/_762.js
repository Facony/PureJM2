/*!
 * module 762
 * deps: [1,155,156,157,159,162,746,745,227,744]
 */
export default function __module_762__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedOperator = function (t) {
  return function () {
    for (var n = arguments.length, u = new Array(n), o = 0; o < n; o++) u[o] = arguments[o];
    return new q(t, u.map(h.adapt));
  };
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = r(d[7]),
  p = t(r(d[8])),
  h = r(d[9]);
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function y(t) {
  return function (n) {
    return n.reduce(function (n, u) {
      return t((0, s.val)(n), (0, s.val)(u));
    });
  };
}
function M(t, n) {
  return function (u) {
    return u.reduce(function (n, u) {
      return t((0, s.val)(n), (0, s.val)(u));
    }, n);
  };
}
function _(t) {
  return function (n) {
    return t((0, s.val)(n[0]), (0, s.val)(n[1]));
  };
}
function b(t) {
  return function (n) {
    return t((0, s.val)(n[0]));
  };
}
var R = {
    add: y(function (t, n) {
      return t + n;
    }),
    sub: y(function (t, n) {
      return t - n;
    }),
    multiply: y(function (t, n) {
      return t * n;
    }),
    divide: y(function (t, n) {
      return t / n;
    }),
    pow: y(function (t, n) {
      return Math.pow(t, n);
    }),
    modulo: y(function (t, n) {
      return (t % n + n) % n;
    }),
    sqrt: b(function (t) {
      return Math.sqrt(t);
    }),
    log: b(function (t) {
      return Math.log(t);
    }),
    sin: b(function (t) {
      return Math.sin(t);
    }),
    cos: b(function (t) {
      return Math.cos(t);
    }),
    tan: b(function (t) {
      return Math.tan(t);
    }),
    acos: b(function (t) {
      return Math.acos(t);
    }),
    asin: b(function (t) {
      return Math.asin(t);
    }),
    atan: b(function (t) {
      return Math.atan(t);
    }),
    exp: b(function (t) {
      return Math.exp(t);
    }),
    round: b(function (t) {
      return Math.round(t);
    }),
    abs: b(function (t) {
      return Math.abs(t);
    }),
    ceil: b(function (t) {
      return Math.ceil(t);
    }),
    floor: b(function (t) {
      return Math.floor(t);
    }),
    max: y(function (t, n) {
      return Math.max(t, n);
    }),
    min: y(function (t, n) {
      return Math.min(t, n);
    }),
    and: M(function (t, n) {
      return t && n;
    }, !0),
    or: M(function (t, n) {
      return t || n;
    }, !1),
    not: b(function (t) {
      return !t;
    }),
    defined: b(function (t) {
      return null !== t && void 0 !== t && !isNaN(t);
    }),
    lessThan: _(function (t, n) {
      return t < n;
    }),
    eq: _(function (t, n) {
      return t == n;
    }),
    greaterThan: _(function (t, n) {
      return t > n;
    }),
    lessOrEq: _(function (t, n) {
      return t <= n;
    }),
    greaterOrEq: _(function (t, n) {
      return t >= n;
    }),
    neq: _(function (t, n) {
      return t != n;
    })
  },
  q = function (t) {
    (0, o.default)(M, t);
    var s,
      h,
      y = (s = M, h = v(), function () {
        var t,
          n = (0, c.default)(s);
        if (h) {
          var u = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function M(t, u) {
      var o;
      return (0, n.default)(this, M), (0, p.default)('string' == typeof t, "Reanimated: Animated.operator node first argument should be of type String, but got: " + t), (0, p.default)(u.every(function (t) {
        return t instanceof l.default || 'string' == typeof t || 'number' == typeof t;
      }), "Reanimated: Animated.operator node second argument should be one or more of type AnimatedNode, String or Number but got " + u), (o = y.call(this, {
        type: 'op',
        op: t,
        input: u
      }, u))._op = t, o._input = u, o;
    }
    return (0, u.default)(M, [{
      key: "toString",
      value: function () {
        return "AnimatedOperator, id: " + this.__nodeID;
      }
    }, {
      key: "__onEvaluate",
      value: function () {
        return this._operation || (this._operation = R[this._op], (0, p.default)(this._operation, "Illegal operator '%s'", this._op)), this._operation(this._input);
      }
    }]), M;
  }(l.default);
}
