/*!
 * module 142
 * deps: [25,26,33,36,38,35,41,49,32,3]
 */
export default function __module_142__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  s = r(d[3]),
  u = r(d[4]),
  l = r(d[5]);
function c() {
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
  v = (r(d[7]), r(d[8])),
  h = r(d[9]),
  p = function (p) {
    s(M, f);
    var y,
      _,
      L = (y = M, _ = c(), function () {
        var t,
          n = l(y);
        if (_) {
          var o = l(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return u(this, t);
      });
    function M(n) {
      return t(this, M), L.call(this, v.sharedSubscriber);
    }
    return n(M, [{
      key: "addListener",
      value: function (t, n, s) {
        return null != this._nativeModule && this._nativeModule.addListener(t), o(l(M.prototype), "addListener", this).call(this, t, n, s);
      }
    }, {
      key: "removeAllListeners",
      value: function (t) {
        h(t, 'eventType argument is required.');
        var n = this.listeners(t).length;
        null != this._nativeModule && this._nativeModule.removeListeners(n), o(l(M.prototype), "removeAllListeners", this).call(this, t);
      }
    }, {
      key: "removeSubscription",
      value: function (t) {
        null != this._nativeModule && this._nativeModule.removeListeners(1), o(l(M.prototype), "removeSubscription", this).call(this, t);
      }
    }]), M;
  }();
m.exports = p;

}
