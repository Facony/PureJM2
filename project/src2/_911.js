/*!
 * module 911
 * deps: [1,155,156,157,159,162,912,913,890]
 */
export default function __module_911__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortCSSToReactNativeValidator = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = r(d[6]),
  s = t(r(d[7])),
  v = r(d[8]);
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = function (t) {
  (0, o.default)(S, t);
  var f,
    p,
    y = (f = S, p = h(), function () {
      var t,
        n = (0, c.default)(f);
      if (p) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function S() {
    return (0, n.default)(this, S), y.apply(this, arguments);
  }
  return (0, u.default)(S, [{
    key: "normalizeInlineCSSValue",
    value: function (t) {
      return new v.ShortMergeRequest((0, s.default)(this.propertyName, t));
    }
  }, {
    key: "normalizeNativeValue",
    value: function () {
      return null;
    }
  }]), S;
}(f.ShortCSSPropertyValidator);
e.ShortCSSToReactNativeValidator = p;
}
