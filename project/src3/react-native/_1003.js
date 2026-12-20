/*!
 * module 1003
 * deps: [1,58,1004,1005]
 */
export default function __module_1003__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c,
    u = Object.create(o);
  return u.specs = n, u.formatter = t, u;
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  c = {
    suffix: r(d[3]).DEFAULT_SUFFIX,
    prefix: null,
    reversedMarker: !1,
    reversedCounter: !1,
    fallback: {
      renderCounter: function (t) {
        return t.toString();
      },
      maxCounterLenInRange: function (t, n) {
        return Math.max(this.renderCounter(t).length, this.renderCounter(n).length);
      }
    },
    negative: null,
    range: {
      min: -1 / 0,
      max: 1 / 0
    },
    padding: null
  },
  o = {
    maxLengthInRange: function (t, n) {
      for (var c = 0, o = Math.max(0, t); o <= n; o++) {
        var f = this.formatter(o);
        c = Math.max((0, u.default)(f), c);
      }
      return c;
    },
    withSpecs: function (t) {
      var u = Object.create(this);
      return u.specs = (0, n.default)({}, this.specs, t), u;
    },
    withMaxLengthInRange: function (t) {
      var n = Object.create(this);
      return n.maxLengthInRange = t, n;
    }
  };
}
