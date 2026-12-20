/*!
 * module 240
 * deps: [25,26,33,36,38,35,12,241,244,242,3,66]
 */
export default function __module_240__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  u = r(d[3]),
  c = r(d[4]),
  l = r(d[5]),
  p = r(d[6]);
function f() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[7]);
var h = r(d[8]),
  s = r(d[9]),
  v = r(d[10]),
  _ = r(d[11]),
  y = function (t) {
    return t;
  };
function R(t) {
  if (t.outputRange && 'string' == typeof t.outputRange[0]) return C(t);
  var n = t.outputRange;
  B('outputRange', n);
  var o = t.inputRange;
  B('inputRange', o), w(o), v(o.length === n.length, 'inputRange (' + o.length + ') and outputRange (' + n.length + ') must have the same length');
  var u = t.easing || y,
    c = 'extend';
  void 0 !== t.extrapolateLeft ? c = t.extrapolateLeft : void 0 !== t.extrapolate && (c = t.extrapolate);
  var l = 'extend';
  return void 0 !== t.extrapolateRight ? l = t.extrapolateRight : void 0 !== t.extrapolate && (l = t.extrapolate), function (t) {
    v('number' == typeof t, 'Cannot interpolation an input which is not a number');
    var p = N(t, o);
    return x(t, o[p], o[p + 1], n[p], n[p + 1], u, c, l);
  };
}
function x(t, n, o, u, c, l, p, f) {
  var h = t;
  if (h < n) {
    if ('identity' === p) return h;
    'clamp' === p && (h = n);
  }
  if (h > o) {
    if ('identity' === f) return h;
    'clamp' === f && (h = o);
  }
  return u === c ? u : n === o ? t <= n ? u : c : (n === -1 / 0 ? h = -h : o === 1 / 0 ? h -= n : h = (h - n) / (o - n), h = l(h), u === -1 / 0 ? h = -h : c === 1 / 0 ? h += u : h = h * (c - u) + u, h);
}
function k(t) {
  var n = _(t);
  return null === n || 'number' != typeof n ? t : "rgba(" + ((4278190080 & (n = n || 0)) >>> 24) + ", " + ((16711680 & n) >>> 16) + ", " + ((65280 & n) >>> 8) + ", " + (255 & n) / 255 + ")";
}
var b = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g;
function C(t) {
  var n = t.outputRange;
  v(n.length >= 2, 'Bad output range'), L(n = n.map(k));
  var o = n[0].match(b).map(function () {
    return [];
  });
  n.forEach(function (t) {
    t.match(b).forEach(function (t, n) {
      o[n].push(+t);
    });
  });
  var u,
    c = n[0].match(b).map(function (n, u) {
      return R(p({}, t, {
        outputRange: o[u]
      }));
    }),
    l = 'string' == typeof (u = n[0]) && u.startsWith('rgb');
  return function (t) {
    var o = 0;
    return n[0].replace(b, function () {
      var n = +c[o++](t);
      return l && (n = o < 4 ? Math.round(n) : Math.round(1e3 * n) / 1e3), String(n);
    });
  };
}
function L(t) {
  for (var n = t[0].replace(b, ''), o = 1; o < t.length; ++o) v(n === t[o].replace(b, ''), 'invalid pattern ' + t[0] + ' and ' + t[o]);
}
function N(t, n) {
  var o;
  for (o = 1; o < n.length - 1 && !(n[o] >= t); ++o);
  return o - 1;
}
function w(t) {
  v(t.length >= 2, 'inputRange must have at least 2 elements');
  for (var n = 1; n < t.length; ++n) v(t[n] >= t[n - 1], 'inputRange must be monotonically non-decreasing ' + t);
}
function B(t, n) {
  v(n.length >= 2, t + ' must have at least 2 elements'), v(2 !== n.length || n[0] !== -1 / 0 || n[1] !== 1 / 0, t + 'cannot be ]-infinity;+infinity[ ' + n);
}
var D = function (p) {
  u(k, h);
  var _,
    y,
    x = (_ = k, y = f(), function () {
      var t,
        n = l(_);
      if (y) {
        var o = l(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return c(this, t);
    });
  function k(n, o) {
    var u;
    return t(this, k), (u = x.call(this))._parent = n, u._config = o, u._interpolation = R(o), u;
  }
  return n(k, [{
    key: "__makeNative",
    value: function () {
      this._parent.__makeNative(), o(l(k.prototype), "__makeNative", this).call(this);
    }
  }, {
    key: "__getValue",
    value: function () {
      var t = this._parent.__getValue();
      return v('number' == typeof t, 'Cannot interpolate an input which is not a number.'), this._interpolation(t);
    }
  }, {
    key: "interpolate",
    value: function (t) {
      return new k(this, t);
    }
  }, {
    key: "__attach",
    value: function () {
      this._parent.__addChild(this);
    }
  }, {
    key: "__detach",
    value: function () {
      this._parent.__removeChild(this), o(l(k.prototype), "__detach", this).call(this);
    }
  }, {
    key: "__transformDataType",
    value: function (t) {
      return t.map(s.transformDataType);
    }
  }, {
    key: "__getNativeConfig",
    value: function () {
      return {
        inputRange: this._config.inputRange,
        outputRange: this.__transformDataType(this._config.outputRange),
        extrapolateLeft: this._config.extrapolateLeft || this._config.extrapolate || 'extend',
        extrapolateRight: this._config.extrapolateRight || this._config.extrapolate || 'extend',
        type: 'interpolation'
      };
    }
  }]), k;
}();
D.__createInterpolation = R, m.exports = D;
}
