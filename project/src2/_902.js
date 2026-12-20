/*!
 * module 902
 * deps: [1,155,156,157,159,162,896]
 */
export default function __module_902__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongSizeCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5]));
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var f = function (t) {
  (0, o.default)(h, t);
  var f,
    p,
    v = (f = h, p = s(), function () {
      var t,
        n = (0, l.default)(f);
      if (p) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function h() {
    return (0, n.default)(this, h), v.apply(this, arguments);
  }
  return (0, u.default)(h, [{
    key: "computeSize",
    value: function (t, n) {
      switch (n) {
        case '%':
          return t + "%";
        case 'px':
          return t;
        case 'cm':
        case 'in':
        case 'mm':
        case 'pc':
        case 'pt':
          return t * this.config.absoluteLengthUnitsMultiplicators[n];
        case 'em':
          return this.computeEmSize(t);
        case 'ex':
          return this.computeEmSize(.63 * t);
        case 'rem':
          return this.config.rootFontSize * t;
      }
      return null;
    }
  }, {
    key: "computeEmSize",
    value: function (t) {
      return this.config.rootFontSize * t;
    }
  }, {
    key: "splitValueAndUnit",
    value: function (t) {
      var n = /^(\d*\.?\d*)\s*(cm|mm|in|px|pt|pc|em|ex|ch|rem|vw|vh|vmin|vmax|%)$/g.exec(t);
      return null === n ? null : [Number(n[1]), n[2]];
    }
  }, {
    key: "normalizeRawInlineCSSValue",
    value: function (t) {
      if ('0' === t) return 0;
      if ('auto' === t) return t;
      var n = this.splitValueAndUnit(t);
      return n ? this.computeSize(n[0], n[1]) : null;
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      return this.normalizeInlineCSSValue(t);
    }
  }]), h;
}(r(d[6]).LongCSSPropertyValidator);
e.LongSizeCSSPropertyValidator = f;
}
