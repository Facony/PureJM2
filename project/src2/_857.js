/*!
 * module 857
 * deps: [1,55,858,985]
 */
export default function __module_857__(g,r,i,a,m,e,d) {
var s = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (s) {
  var n = s.allowedStyles,
    y = s.baseStyle,
    S = s.classesStyles,
    u = s.customHTMLElementModels,
    c = s.dangerouslyDisableHoisting,
    b = s.dangerouslyDisableWhitespaceCollapsing,
    D = s.domVisitors,
    f = s.emSize,
    M = s.enableCSSInlineProcessing,
    p = s.enableUserAgentStyles,
    T = s.fallbackFonts,
    F = s.htmlParserOptions,
    P = s.idsStyles,
    v = s.ignoreDomNode,
    h = s.ignoredDomTags,
    k = s.ignoredStyles,
    C = s.selectDomRoot,
    H = s.setMarkersForTNode,
    N = s.systemFonts,
    _ = s.tagsStyles,
    E = (0, t.default)({
      name: 'TRenderEngineProvider'
    });
  return (0, l.useMemo)(function () {
    return (0, o.default)({
      allowedStyles: n,
      baseStyle: y,
      classesStyles: S,
      customHTMLElementModels: u,
      dangerouslyDisableHoisting: c,
      dangerouslyDisableWhitespaceCollapsing: b,
      domVisitors: D,
      emSize: f,
      enableCSSInlineProcessing: M,
      enableUserAgentStyles: p,
      fallbackFonts: T,
      htmlParserOptions: F,
      idsStyles: P,
      ignoreDomNode: v,
      ignoredDomTags: h,
      ignoredStyles: k,
      selectDomRoot: C,
      setMarkersForTNode: H,
      systemFonts: N,
      tagsStyles: _
    });
  }, [E, n, y, S, u, c, b, D, f, M, p, T, F, P, v, h, k, C, H, N, _]);
};
var l = r(d[1]),
  o = s(r(d[2])),
  t = s(r(d[3]));

}
