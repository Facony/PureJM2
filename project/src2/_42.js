/*!
 * module 42
 * deps: [25,26,36,38,35,43]
 */
export default function __module_42__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  c = r(d[2]),
  o = r(d[3]),
  u = r(d[4]);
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
var s = r(d[5]),
  l = function (l) {
    c(y, s);
    var v,
      h,
      p = (v = y, h = f(), function () {
        var t,
          n = u(v);
        if (h) {
          var c = u(this).constructor;
          t = Reflect.construct(n, arguments, c);
        } else t = n.apply(this, arguments);
        return o(this, t);
      });
    function y(n, c, o, u) {
      var f;
      return t(this, y), (f = p.call(this, c)).emitter = n, f.listener = o, f.context = u, f;
    }
    return n(y, [{
      key: "remove",
      value: function () {
        this.emitter.removeSubscription(this);
      }
    }]), y;
  }();
m.exports = l;

}
