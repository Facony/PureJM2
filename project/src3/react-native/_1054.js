/*!
 * module 1054
 * deps: [1,456,55,69,1055,1063,1064,1065,1066,1059]
 */
export default function __module_1054__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = t(r(d[2])),
  n = t(r(d[3])),
  f = t(r(d[4])),
  s = t(r(d[5])),
  o = t(r(d[6])),
  c = t(r(d[7])),
  p = t(r(d[8])),
  h = t(r(d[9]));
function b(t) {
  var n = t.onPress,
    h = t.testID,
    b = (0, l.default)(t, ["onPress", "testID"]),
    y = (0, f.default)(b),
    P = !1;
  return P = 'success' === y.type ? u.default.createElement(s.default, y) : 'loading' === y.type ? u.default.createElement(c.default, y) : u.default.createElement(p.default, y), u.default.createElement(o.default, {
    testID: h,
    onPress: n,
    style: y.containerStyle
  }, P);
}
var y = n.default.shape({
    width: n.default.number,
    height: n.default.number
  }),
  P = {
    source: n.default.object.isRequired,
    alt: n.default.string,
    altColor: n.default.string,
    height: n.default.oneOfType([n.default.string, n.default.number]),
    width: n.default.oneOfType([n.default.string, n.default.number]),
    style: n.default.oneOfType([n.default.object, n.default.array]),
    computeMaxWidth: n.default.func.isRequired,
    contentWidth: n.default.number,
    enableExperimentalPercentWidth: n.default.bool,
    initialDimensions: y,
    onPress: n.default.func,
    testID: n.default.string,
    objectFit: n.default.string,
    cachedNaturalDimensions: y
  };
b.propTypes = P, b.defaultProps = {
  enableExperimentalPercentWidth: !1,
  computeMaxWidth: function (t) {
    return t;
  },
  imagesInitialDimensions: h.default,
  style: {}
};
var v = b;
e.default = v;
}
