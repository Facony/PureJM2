/*!
 * module 150
 * deps: [25,26,36,38,35,134,3]
 */
export default function __module_150__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  c = r(d[3]),
  o = r(d[4]);
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var l = r(d[5]),
  f = r(d[6]),
  h = function (h) {
    u(R, l);
    var p,
      v,
      y = (p = R, v = s(), function () {
        var t,
          n = o(p);
        if (v) {
          var u = o(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function R(n, u, c) {
      var o;
      return t(this, R), f(null != n && null != u, 'Failed to construct `File`: Must pass both `parts` and `name` arguments.'), (o = y.call(this, n, c)).data.name = u, o;
    }
    return n(R, [{
      key: "name",
      get: function () {
        return f(null != this.data.name, 'Files must have a name set.'), this.data.name;
      }
    }, {
      key: "lastModified",
      get: function () {
        return this.data.lastModified || 0;
      }
    }]), R;
  }();
m.exports = h;

}
