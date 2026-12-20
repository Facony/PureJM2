/*!
 * module 903
 * deps: [1,155,156,556,157,159,162,892,902]
 */
export default function __module_903__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongFontSizeCSSValidator = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = r(d[7]);
function p() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var S = function (t) {
  (0, l.default)(z, t);
  var S,
    h,
    v = (S = z, h = p(), function () {
      var t,
        o = (0, f.default)(S);
      if (h) {
        var n = (0, f.default)(this).constructor;
        t = Reflect.construct(o, arguments, n);
      } else t = o.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function z() {
    return (0, o.default)(this, z), v.apply(this, arguments);
  }
  return (0, n.default)(z, [{
    key: "computeSize",
    value: function (t, o) {
      return '%' === o ? this.computeEmSize(t / 100) : (0, u.default)((0, f.default)(z.prototype), "computeSize", this).call(this, t, o);
    }
  }, {
    key: "normalizeRawInlineCSSValue",
    value: function (t) {
      return (0, s.lookupRecord)(this.config.absoluteFontSizesPixelMap, t) ? this.config.absoluteFontSizesPixelMap[t] : (0, s.lookupRecord)(this.config.relativeFontSizesCoefficientMap, t) ? this.computeEmSize(this.config.relativeFontSizesCoefficientMap[t]) : (0, u.default)((0, f.default)(z.prototype), "normalizeRawInlineCSSValue", this).call(this, t);
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      return this.normalizeInlineCSSValue(t);
    }
  }]), z;
}(r(d[8]).LongSizeCSSPropertyValidator);
e.LongFontSizeCSSValidator = S;
}
