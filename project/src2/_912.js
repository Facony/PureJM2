/*!
 * module 912
 * deps: [1,155,157,159,162,897]
 */
export default function __module_912__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  c = t(r(d[4]));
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
var l = function (t) {
  (0, o.default)(y, t);
  var l,
    s,
    p = (l = y, s = f(), function () {
      var t,
        n = (0, c.default)(l);
      if (s) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function y(t) {
    return (0, n.default)(this, y), p.call(this, t, !0);
  }
  return y;
}(r(d[5]).GenericCSSPropertyValidator);
e.ShortCSSPropertyValidator = l;
}
