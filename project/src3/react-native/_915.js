/*!
 * module 915
 * deps: [1,155,156,157,159,162,896,913]
 */
export default function __module_915__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongCSSToReactNativeValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = r(d[6]),
  s = t(r(d[7]));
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
var v = function (t) {
  (0, u.default)(h, t);
  var f,
    v,
    y = (f = h, v = p(), function () {
      var t,
        n = (0, c.default)(f);
      if (v) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function h() {
    return (0, n.default)(this, h), y.apply(this, arguments);
  }
  return (0, o.default)(h, [{
    key: "normalizeRawInlineCSSValue",
    value: function (t) {
      var n = (0, s.default)(this.propertyName, t);
      return n ? n[this.propertyName] : null;
    }
  }]), h;
}(f.LongCSSPropertyValidator);
e.LongCSSToReactNativeValidator = v;
}
