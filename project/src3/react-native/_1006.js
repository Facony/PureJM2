/*!
 * module 1006
 * deps: [1,58,1004,1007,1008]
 */
export default function __module_1006__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = c;
var t = n(r(d[1])),
  f = n(r(d[2])),
  u = n(r(d[3])),
  s = n(r(d[4])),
  h = {
    reverseCounter: !1,
    reversePrefix: !0,
    reverseSuffix: !0
  },
  x = {
    getAbsoluteMaxLenInRange: function (n, t, f) {
      var s,
        h = this.engine.specs,
        x = h.range,
        c = Math.max(n, x.min),
        o = Math.min(t, x.max),
        l = Math.max(this.engine.maxLengthInRange(f ? Math.abs(o) : c, f ? Math.abs(c) : o) + (f && h.negative ? (0, u.default)(h.negative.prefix) + (0, u.default)(h.negative.suffix) : 0), (null === (s = null === h || void 0 === h ? void 0 : h.padding) || void 0 === s ? void 0 : s.length) || 0),
        p = c > n ? h.fallback.maxCounterLenInRange(n, c - 1) : 0,
        v = o < t ? h.fallback.maxCounterLenInRange(o + 1, t) : 0;
      return Math.max(p, l, v);
    },
    maxCounterLenInRange: function (n, t) {
      return t < n ? 0 : n >= 0 ? this.getAbsoluteMaxLenInRange(n, t, !1) : t <= 0 ? this.getAbsoluteMaxLenInRange(n, t, !0) : Math.max(this.getAbsoluteMaxLenInRange(n, -1, !0), this.getAbsoluteMaxLenInRange(0, t, !1));
    },
    maxMarkerLenInRange: function (n, t) {
      return t < n ? 0 : this.maxCounterLenInRange(n, t) + (0, u.default)(this.engine.specs.suffix) + (0, u.default)(this.engine.specs.prefix);
    },
    renderCounter: function (n) {
      var t,
        h = this.engine.formatter,
        x = this.engine.specs,
        c = x.negative;
      if (n < x.range.min || n > x.range.max) return x.fallback.renderCounter(n);
      var o = c && n < 0 ? (0, u.default)(c.prefix) + (0, u.default)(c.suffix) : 0;
      if (void 0 === (t = h(Math.sign(n) * n))) return x.fallback.renderCounter(n);
      if (x.padding) {
        var l = (0, f.default)(t) + o;
        if (l < x.padding.length) {
          var p = x.padding.char.repeat(x.padding.length - l);
          t = x.padding.right ? t + p : p + t;
        }
      }
      return n < 0 && c && (t = c.prefix + t + c.suffix), x.reversedCounter ? (0, s.default)(t) : t;
    },
    renderMarker: function (n) {
      var t = this.engine.specs,
        f = [t.prefix || '', this.renderCounter(n), t.suffix || ''];
      return t.reversedMarker ? f.reverse().join('') : f.join('');
    },
    renderPrefix: function () {
      return this.engine.specs.prefix || '';
    },
    renderSuffix: function () {
      return this.engine.specs.suffix || '';
    },
    withFallback: function (n) {
      return c(this.engine.withSpecs({
        fallback: n
      }));
    },
    withRange: function (n, t, f) {
      var u = c(this.engine.withSpecs({
        range: {
          min: n,
          max: t
        }
      }));
      return f ? u.withFallback(f) : u;
    },
    withNegative: function (n) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : '';
      return c(this.engine.withSpecs({
        negative: {
          prefix: n,
          suffix: t
        }
      }));
    },
    withPadLeft: function (n, t) {
      return c(this.engine.withSpecs({
        padding: {
          right: !1,
          char: t,
          length: n
        }
      }));
    },
    withPadRight: function (n, t) {
      return c(this.engine.withSpecs({
        padding: {
          right: !0,
          char: t,
          length: n
        }
      }));
    },
    withSuffix: function (n) {
      return c(this.engine.withSpecs({
        suffix: n
      }));
    },
    withPrefix: function (n) {
      return c(this.engine.withSpecs({
        prefix: n
      }));
    },
    withRtl: function (n) {
      var f = (0, t.default)({}, h, n),
        u = this.engine.specs;
      return c(this.engine.withSpecs({
        reversedMarker: !0,
        reversedCounter: f.reverseCounter,
        suffix: f.reverseSuffix && u.suffix ? (0, s.default)(u.suffix) : u.suffix,
        prefix: f.reversePrefix && u.prefix ? (0, s.default)(u.prefix) : u.prefix
      }));
    },
    withMaxLengthComputer: function (n) {
      var t = this;
      return c(this.engine.withMaxLengthInRange(function (f, u) {
        return n(f, u, t.engine.maxLengthInRange.bind(t.engine));
      }));
    }
  };
function c(n) {
  var t = Object.create(x);
  return t.engine = n, Object.freeze(t);
}
}
