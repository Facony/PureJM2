/*!
 * module 260
 * deps: [25,26,242]
 */
export default function __module_260__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  _ = function () {
    function _() {
      n(this, _);
    }
    return t(_, [{
      key: "start",
      value: function (n, t, o, _, u) {}
    }, {
      key: "stop",
      value: function () {
        this.__nativeId && o.API.stopAnimation(this.__nativeId);
      }
    }, {
      key: "__getNativeAnimationConfig",
      value: function () {
        throw new Error('This animation type cannot be offloaded to native');
      }
    }, {
      key: "__debouncedOnEnd",
      value: function (n) {
        var t = this.__onEnd;
        this.__onEnd = null, t && t(n);
      }
    }, {
      key: "__startNativeAnimation",
      value: function (n) {
        o.API.enableQueue(), n.__makeNative(), o.API.disableQueue(), this.__nativeId = o.generateNewAnimationId(), o.API.startAnimatingNode(this.__nativeId, n.__getNativeTag(), this.__getNativeAnimationConfig(), this.__debouncedOnEnd.bind(this));
      }
    }]), _;
  }();
m.exports = _;

}
