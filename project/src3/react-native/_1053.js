/*!
 * module 1053
 * deps: [1,55,1054,997,1046,990,1068]
 */
export default function __module_1053__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useIMGElementProps = h, e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  s = r(d[3]),
  o = t(r(d[4])),
  u = r(d[5]),
  c = t(r(d[6]));
function h(t) {
  var n = t.style,
    l = t.tnode,
    h = t.onPress,
    b = (0, c.default)(),
    f = (0, u.useRendererProps)('img'),
    p = f.initialDimensions,
    v = f.enableExperimentalPercentWidth,
    P = (0, s.useComputeMaxWidthForTag)('img'),
    x = l.attributes.src || '';
  return {
    contentWidth: b,
    computeMaxWidth: P,
    enableExperimentalPercentWidth: v,
    initialDimensions: p,
    onPress: h,
    alt: l.attributes.alt,
    testID: 'img',
    altColor: l.styles.nativeTextFlow.color,
    source: {
      uri: (0, o.default)(x)
    },
    style: n,
    width: l.attributes.width,
    height: l.attributes.height,
    objectFit: l.styles.webBlockRet.objectFit
  };
}
var b = function (t) {
  return n.default.createElement(l.default, h(t));
};
e.default = b;
}
