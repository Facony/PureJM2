/*!
 * module 324
 * deps: [25,26,36,38,35,55,59,83]
 */
export default function __module_324__(g,r,i,a,m,e,d) {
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
  l = r(d[6]),
  p = function (l) {
    c(R, l);
    var p,
      y,
      v = (p = R, y = f(), function () {
        var t,
          n = u(p);
        if (y) {
          var c = u(this).constructor;
          t = Reflect.construct(n, arguments, c);
        } else t = n.apply(this, arguments);
        return o(this, t);
      });
    function R() {
      return t(this, R), v.apply(this, arguments);
    }
    return n(R, [{
      key: "render",
      value: function () {
        var t = r(d[7]);
        return s.createElement(t, {
          style: [h.unimplementedView, this.props.style]
        }, this.props.children);
      }
    }]), R;
  }(s.Component),
  h = l.create({
    unimplementedView: {}
  });
m.exports = p;

}
