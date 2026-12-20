/*!
 * module 989
 * deps: [1,456,55,69,990,997,1030,1031,1032,1384,1038,856,985,1079]
 */
export default function __module_989__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = h, e.renderHTMLConfigPropTypes = void 0;
var n = t(r(d[1])),
  o = j(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5])),
  s = t(r(d[6])),
  p = t(r(d[7])),
  c = t(r(d[8])),
  b = j(r(d[9])),
  P = t(r(d[10])),
  E = r(d[11]),
  w = t(r(d[12])),
  y = t(r(d[13]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function j(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = v(n);
  if (o && o.has(t)) return o.get(t);
  var l = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
    var s = u ? Object.getOwnPropertyDescriptor(t, f) : null;
    s && (s.get || s.set) ? Object.defineProperty(l, f, s) : l[f] = t[f];
  }
  return l.default = t, o && o.set(t, l), l;
}
var M = {
    TChildrenRenderer: c.default,
    TNodeChildrenRenderer: p.default
  },
  V = {
    bypassAnonymousTPhrasingNodes: l.default.bool,
    defaultTextProps: l.default.object,
    defaultViewProps: l.default.object,
    enableExperimentalBRCollapsing: l.default.bool,
    enableExperimentalGhostLinesPrevention: l.default.bool,
    enableExperimentalMarginCollapsing: l.default.bool,
    remoteErrorView: l.default.func,
    remoteLoadingView: l.default.func,
    debug: l.default.bool,
    computeEmbeddedMaxWidth: l.default.func,
    renderersProps: l.default.object,
    WebView: l.default.any,
    GenericPressable: l.default.any,
    defaultWebViewProps: l.default.object,
    pressableHightlightColor: l.default.string,
    customListStyleSpecs: l.default.object,
    renderers: l.default.object,
    provideEmbeddedHeaders: l.default.func
  };
function h(t) {
  var l = t.remoteErrorView,
    p = t.remoteLoadingView,
    c = t.renderersProps,
    v = t.children,
    j = t.renderers,
    V = (0, n.default)(t, ["remoteErrorView", "remoteLoadingView", "renderersProps", "children", "renderers"]),
    h = (0, E.useAmbientTRenderEngine)(),
    L = (0, w.default)({
      prop: 'remoteErrorView or remoteLoadingView'
    }),
    T = (0, o.useMemo)(function () {
      return {
        remoteErrorView: l || b.defaultRenderError,
        remoteLoadingView: p || b.defaultRenderLoading
      };
    }, [l, p, L]);
  return o.default.createElement(P.default, {
    renderers: j,
    elementModels: h.getHTMLElementsModels()
  }, o.default.createElement(f.default, V, o.default.createElement(y.default, null, o.default.createElement(u.default, {
    renderersProps: c
  }, o.default.createElement(s.default.Provider, {
    value: M
  }, o.default.createElement(b.default.Provider, {
    value: T
  }, v))))));
}
e.renderHTMLConfigPropTypes = V, h.propTypes = V;
}
