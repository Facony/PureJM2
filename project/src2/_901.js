/*!
 * module 901
 * deps: [1,155,156,556,157,159,162,902]
 */
export default function __module_901__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongNonPercentSizeCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6]));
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
var s = function (t) {
  (0, c.default)(v, t);
  var s,
    y,
    S = (s = v, y = p(), function () {
      var t,
        n = (0, f.default)(s);
      if (y) {
        var o = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function v() {
    return (0, n.default)(this, v), S.apply(this, arguments);
  }
  return (0, o.default)(v, [{
    key: "computeSize",
    value: function (t, n) {
      return '%' === n ? null : (0, u.default)((0, f.default)(v.prototype), "computeSize", this).call(this, t, n);
    }
  }]), v;
}(r(d[7]).LongSizeCSSPropertyValidator);
e.LongNonPercentSizeCSSPropertyValidator = s;
}
