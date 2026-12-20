/*!
 * module 61
 * deps: [8,25,26,41,32,62,3]
 */
export default function __module_61__(g,r,i,a,m,e,d) {
var n,
  t = r(d[0]),
  s = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  c = t(r(d[4])),
  u = t(r(d[5])),
  f = t(r(d[6])),
  v = new l.default(),
  h = !1,
  w = function () {
    function t() {
      (0, s.default)(this, t);
    }
    return (0, o.default)(t, null, [{
      key: "get",
      value: function (t) {
        return (0, f.default)(n[t], 'No dimension set for key ' + t), n[t];
      }
    }, {
      key: "set",
      value: function (t) {
        var s = t.screen,
          o = t.window,
          l = t.windowPhysicalPixels;
        l && (o = {
          width: l.width / l.scale,
          height: l.height / l.scale,
          scale: l.scale,
          fontScale: l.fontScale
        });
        var c = t.screenPhysicalPixels;
        c ? s = {
          width: c.width / c.scale,
          height: c.height / c.scale,
          scale: c.scale,
          fontScale: c.fontScale
        } : null == s && (s = o), n = {
          window: o,
          screen: s
        }, h ? v.emit('change', n) : h = !0;
      }
    }, {
      key: "addEventListener",
      value: function (n, t) {
        (0, f.default)('change' === n, 'Trying to subscribe to unknown event: "%s"', n), v.addListener(n, t);
      }
    }, {
      key: "removeEventListener",
      value: function (n, t) {
        (0, f.default)('change' === n, 'Trying to remove listener for unknown event: "%s"', n), v.removeListener(n, t);
      }
    }]), t;
  }(),
  y = g.nativeExtensions && g.nativeExtensions.DeviceInfo && g.nativeExtensions.DeviceInfo.Dimensions;
y || (c.default.addListener('didUpdateDimensions', function (n) {
  w.set(n);
}), y = u.default.getConstants().Dimensions), w.set(y), m.exports = w;

}
