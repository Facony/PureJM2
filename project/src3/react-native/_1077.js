/*!
 * module 1077
 * deps: [1,58,55,2]
 */
export default function __module_1077__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = t.style,
    c = t.counterRenderer,
    s = t.counterIndex,
    p = t.markerTextStyle,
    y = t.markerTextWidth,
    b = t.enableMarkerClipping,
    k = 'number' == typeof y ? [p, {
      width: y
    }] : p;
  return n.default.createElement(u.View, {
    style: o
  }, n.default.createElement(u.Text, (0, l.default)({}, b ? f : null, {
    testID: "marker-box",
    style: k
  }), c.renderMarker(s)));
};
var l = t(r(d[1])),
  n = t(r(d[2])),
  u = r(d[3]),
  f = {
    numberOfLines: 1,
    ellipsizeMode: 'clip'
  };

}
