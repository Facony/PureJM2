/*!
 * module 1056
 * deps: [1,459,55,2,1057]
 */
export default function __module_1056__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = t.source,
    h = t.contentWidth,
    s = t.enableExperimentalPercentWidth,
    f = t.width,
    b = t.height,
    p = t.style,
    W = t.cachedNaturalDimensions,
    y = (0, l.useState)(W || null),
    v = (0, n.default)(y, 2),
    P = v[0],
    S = v[1],
    w = (0, l.useMemo)(function () {
      return u.StyleSheet.flatten(p) || {};
    }, [p]),
    D = W || {},
    E = D.width,
    N = D.height,
    _ = (0, l.useMemo)(function () {
      return c({
        contentWidth: h,
        enableExperimentalPercentWidth: s,
        width: f,
        height: b,
        flatStyle: w
      });
    }, [h, s, w, b, f]),
    x = (0, l.useState)(null),
    M = (0, n.default)(x, 2),
    F = M[0],
    j = M[1];
  return (0, l.useEffect)(function () {
    S(null != E && null != N ? {
      width: E,
      height: N
    } : null), j(null);
  }, [N, E, o.uri]), {
    onNaturalDimensions: S,
    onError: j,
    naturalDimensions: P,
    specifiedDimensions: _,
    flatStyle: w,
    error: F
  };
};
var n = t(r(d[1])),
  l = r(d[2]),
  u = r(d[3]),
  o = t(r(d[4]));
function h(t, n) {
  var l = n.containerDimension || null,
    u = n.enablePercentWidth || !1;
  return null === t || void 0 === t || Number.isNaN(t) ? null : 'number' == typeof t ? t : -1 !== t.search('%') && u && 'number' == typeof l ? parseFloat(t) * l / 100 : t.trim().match(/^[\d.]+$/) ? parseFloat(t) : null;
}
function c(t) {
  var n = t.width,
    l = t.height,
    u = t.contentWidth,
    c = t.flatStyle,
    s = {
      enablePercentWidth: t.enableExperimentalPercentWidth,
      containerDimension: u
    },
    f = {
      enablePercentWidth: !1
    },
    b = h(n, s),
    p = h(l, f),
    W = h(c.width, s),
    y = h(c.height, f);
  return (0, o.default)(null != W ? W : b, null != y ? y : p, c.aspectRatio);
}
}
