/*!
 * module 909
 * deps: [1,155,156,157,159,162,896]
 */
export default function __module_909__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongForgivingCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5]));
function c() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var s = function (t) {
  (0, u.default)(y, t);
  var s,
    p,
    v = (s = y, p = c(), function () {
      var t,
        n = (0, l.default)(s);
      if (p) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function y() {
    return (0, n.default)(this, y), v.apply(this, arguments);
  }
  return (0, o.default)(y, [{
    key: "normalizeRawInlineCSSValue",
    value: function (t) {
      return t;
    }
  }]), y;
}(r(d[6]).LongCSSPropertyValidator);
e.LongForgivingCSSPropertyValidator = s;
}
