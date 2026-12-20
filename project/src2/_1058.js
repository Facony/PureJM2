/*!
 * module 1058
 * deps: [55]
 */
export default function __module_1058__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (h) {
  var n = h.flatStyle,
    o = h.naturalDimensions,
    l = h.specifiedDimensions,
    f = h.computeMaxWidth,
    w = h.contentWidth;
  return (0, t.useMemo)(function () {
    return u({
      flattenStyles: n,
      computeMaxWidth: f,
      contentWidth: w,
      naturalWidth: null == o ? void 0 : o.width,
      naturalHeight: null == o ? void 0 : o.height,
      specifiedWidth: l.width,
      specifiedHeight: l.height
    });
  }, [f, w, n, o, l.height, l.width]);
};
var t = r(d[0]);
function h(t, n) {
  var o = n.width / n.height;
  return n.width < t.width ? h(t, {
    width: t.width,
    height: t.width / o
  }) : n.height < t.height ? h(t, {
    height: t.height,
    width: t.height * o
  }) : n;
}
function n(t, h) {
  var o = h.width / h.height;
  return h.width > t.width ? n(t, {
    width: t.width,
    height: t.width / o
  }) : h.height > t.height ? n(t, {
    height: t.height,
    width: t.height * o
  }) : h;
}
function o(t, o) {
  var u = t.minBox;
  return n(t.maxBox, h(u, o));
}
function u(t) {
  var h,
    n,
    u,
    l,
    f,
    w = t.computeMaxWidth,
    c = t.contentWidth,
    p = t.flattenStyles,
    x = t.naturalWidth,
    s = t.naturalHeight,
    v = t.specifiedWidth,
    W = t.specifiedHeight,
    y = (n = (h = p).marginHorizontal, u = h.leftMargin, l = h.rightMargin, f = h.margin, (u || n || f || 0) + (l || n || f || 0)),
    M = p.maxWidth,
    H = void 0 === M ? 1 / 0 : M,
    b = p.maxHeight,
    B = void 0 === b ? 1 / 0 : b,
    _ = p.minWidth,
    S = void 0 === _ ? 0 : _,
    D = p.minHeight,
    j = void 0 === D ? 0 : D,
    z = 'number' == typeof c ? w(c) : 1 / 0,
    O = {
      width: S,
      height: j
    },
    P = {
      width: Math.min(z, H, 'number' == typeof v ? v : 1 / 0) - y,
      height: Math.min('number' == typeof W ? W : 1 / 0, B)
    };
  return 'number' == typeof v && 'number' == typeof W ? o({
    minBox: O,
    maxBox: P
  }, {
    width: v,
    height: W
  }) : null != x && null != s ? o({
    minBox: O,
    maxBox: P
  }, {
    width: x,
    height: s
  }) : null;
}
}
