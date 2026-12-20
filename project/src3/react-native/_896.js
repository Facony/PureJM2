/*!
 * module 896
 * deps: [1,155,156,157,159,162,897]
 */
export default function __module_896__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5]));
function f() {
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
    y,
    v = (s = p, y = f(), function () {
      var t,
        n = (0, c.default)(s);
      if (y) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function p(t) {
    return (0, n.default)(this, p), v.call(this, t, !1);
  }
  return (0, o.default)(p, [{
    key: "normalizeInlineCSSValue",
    value: function (t) {
      return 'string' != typeof t ? t : this.normalizeRawInlineCSSValue(t);
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      return t;
    }
  }]), p;
}(r(d[6]).GenericCSSPropertyValidator);
e.LongCSSPropertyValidator = s;
}
