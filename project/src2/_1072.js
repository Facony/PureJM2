/*!
 * module 1072
 * deps: [1,481,456,58,2,55,1073,1030,1029,1025,1079]
 */
export default function __module_1072__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getMarkerBoxStyle = T, e.default = function (t) {
  var c,
    k,
    x,
    M,
    N = t.tnode,
    R = t.TDefaultRenderer,
    B = t.listType,
    L = t.style,
    E = t.getFallbackListStyleTypeFromNestLevel,
    F = t.markerBoxStyle,
    I = t.markerTextStyle,
    z = t.enableExperimentalRtl,
    _ = void 0 !== z && z,
    w = t.enableRemoveTopMarginIfNested,
    D = void 0 === w || w,
    W = t.enableRemoveBottomMarginIfNested,
    C = void 0 === W || W,
    O = t.enableDynamicMarkerBoxWidth,
    j = void 0 !== O && O,
    H = (0, n.default)(t, ["tnode", "TDefaultRenderer", "listType", "style", "getFallbackListStyleTypeFromNestLevel", "markerBoxStyle", "markerTextStyle", "enableExperimentalRtl", "enableRemoveTopMarginIfNested", "enableRemoveBottomMarginIfNested", "enableDynamicMarkerBoxWidth"]),
    V = (0, v.useListStyleSpecs)(),
    A = N.markers,
    P = 'ol' === B ? A.olNestLevel : A.ulNestLevel,
    U = (0, f.useTChildrenRenderer)(),
    X = _ && ('rtl' === L.direction || 'rtl' === A.direction),
    q = D && 'li' === (null == (c = N.parent) ? void 0 : c.tagName) && 0 === N.nodeIndex ? b.zeroMarginTop : null,
    G = C && 'li' === (null == (k = N.parent) ? void 0 : k.tagName) && N.nodeIndex === (null == (x = N.parent) ? void 0 : x.children.length) - 1 ? b.zeroMarginBottom : null,
    J = N.styles.webTextFlow.listStyleType,
    K = E(P) || J || S[B],
    Q = J || K,
    Y = Q in V ? V[Q] : V[K],
    Z = Y.counterStyleRenderer,
    $ = p(N),
    ee = 'object' == typeof I && I ? (0, o.default)({}, h(N), I) : h(N),
    te = (0, y.useMarkedList)({
      counterRenderer: Z,
      startIndex: $,
      markerTextStyle: ee,
      markerBoxStyle: F,
      rtlLineReversed: X,
      rtlMarkerReversed: X,
      length: N.children.length,
      dynamicMarkerBoxWidth: j,
      renderMarker: Y.renderMarker
    }),
    re = te.markerTextWidth,
    le = X ? 'paddingRight' : 'paddingLeft',
    ne = null != (M = L[le]) ? M : L.paddingLeft,
    ae = T(re, ne),
    ie = (0, l.default)({
      position: 'relative'
    }, le, 0);
  return s.default.createElement(R, (0, o.default)({
    tnode: N,
    style: [L, q, G, ie]
  }, H), s.default.createElement(U, {
    tchildren: N.children,
    renderChild: function (t) {
      var l = t.childElement,
        n = t.key,
        f = t.index;
      return s.default.createElement(y.MarkedListItem, (0, o.default)({
        key: n,
        index: f
      }, te, {
        markerBoxStyle: [te.markerBoxStyle, ae],
        markerTextStyle: te.markerTextStyle,
        enableMarkerClipping: !0,
        style: te.style
      }), s.default.createElement(u.View, {
        style: b.shrink
      }, l));
    }
  }));
};
var l = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  u = r(d[4]),
  s = t(r(d[5])),
  y = r(d[6]),
  f = r(d[7]),
  c = r(d[8]),
  k = t(r(d[9])),
  v = r(d[10]);
function p(t) {
  var l = t.attributes.start ? Number(t.attributes.start) : Number.NaN;
  return Number.isNaN(l) ? 1 : l;
}
var x = (0, k.default)(['fontStyle', 'fontSize', 'fontWeight', 'fontFamily', 'fontVariant', 'color', 'lineHeight']);
function h(t) {
  return (0, o.default)({
    lineHeight: 18.2,
    fontSize: 14,
    color: c.DEFAULT_TEXT_COLOR
  }, x(t.styles.nativeTextFlow));
}
function T(t, l) {
  return {
    width: 'number' == typeof t ? 'number' == typeof l ? Math.max(l, t) : t : l
  };
}
var S = {
  ol: 'decimal',
  ul: 'disc'
};
var b = u.StyleSheet.create({
  zeroMarginTop: {
    marginTop: 0
  },
  zeroMarginBottom: {
    marginBottom: 0
  },
  shrink: {
    flexShrink: 1
  }
});
}
