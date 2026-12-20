/*!
 * module 904
 * deps: [1,155,156,157,159,162,896]
 */
export default function __module_904__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongAspectRatioPropertyValidator = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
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
var s = /^(\d+)\/(\d+)$/,
  p = function (t) {
    (0, o.default)(R, t);
    var p,
      v,
      y = (p = R, v = f(), function () {
        var t,
          n = (0, c.default)(p);
        if (v) {
          var u = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function R() {
      return (0, n.default)(this, R), y.apply(this, arguments);
    }
    return (0, u.default)(R, [{
      key: "normalizeRawInlineCSSValue",
      value: function (t) {
        var n = s.exec(t);
        if (n) {
          var u = Number(n[1]) / Number(n[2]);
          return Number.isFinite(u) ? u : null;
        }
        var o = Number(t);
        return Number.isNaN(o) ? null : o;
      }
    }, {
      key: "normalizeNativeValue",
      value: function (t) {
        return 'string' != typeof t ? t : this.normalizeRawInlineCSSValue(t);
      }
    }]), R;
  }(r(d[6]).LongCSSPropertyValidator);
e.LongAspectRatioPropertyValidator = p;
}
