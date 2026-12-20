/*!
 * module 1075
 * deps: [1,55,2]
 */
export default function __module_1075__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var s = t.counterRenderer,
    f = t.index,
    x = t.startIndex,
    c = t.rtlLineReversed,
    k = t.rtlMarkerReversed,
    p = t.markerTextStyle,
    u = t.markerBoxStyle,
    y = t.maxNumOfCodepoints,
    v = t.markerTextWidth,
    R = t.style,
    S = t.renderMarker,
    h = t.enableMarkerClipping,
    M = t.children;
  return l.default.createElement(n.View, {
    testID: "marked-list-item",
    style: [c ? o.lineRtl : o.lineLtr, R],
    key: f
  }, S({
    counterRenderer: s,
    rtlMarkerReversed: 'boolean' != typeof k || k,
    counterIndex: f + x,
    maxNumOfCodepoints: y,
    style: u,
    markerTextStyle: p,
    markerTextWidth: v,
    enableMarkerClipping: h
  }), M);
};
var l = t(r(d[1])),
  n = r(d[2]);
var o = n.StyleSheet.create({
  lineLtr: {
    flexWrap: 'nowrap',
    alignSelf: 'stretch',
    flexDirection: 'row'
  },
  lineRtl: {
    flexWrap: 'nowrap',
    alignSelf: 'stretch',
    flexDirection: 'row-reverse'
  }
});

}
