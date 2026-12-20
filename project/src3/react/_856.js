/*!
 * module 856
 * deps: [1,456,55,2,69,857,988]
 */
export default function __module_856__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useAmbientTRenderEngine = function () {
  return l.default.useContext(c);
}, e.default = S, e.defaultTRenderEngineProviderProps = e.defaultFallbackFonts = e.tRenderEngineProviderPropTypes = void 0;
var s = t(r(d[1])),
  l = t(r(d[2])),
  o = r(d[3]),
  n = t(r(d[4])),
  u = t(r(d[5])),
  f = t(r(d[6])),
  c = l.default.createContext({}),
  b = {
    customHTMLElementModels: n.default.object.isRequired,
    enableCSSInlineProcessing: n.default.bool,
    enableUserAgentStyles: n.default.bool,
    idsStyles: n.default.object,
    ignoredDomTags: n.default.array,
    ignoreDomNode: n.default.func,
    domVisitors: n.default.object,
    ignoredStyles: n.default.array.isRequired,
    allowedStyles: n.default.array,
    htmlParserOptions: n.default.object,
    tagsStyles: n.default.object,
    classesStyles: n.default.object,
    emSize: n.default.number.isRequired,
    baseStyle: n.default.object,
    systemFonts: n.default.arrayOf(n.default.string),
    fallbackFonts: n.default.shape({
      serif: n.default.string,
      'sans-serif': n.default.string,
      monospace: n.default.string
    }),
    setMarkersForTNode: n.default.func,
    dangerouslyDisableHoisting: n.default.bool,
    dangerouslyDisableWhitespaceCollapsing: n.default.bool,
    selectDomRoot: n.default.func
  };
e.tRenderEngineProviderPropTypes = b;
var y = {
  'sans-serif': o.Platform.select({
    ios: 'system',
    default: 'sans-serif'
  }),
  monospace: o.Platform.select({
    ios: 'Menlo',
    default: 'monospace'
  }),
  serif: o.Platform.select({
    ios: 'Times New Roman',
    default: 'serif'
  })
};
e.defaultFallbackFonts = y;
var p = {
  htmlParserOptions: {
    decodeEntities: !0
  },
  emSize: 14,
  ignoredDomTags: [],
  ignoredStyles: [],
  baseStyle: {
    fontSize: 14
  },
  tagsStyles: {},
  classesStyles: {},
  enableUserAgentStyles: !0,
  enableCSSInlineProcessing: !0,
  customHTMLElementModels: {},
  fallbackFonts: y,
  systemFonts: f.default
};
function S(t) {
  var o = t.children,
    n = (0, s.default)(t, ["children"]),
    f = (0, u.default)(n);
  return l.default.createElement(c.Provider, {
    value: f
  }, o);
}
e.defaultTRenderEngineProviderProps = p, S.defaultProps = p, S.propTypes = b;
}
