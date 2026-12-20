/*!
 * module 1055
 * deps: [1,55,2,1056,1058,1059,1060,1062]
 */
export default function __module_1055__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var t = n.alt,
    o = n.altColor,
    s = n.source,
    D = n.contentWidth,
    v = n.computeMaxWidth,
    S = n.objectFit,
    p = n.initialDimensions,
    y = void 0 === p ? c.default : p,
    E = h(n),
    W = E.naturalDimensions,
    M = E.specifiedDimensions,
    _ = E.flatStyle,
    b = E.onError,
    j = E.error,
    I = (0, u.default)({
      flatStyle: _,
      naturalDimensions: W,
      specifiedDimensions: M,
      computeMaxWidth: v,
      contentWidth: D
    }),
    N = (0, f.default)({
      concreteDimensions: I,
      source: s
    });
  return (0, l.getIMGState)({
    error: j,
    alt: t,
    altColor: o,
    concreteDimensions: I,
    containerStyle: _,
    initialDimensions: y,
    objectFit: S,
    onError: b,
    source: N
  });
};
var t = r(d[1]),
  o = r(d[2]),
  s = n(r(d[3])),
  u = n(r(d[4])),
  c = n(r(d[5])),
  l = r(d[6]),
  f = n(r(d[7]));
function h(n) {
  var u = n.source,
    c = n.cachedNaturalDimensions,
    l = (0, s.default)(n),
    f = l.error,
    h = l.flatStyle,
    D = l.naturalDimensions,
    v = l.specifiedDimensions,
    S = l.onError,
    p = l.onNaturalDimensions,
    y = !!c;
  return (0, t.useEffect)(function () {
    var n,
      t,
      s,
      c = !1;
    if (u.uri && !y) return (n = {
      uri: u.uri,
      headers: u.headers
    }, t = n.uri, s = n.headers, new Promise(function (n, u) {
      var c = function (t, o) {
        return n({
          width: t,
          height: o
        });
      };
      s ? o.Image.getSizeWithHeaders(t, s, c, u) : o.Image.getSize(t, c, u);
    })).then(function (n) {
      return !c && p(n);
    }).catch(function (n) {
      return !c && S(n || {});
    }), function () {
      c = !0;
    };
  }, [u.uri, u.headers, p, S, y]), {
    specifiedDimensions: v,
    flatStyle: h,
    naturalDimensions: D,
    error: f,
    onError: S,
    onNaturalDimensions: p
  };
}
}
