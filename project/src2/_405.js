/*!
 * module 405
 * deps: [25,26,36,38,35,55,386]
 */
export default function __module_405__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  c = r(d[3]),
  o = r(d[4]);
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
var l,
  s = r(d[5]);
r(d[6]);
l = function (l) {
  u(v, l);
  var s,
    y,
    p = (s = v, y = f(), function () {
      var t,
        n = o(s);
      if (y) {
        var u = o(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return c(this, t);
    });
  function v() {
    return t(this, v), p.apply(this, arguments);
  }
  return n(v, [{
    key: "render",
    value: function () {
      return null;
    }
  }], [{
    key: "ignoreWarnings",
    value: function (t) {}
  }, {
    key: "install",
    value: function () {}
  }, {
    key: "uninstall",
    value: function () {}
  }]), v;
}(s.Component), m.exports = l;

}
