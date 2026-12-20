/*!
 * module 906
 * deps: [1,155,156,556,157,159,162,907]
 */
export default function __module_906__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongBorderStyleCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6]));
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
var p = /\s+/,
  y = function (t) {
    (0, o.default)(h, t);
    var y,
      v,
      S = (y = h, v = s(), function () {
        var t,
          n = (0, f.default)(y);
        if (v) {
          var u = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function h() {
      return (0, n.default)(this, h), S.apply(this, arguments);
    }
    return (0, u.default)(h, [{
      key: "normalizeRawInlineCSSValue",
      value: function (t) {
        var n = this.pickFirst(t);
        return n ? (0, l.default)((0, f.default)(h.prototype), "normalizeRawInlineCSSValue", this).call(this, n) : null;
      }
    }, {
      key: "normalizeNativeValue",
      value: function (t) {
        return this.pickFirst(t);
      }
    }, {
      key: "pickFirst",
      value: function (t) {
        return t.split(p)[0] || null;
      }
    }]), h;
  }(r(d[7]).LongEnumerationCSSPropertyValidator);
e.LongBorderStyleCSSPropertyValidator = y;
}
