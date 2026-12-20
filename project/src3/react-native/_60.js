/*!
 * module 60
 * deps: [25,26,61]
 */
export default function __module_60__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  o = function () {
    function o() {
      t(this, o);
    }
    return n(o, null, [{
      key: "get",
      value: function () {
        return u.get('window').scale;
      }
    }, {
      key: "getFontScale",
      value: function () {
        return u.get('window').fontScale || o.get();
      }
    }, {
      key: "getPixelSizeForLayoutSize",
      value: function (t) {
        return Math.round(t * o.get());
      }
    }, {
      key: "roundToNearestPixel",
      value: function (t) {
        var n = o.get();
        return Math.round(t * n) / n;
      }
    }, {
      key: "startDetecting",
      value: function () {}
    }]), o;
  }();
m.exports = o;

}
