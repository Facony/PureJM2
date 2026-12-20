/*!
 * module 1416
 * deps: [1,1059,1060,1058,1056,1062]
 */
export default function __module_1416__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var u = t.alt,
    f = t.altColor,
    D = t.source,
    p = t.contentWidth,
    v = t.computeMaxWidth,
    h = t.objectFit,
    y = t.initialDimensions,
    M = void 0 === y ? n.default : y,
    S = (0, s.default)(t),
    W = S.naturalDimensions,
    _ = S.specifiedDimensions,
    b = S.flatStyle,
    j = S.error,
    x = S.onError,
    C = (0, l.default)({
      flatStyle: b,
      naturalDimensions: W,
      specifiedDimensions: _,
      computeMaxWidth: v,
      contentWidth: p
    }),
    E = (0, c.default)({
      concreteDimensions: C,
      source: D
    });
  return (0, o.getIMGState)({
    error: j,
    concreteDimensions: C,
    containerStyle: b,
    initialDimensions: M,
    objectFit: h,
    onError: x,
    source: E,
    alt: u,
    altColor: f
  });
};
var n = t(r(d[1])),
  o = r(d[2]),
  l = t(r(d[3])),
  s = t(r(d[4])),
  c = t(r(d[5]));
}
