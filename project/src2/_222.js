/*!
 * module 222
 * deps: [8,25,26,223,49,142]
 */
export default function __module_222__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  v = t(r(d[2])),
  _ = t(r(d[3])),
  s = (r(d[4]), r(d[5])),
  o = function () {
    function t() {
      (0, n.default)(this, t), this.__nativeTVNavigationEventListener = null, this.__nativeTVNavigationEventEmitter = null;
    }
    return (0, v.default)(t, [{
      key: "enable",
      value: function (t, n) {
        this.__nativeTVNavigationEventEmitter = new s(_.default), this.__nativeTVNavigationEventListener = this.__nativeTVNavigationEventEmitter.addListener('onHWKeyEvent', function (v) {
          n && n(t, v);
        });
      }
    }, {
      key: "disable",
      value: function () {
        this.__nativeTVNavigationEventListener && (this.__nativeTVNavigationEventListener.remove(), delete this.__nativeTVNavigationEventListener), this.__nativeTVNavigationEventEmitter && delete this.__nativeTVNavigationEventEmitter;
      }
    }]), t;
  }();
m.exports = o;

}
