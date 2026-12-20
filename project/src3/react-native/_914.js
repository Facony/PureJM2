/*!
 * module 914
 * deps: [1,58,155,156,157,159,162,890,913,912]
 */
export default function __module_914__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortFlexCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = r(d[7]),
  p = t(r(d[8]));
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = function (t) {
  (0, l.default)(R, t);
  var h,
    v,
    S = (h = R, v = y(), function () {
      var t,
        n = (0, c.default)(h);
      if (v) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function R(t) {
    return (0, o.default)(this, R), S.call(this, (0, n.default)({}, t, {
      propertyName: 'flex'
    }));
  }
  return (0, u.default)(R, [{
    key: "normalizeInlineCSSValue",
    value: function (t) {
      return new s.ShortMergeRequest((0, p.default)(this.propertyName, t));
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      return t;
    }
  }]), R;
}(r(d[9]).ShortCSSPropertyValidator);
e.ShortFlexCSSPropertyValidator = h;
}
