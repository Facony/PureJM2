/*!
 * module 900
 * deps: [1,155,156,556,157,159,162,892,901]
 */
export default function __module_900__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongBorderWidthCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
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
var h = function (t) {
  (0, u.default)(v, t);
  var h,
    y,
    S = (h = v, y = p(), function () {
      var t,
        n = (0, f.default)(h);
      if (y) {
        var o = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function v() {
    return (0, n.default)(this, v), S.apply(this, arguments);
  }
  return (0, o.default)(v, [{
    key: "normalizeRawInlineCSSValue",
    value: function (t) {
      return (0, s.lookupRecord)(this.config.absoluteBorderWidthsPixelMap, t) ? this.config.absoluteBorderWidthsPixelMap[t] : (0, l.default)((0, f.default)(v.prototype), "normalizeRawInlineCSSValue", this).call(this, t);
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      return this.normalizeInlineCSSValue(t);
    }
  }]), v;
}(r(d[8]).LongNonPercentSizeCSSPropertyValidator);
e.LongBorderWidthCSSPropertyValidator = h;
}
