/*!
 * module 2100
 * deps: [1,155,156,2]
 */
export default function __module_2100__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  s = r(d[3]),
  o = new (function () {
    function t() {
      (0, n.default)(this, t);
    }
    return (0, l.default)(t, [{
      key: "onKeyDownListener",
      value: function (t) {
        if (this.removeKeyDownListener(), "ios" === s.Platform.OS) {
          var n = new s.NativeEventEmitter(s.NativeModules.RNKeyEvent);
          this.listenerKeyDown = n.addListener('onKeyDown', t);
        } else this.listenerKeyDown = s.DeviceEventEmitter.addListener('onKeyDown', t);
      }
    }, {
      key: "removeKeyDownListener",
      value: function () {
        this.listenerKeyDown && (this.listenerKeyDown.remove(), this.listenerKeyDown = null);
      }
    }, {
      key: "onKeyUpListener",
      value: function (t) {
        if (this.removeKeyUpListener(), "ios" === s.Platform.OS) {
          var n = new s.NativeEventEmitter(s.NativeModules.RNKeyEvent);
          this.listenerKeyUp = n.addListener('onKeyUp', t);
        } else this.listenerKeyUp = s.DeviceEventEmitter.addListener('onKeyUp', t);
      }
    }, {
      key: "removeKeyUpListener",
      value: function () {
        this.listenerKeyUp && (this.listenerKeyUp.remove(), this.listenerKeyUp = null);
      }
    }, {
      key: "onKeyMultipleListener",
      value: function (t) {
        if (this.removeKeyMultipleListener(), "ios" === s.Platform.OS) {
          var n = new s.NativeEventEmitter(s.NativeModules.RNKeyEvent);
          this.listenerKeyMultiple = n.addListener('onKeyMultiple', t);
        } else this.listenerKeyMultiple = s.DeviceEventEmitter.addListener('onKeyMultiple', t);
      }
    }, {
      key: "removeKeyMultipleListener",
      value: function () {
        this.listenerKeyMultiple && (this.listenerKeyMultiple.remove(), this.listenerKeyMultiple = null);
      }
    }]), t;
  }())();
e.default = o;
}
