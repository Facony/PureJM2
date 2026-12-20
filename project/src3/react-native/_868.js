/*!
 * module 868
 * deps: [1,155,156,58,869,870,949,952,874,953,981,982,873,983,863]
 */
export default function __module_868__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TRenderEngine = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  s = r(d[4]),
  u = r(d[5]),
  c = r(d[6]),
  f = t(r(d[7])),
  v = r(d[8]),
  y = t(r(d[9])),
  h = r(d[10]),
  b = r(d[11]),
  p = r(d[12]),
  S = t(r(d[13])),
  D = r(d[14]);
function T(t, o) {
  var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = C(t)) || o && t && "number" == typeof t.length) {
    n && (t = n);
    var l = 0;
    return function () {
      return l >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function C(t, o) {
  if (t) {
    if ("string" == typeof t) return E(t, o);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(t, o) : void 0;
  }
}
function E(t, o) {
  (null == o || o > t.length) && (o = t.length);
  for (var n = 0, l = new Array(o); n < o; n++) l[n] = t[n];
  return l;
}
function w(t) {
  var o,
    n,
    s = 'boolean' == typeof (null == t ? void 0 : null == (o = t.stylesConfig) ? void 0 : o.enableUserAgentStyles) ? t.stylesConfig.enableUserAgentStyles : b.defaultStylesConfig.enableUserAgentStyles,
    u = (0, l.default)({}, s ? b.defaultStylesConfig.baseStyle : (0, f.default)(['fontSize'], b.defaultStylesConfig.baseStyle), null == t ? void 0 : null == (n = t.stylesConfig) ? void 0 : n.baseStyle);
  return (0, l.default)({}, b.defaultStylesConfig, null == t ? void 0 : t.stylesConfig, {
    baseStyle: u
  });
}
var A = function () {
  function t(n) {
    var s, u, c, f;
    (0, o.default)(this, t);
    var y = w(n);
    this.hoistingEnabled = !(null != (s = null == n ? void 0 : n.dangerouslyDisableHoisting) && s), this.whitespaceCollapsingEnabled = !(null != (u = null == n ? void 0 : n.dangerouslyDisableWhitespaceCollapsing) && u);
    var b = new S.default(null == n ? void 0 : n.customizeHTMLModels),
      D = (null == n ? void 0 : null == (c = n.cssProcessorConfig) ? void 0 : c.rootFontSize) || (null == (f = y.baseStyle) ? void 0 : f.fontSize),
      T = new h.TStylesMerger(y, b, (0, l.default)({}, v.defaultCSSProcessorConfig, null == n ? void 0 : n.cssProcessorConfig, {
        rootFontSize: 'number' == typeof D ? D : 14
      }));
    this.htmlParserOptions = (0, l.default)({
      decodeEntities: !0,
      lowerCaseTags: !0,
      ignoredTags: null == n ? void 0 : n.ignoredDomTags,
      ignoreNode: null == n ? void 0 : n.ignoreDomNode,
      visitors: null == n ? void 0 : n.domVisitors
    }, null == n ? void 0 : n.htmlParserOptions), this.dataFlowParams = {
      stylesMerger: T,
      modelRegistry: b,
      setMarkersForTNode: null == n ? void 0 : n.setMarkersForTNode,
      baseStyles: new p.TStyles(T.compileStyleDeclaration(y.baseStyle)),
      removeLineBreaksAroundEastAsianDiscardSet: (null == n ? void 0 : n.removeLineBreaksAroundEastAsianDiscardSet) || !1
    }, this.selectDomRoot = null == n ? void 0 : n.selectDomRoot;
  }
  return (0, n.default)(t, [{
    key: "normalizeDocument",
    value: function (t) {
      for (var o, n, l, s = T(t.children); !(l = s()).done;) {
        var u = l.value;
        if (o && n) break;
        (0, D.isDomElement)(u) && 'body' === u.tagName && (o = u), (0, D.isDomElement)(u) && 'head' === u.tagName && (n = u);
      }
      return o || n || ((o = new D.Element('body', {})).childNodes = t.children, t.children.forEach(function (t) {
        t.parent = o, t.parentNode = o;
      }), o.parent = t, o.parentNode = t, t.childNodes = [o]), t;
    }
  }, {
    key: "parseDocument",
    value: function (t) {
      var o = (0, y.default)(t, this.htmlParserOptions);
      if (this.selectDomRoot) {
        var n = this.selectDomRoot(o);
        n && n !== o && (o.childNodes = [n], n.parent = o);
      }
      for (var l, s = T(o.children); !(l = s()).done;) {
        var u = l.value;
        if ((0, D.isDomElement)(u) && 'html' === u.tagName) {
          o = u;
          break;
        }
      }
      return this.normalizeDocument(o);
    }
  }, {
    key: "buildTTreeFromDoc",
    value: function (t) {
      var o = (0, c.translateDocument)(t, this.dataFlowParams),
        n = this.hoistingEnabled ? (0, u.hoist)(o) : o;
      return this.whitespaceCollapsingEnabled ? (0, s.collapse)(n) : o;
    }
  }, {
    key: "buildTTree",
    value: function (t) {
      return this.buildTTreeFromDoc(this.parseDocument(t));
    }
  }, {
    key: "getHTMLElementsModels",
    value: function () {
      return this.dataFlowParams.modelRegistry.modelRecords;
    }
  }]), t;
}();
e.TRenderEngine = A;
}
