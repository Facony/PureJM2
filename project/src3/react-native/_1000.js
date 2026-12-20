/*!
 * module 1000
 * deps: [1,1001,1002,1003,1006,1004]
 */
export default function __module_1000__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5]));
function c(t, n) {
  var u = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (u) return (u = u.call(t)).next.bind(u);
  if (Array.isArray(t) || (u = h(t)) || n && t && "number" == typeof t.length) {
    u && (t = u);
    var o = 0;
    return function () {
      return o >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[o++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function h(t, n) {
  if (t) {
    if ("string" == typeof t) return v(t, n);
    var u = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === u && t.constructor && (u = t.constructor.name), "Map" === u || "Set" === u ? Array.from(t) : "Arguments" === u || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(u) ? v(t, n) : void 0;
  }
}
function v(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var u = 0, o = new Array(n); u < n; u++) o[u] = t[u];
  return o;
}
var p = function (t, n) {
  return (t % n + n) % n;
};
function y(t) {
  return (0, f.default)((0, o.default)(t));
}
function w(t) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
    u = arguments.length > 2 ? arguments[2] : void 0;
  return u = 'number' == typeof u ? u : t.length, t.slice(n, u + 1).reduce(function (t, n) {
    return Math.max(t, n);
  }, 0);
}
function b(t, n) {
  return t.withMaxLengthComputer((0, u.default)(n, !1)).withNegative('-');
}
function s(t, n) {
  return t.withMaxLengthComputer((0, u.default)(n, !0)).withRange(1, 1 / 0);
}
var M = Object.freeze({
  raw: function (t) {
    return y(t);
  },
  cyclic: function () {
    for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
    var o = n.map(l.default),
      f = w(o);
    return (1 === n.length ? y(function () {
      return n[0];
    }) : y(function (t) {
      return n[p(t - 1, n.length)];
    })).withMaxLengthComputer(function (t, u) {
      return 1 === f || u - t + 1 >= n.length ? f : w(o, t - 1, u - 1);
    });
  },
  fixed: function () {
    for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
    var o = n.map(l.default),
      f = w(o);
    return y(function (t) {
      return n[t - 1];
    }).withRange(1, n.length).withMaxLengthComputer(function (t, n) {
      return 1 === f ? f : w(o, t - 1, n - 1);
    });
  },
  symbolic: function () {
    for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
    return y(function (t) {
      return n[p(t - 1, n.length)].repeat(Math.ceil(t / n.length));
    }).withRange(1, 1 / 0).withMaxLengthComputer(function (t, u, o) {
      return o(u < n.length ? t : u - n.length, u);
    });
  },
  alphabetic: function () {
    for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
    return s(y(function (t) {
      for (var u = ''; t > 0;) u = n[p(--t, n.length)] + u, t = Math.floor(t / n.length);
      return u;
    }), n.length);
  },
  numeric: function () {
    for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
    return b(y(function (t) {
      if (0 === t) return n[0];
      for (var u = ''; t > 0;) u = n[p(t, n.length)] + u, t = Math.floor(t / n.length);
      return u;
    }), n.length);
  },
  numericFromUnicodeRange: function (t, u) {
    return b(y(function (o) {
      return (0, n.default)(o, t, u, !1);
    }), u);
  },
  alphabeticFromUnicodeRange: function (t, u) {
    return s(y(function (o) {
      return (0, n.default)(o, t, u, !0);
    }), u);
  },
  additive: function (t) {
    var n = Object.keys(t).map(function (t) {
      return parseInt(t, 10);
    }).sort(function (t, n) {
      return n - t;
    });
    return y(function (u) {
      if (0 === u) return t[0];
      for (var o, f = '', l = c(n); !(o = l()).done;) {
        var h = o.value;
        if (u >= h && h > 0) {
          var v = Math.floor(u / h);
          f += t[h].repeat(v), u -= v * h;
        }
      }
      return 0 === u ? f : void 0;
    }).withRange(n.length ? n[n.length - 1] : 0, 0 in t && 1 === n.length ? 0 : n.length ? 1 / 0 : -1);
  }
});
e.default = M;
}
