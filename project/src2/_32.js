/*!
 * module 32
 * deps: [25,26,33,36,38,35,41,44]
 */
export default function __module_32__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  u = r(d[4]),
  s = r(d[5]);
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
var f = r(d[6]),
  p = r(d[7]),
  v = function (v) {
    c(R, f);
    var h,
      y,
      b = (h = R, y = l(), function () {
        var t,
          n = s(h);
        if (y) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return u(this, t);
      });
    function R() {
      var n;
      t(this, R);
      var o = new p();
      return (n = b.call(this, o)).sharedSubscriber = o, n;
    }
    return n(R, [{
      key: "addListener",
      value: function (t, n, c) {
        return o(s(R.prototype), "addListener", this).call(this, t, n, c);
      }
    }, {
      key: "removeAllListeners",
      value: function (t) {
        o(s(R.prototype), "removeAllListeners", this).call(this, t);
      }
    }, {
      key: "removeSubscription",
      value: function (t) {
        t.emitter !== this ? t.emitter.removeSubscription(t) : o(s(R.prototype), "removeSubscription", this).call(this, t);
      }
    }]), R;
  }();
m.exports = new v();

}
