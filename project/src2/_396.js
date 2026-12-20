/*!
 * module 396
 * deps: [8,25,36,38,35,318,142]
 */
export default function __module_396__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  u = t(r(d[2])),
  c = t(r(d[3])),
  f = t(r(d[4])),
  o = t(r(d[5]));
function l() {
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
  (0, u.default)(h, t);
  var o,
    s,
    p = (o = h, s = l(), function () {
      var t,
        n = (0, f.default)(o);
      if (s) {
        var u = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function h() {
    return (0, n.default)(this, h), p.apply(this, arguments);
  }
  return h;
}(r(d[6]));
m.exports = new s(o.default);

}
