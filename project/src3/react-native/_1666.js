/*!
 * module 1666
 * deps: [1,161,157,159,162,155,156,55,1667,2]
 */
export default function __module_1666__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.multiply_matrices = b, e.invert = k, e.matrixTransform = P, e.default = e.ownerSVGElement = e.SVGPoint = e.SVGMatrix = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = r(d[7]),
  h = t(r(d[8])),
  v = r(d[9]);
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
var w = v.NativeModules.RNSVGRenderableManager;
function b(t, n) {
  var o = t.a,
    u = t.b,
    f = t.c,
    c = t.d,
    l = t.e,
    s = t.f,
    h = n.a,
    v = n.b,
    y = n.c,
    w = n.d,
    b = n.e,
    k = n.f;
  return {
    a: o * h + f * v,
    c: o * y + f * w,
    e: o * b + f * k + l,
    b: u * h + c * v,
    d: u * y + c * w,
    f: u * b + c * k + s
  };
}
function k(t) {
  var n = t.a,
    o = t.b,
    u = t.c,
    f = t.d,
    c = t.e,
    l = t.f,
    s = n * f - o * u;
  return {
    a: f / s,
    b: -o / s,
    c: -u / s,
    d: n / s,
    e: (u * l - f * c) / s,
    f: -(n * l - o * c) / s
  };
}
var p = Math.PI / 180,
  M = function () {
    function t(n) {
      if ((0, c.default)(this, t), n) {
        var o = n.a,
          u = n.b,
          f = n.c,
          l = n.d,
          s = n.e,
          h = n.f;
        this.a = o, this.b = u, this.c = f, this.d = l, this.e = s, this.f = h;
      } else this.a = 1, this.b = 0, this.c = 0, this.d = 1, this.e = 0, this.f = 0;
    }
    return (0, l.default)(t, [{
      key: "multiply",
      value: function (n) {
        return new t(b(this, n));
      }
    }, {
      key: "inverse",
      value: function () {
        return new t(k(this));
      }
    }, {
      key: "translate",
      value: function (n, o) {
        return new t(b(this, {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: n,
          f: o
        }));
      }
    }, {
      key: "scale",
      value: function (n) {
        return new t(b(this, {
          a: n,
          b: 0,
          c: 0,
          d: n,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "scaleNonUniform",
      value: function (n, o) {
        return new t(b(this, {
          a: n,
          b: 0,
          c: 0,
          d: o,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "rotate",
      value: function (n) {
        var o = Math.cos(p * n),
          u = Math.sin(p * n);
        return new t(b(this, {
          a: o,
          b: u,
          c: -u,
          d: o,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "rotateFromVector",
      value: function (n, o) {
        var u = Math.atan2(o, n),
          f = Math.cos(p * u),
          c = Math.sin(p * u);
        return new t(b(this, {
          a: f,
          b: c,
          c: -c,
          d: f,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "flipX",
      value: function () {
        return new t(b(this, {
          a: -1,
          b: 0,
          c: 0,
          d: 1,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "flipY",
      value: function () {
        return new t(b(this, {
          a: 1,
          b: 0,
          c: 0,
          d: -1,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "skewX",
      value: function (n) {
        return new t(b(this, {
          a: 1,
          b: 0,
          c: Math.tan(p * n),
          d: 1,
          e: 0,
          f: 0
        }));
      }
    }, {
      key: "skewY",
      value: function (n) {
        return new t(b(this, {
          a: 1,
          b: Math.tan(p * n),
          c: 0,
          d: 1,
          e: 0,
          f: 0
        }));
      }
    }]), t;
  }();
function P(t, n) {
  var o = t.a,
    u = t.b,
    f = t.c,
    c = t.d,
    l = t.e,
    s = t.f,
    h = n.x,
    v = n.y;
  return {
    x: o * h + f * v + l,
    y: u * h + c * v + s
  };
}
e.SVGMatrix = M;
var S = function () {
  function t(n) {
    if ((0, c.default)(this, t), n) {
      var o = n.x,
        u = n.y;
      this.x = o, this.y = u;
    } else this.x = 0, this.y = 0;
  }
  return (0, l.default)(t, [{
    key: "matrixTransform",
    value: function (n) {
      return new t(P(n, this));
    }
  }]), t;
}();
e.SVGPoint = S;
var x = {
  createSVGPoint: function () {
    return new S();
  },
  createSVGMatrix: function () {
    return new M();
  }
};
e.ownerSVGElement = x;
var N = function (t) {
  (0, o.default)(k, t);
  var l,
    s,
    b = (l = k, s = y(), function () {
      var t,
        n = (0, f.default)(l);
      if (s) {
        var o = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function k(t, o) {
    var u;
    return (0, c.default)(this, k), (u = b.call(this, t, o)).root = null, u.refMethod = function (t) {
      u.root = t;
    }, u.setNativeProps = function (t) {
      u.root && u.root.setNativeProps(t);
    }, u.getBBox = function (t) {
      var n = t || {},
        o = n.fill,
        f = void 0 === o || o,
        c = n.stroke,
        l = void 0 === c || c,
        s = n.markers,
        h = void 0 === s || s,
        y = n.clipped,
        b = void 0 === y || y,
        k = (0, v.findNodeHandle)(u.root);
      return w.getBBox(k, {
        fill: f,
        stroke: l,
        markers: h,
        clipped: b
      });
    }, u.getCTM = function () {
      var t = (0, v.findNodeHandle)(u.root);
      return new M(w.getCTM(t));
    }, u.getScreenCTM = function () {
      var t = (0, v.findNodeHandle)(u.root);
      return new M(w.getScreenCTM(t));
    }, u.isPointInFill = function (t) {
      var n = (0, v.findNodeHandle)(u.root);
      return w.isPointInFill(n, t);
    }, u.isPointInStroke = function (t) {
      var n = (0, v.findNodeHandle)(u.root);
      return w.isPointInStroke(n, t);
    }, u.getTotalLength = function () {
      var t = (0, v.findNodeHandle)(u.root);
      return w.getTotalLength(t);
    }, u.getPointAtLength = function (t) {
      var n = (0, v.findNodeHandle)(u.root);
      return new S(w.getPointAtLength(n, {
        length: t
      }));
    }, (0, h.default)((0, n.default)(u)), u;
  }
  return k;
}(s.Component);
e.default = N, N.prototype.ownerSVGElement = x;
}
