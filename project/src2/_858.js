/*!
 * module 858
 * deps: [1,58,859]
 */
export default function __module_858__(g,r,i,a,m,e,d) {
var s = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (s) {
  var l = s.allowedStyles,
    n = s.ignoredStyles,
    c = void 0 === n ? [] : n,
    u = s.ignoredDomTags,
    y = s.ignoreDomNode,
    S = s.domVisitors,
    f = s.htmlParserOptions,
    b = s.baseStyle,
    p = s.classesStyles,
    D = s.tagsStyles,
    v = s.idsStyles,
    P = s.enableCSSInlineProcessing,
    h = s.enableUserAgentStyles,
    M = s.systemFonts,
    C = void 0 === M ? [] : M,
    F = s.fallbackFonts,
    T = void 0 === F ? {} : F,
    k = s.customHTMLElementModels,
    H = void 0 === k ? {} : k,
    N = s.emSize,
    O = s.setMarkersForTNode,
    _ = s.selectDomRoot,
    z = s.dangerouslyDisableHoisting,
    E = s.dangerouslyDisableWhitespaceCollapsing,
    W = Object.keys(H).length ? function (s) {
      return (0, o.default)({}, s, H);
    } : void 0,
    j = {};
  C.forEach(function (s) {
    j[s] = !0;
  });
  return new t.default({
    customizeHTMLModels: W,
    cssProcessorConfig: {
      isFontSupported: function (s) {
        if (T[s]) return T[s];
        return j[s] || !1;
      },
      inlinePropertiesBlacklist: c,
      inlinePropertiesWhitelist: l,
      rootFontSize: N
    },
    htmlParserOptions: (0, o.default)({
      decodeEntities: !0
    }, f),
    stylesConfig: {
      baseStyle: b,
      enableCSSInlineProcessing: P,
      enableUserAgentStyles: h,
      classesStyles: p,
      idsStyles: v,
      tagsStyles: D
    },
    ignoredDomTags: u,
    ignoreDomNode: y,
    domVisitors: S,
    setMarkersForTNode: O,
    selectDomRoot: _,
    dangerouslyDisableHoisting: z,
    dangerouslyDisableWhitespaceCollapsing: E
  });
};
var o = s(r(d[1])),
  t = s(r(d[2]));
}
