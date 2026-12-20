/*!
 * module 907
 * deps: [1,155,156,157,159,162,896]
 */
export default function __module_907__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongEnumerationCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5]));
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
  (0, u.default)(p, t);
  var s,
    v,
    y = (s = p, v = c(), function () {
      var t,
        n = (0, f.default)(s);
      if (v) {
        var o = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function p(t, o) {
    var u;
    return (0, n.default)(this, p), (u = y.call(this, t)).allowedList = o, u;
  }
  return (0, o.default)(p, [{
    key: "normalizeRawInlineCSSValue",
    value: function (t) {
      return -1 !== this.allowedList.indexOf(t) ? t : null;
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      return this.normalizeInlineCSSValue(t);
    }
  }]), p;
}(r(d[6]).LongCSSPropertyValidator);
e.LongEnumerationCSSPropertyValidator = s;
}
