/*!
 * module 908
 * deps: [1,155,156,157,159,162,909]
 */
export default function __module_908__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongColorCSSPropertyValidator = void 0;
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
var s = /^(rgb|rgba|hsl|hsla)\([\d,%. ]+\)|[#]?\w+$/,
  p = function (t) {
    (0, u.default)(h, t);
    var p,
      y,
      v = (p = h, y = f(), function () {
        var t,
          n = (0, c.default)(p);
        if (y) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function h() {
      return (0, n.default)(this, h), v.apply(this, arguments);
    }
    return (0, o.default)(h, [{
      key: "normalizeRawInlineCSSValue",
      value: function (t) {
        return t.match(s) ? t : null;
      }
    }]), h;
  }(r(d[6]).LongForgivingCSSPropertyValidator);
e.LongColorCSSPropertyValidator = p;
}
