/*!
 * module 1060
 * deps: [1,1061]
 */
export default function __module_1060__(g,r,i,a,m,e,d) {
var o = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getIMGState = function (o) {
  var n = o.error,
    l = o.alt,
    s = o.altColor,
    c = o.source,
    u = o.containerStyle,
    y = o.concreteDimensions,
    f = o.initialDimensions,
    S = o.objectFit,
    p = o.onError;
  if (n) return {
    type: 'error',
    alt: l,
    altColor: s,
    source: c,
    error: n,
    containerStyle: u,
    dimensions: null != y ? y : f
  };
  if (null != y) return {
    type: 'success',
    alt: l,
    altColor: s,
    source: c,
    onError: p,
    containerStyle: u,
    imageStyle: (0, t.default)(u, S),
    dimensions: y
  };
  return {
    type: 'loading',
    alt: l,
    altColor: s,
    source: c,
    containerStyle: u,
    dimensions: f
  };
};
var t = o(r(d[1]));

}
