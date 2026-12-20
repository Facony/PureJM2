/*!
 * module 769
 * deps: [1,155,156,157,159,162,745,746,227]
 */
export default function __module_769__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = r(d[6]),
  v = t(r(d[7])),
  s = t(r(d[8]));
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = 4,
  _ = .001,
  p = 1e-7,
  b = 10,
  R = 11,
  z = .1,
  A = 'function' == typeof Float32Array;
function B(t, n) {
  return 1 - 3 * n + 3 * t;
}
function w(t, n) {
  return 3 * n - 6 * t;
}
function k(t) {
  return 3 * t;
}
function F(t, n, u) {
  return ((B(n, u) * t + w(n, u)) * t + k(n)) * t;
}
function M(t, n, u) {
  return 3 * B(n, u) * t * t + 2 * w(n, u) * t + k(n);
}
function O(t, n, u, o, f) {
  var c = 0,
    l = 0,
    v = 0;
  do {
    (c = F(l = n + (u - n) / 2, o, f) - t) > 0 ? u = l : n = l;
  } while (Math.abs(c) > p && ++v < b);
  return l;
}
function P(t, n, u, o) {
  for (var f = 0; f < h; ++f) {
    var c = M(n, u, o);
    if (0 === c) return n;
    n -= (F(n, u, o) - t) / c;
  }
  return n;
}
function X(t, n, u, o) {
  var f = A ? new Float32Array(R) : new Array(R);
  if (t !== n || u !== o) for (var c = 0; c < R; ++c) f[c] = F(c * z, t, u);
  function l(n) {
    for (var o = 0, c = 1; 10 !== c && f[c] <= n; ++c) o += z;
    var l = o + (n - f[--c]) / (f[c + 1] - f[c]) * z,
      v = M(l, t, u);
    return v >= _ ? P(n, l, t, u) : 0 === v ? l : O(n, o, o + z, t, u);
  }
  return function (f) {
    return t === n && u === o ? f : 0 === f ? 0 : 1 === f ? 1 : F(l(f), n, o);
  };
}
var Y = function (t) {
  (0, o.default)(b, t);
  var h,
    _,
    p = (h = b, _ = y(), function () {
      var t,
        n = (0, c.default)(h);
      if (_) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function b(t, u, o, f, c) {
    var l;
    return (0, n.default)(this, b), (0, s.default)(t instanceof v.default, "Reanimated: Bezier node argument should be of type AnimatedNode but got " + t), (l = p.call(this, {
      type: 'bezier',
      mX1: u,
      mY1: o,
      mX2: f,
      mY2: c,
      input: t
    }, [t]))._value = t, l._bezier = X(u, o, f, c), l;
  }
  return (0, u.default)(b, [{
    key: "toString",
    value: function () {
      return "AnimatedBezier, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._bezier((0, l.val)(this._value));
    }
  }]), b;
}(v.default);
e.default = Y;
}
