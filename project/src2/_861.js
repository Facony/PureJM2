/*!
 * module 861
 * deps: [1,456,58,155,156,862]
 */
export default function __module_861__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  s = t(r(d[5])),
  c = ['textual', 'edits', 'anchor'],
  f = ['tabular', 'grouping', 'sectioning'],
  v = function () {
    function t(o) {
      var n = o.tagName,
        l = o.contentModel,
        s = o.isOpaque,
        c = o.mixedUAStyles,
        f = o.isVoid,
        v = o.getUADerivedStyleFromAttributes,
        y = o.getUADynamicMixedStyles,
        h = o.setMarkersForTNode,
        M = o.getDynamicReactNativeProps,
        p = o.reactNativeProps;
      (0, u.default)(this, t), this.tagName = n, this.contentModel = l, this.isOpaque = s || !1, this.isVoid = f, this.mixedUAStyles = c, this.getUADerivedStyleFromAttributes = v, this.getUADynamicMixedStyles = y, this.setMarkersForTNode = h, this.getDynamicReactNativeProps = M, this.reactNativeProps = p;
    }
    return (0, l.default)(t, [{
      key: "isTranslatableBlock",
      value: function () {
        return this.contentModel === s.default.block;
      }
    }, {
      key: "isTranslatableTextual",
      value: function () {
        return this.contentModel === s.default.textual || this.contentModel === s.default.mixed;
      }
    }, {
      key: "extend",
      value: function (o) {
        return new t((0, n.default)({}, this, o));
      }
    }], [{
      key: "fromCustomModel",
      value: function (u) {
        var l = u.contentModel,
          s = u.tagName,
          c = u.isOpaque,
          f = void 0 !== c && c,
          v = u.isVoid,
          y = void 0 !== v && v,
          h = (0, o.default)(u, ["contentModel", "tagName", "isOpaque", "isVoid"]);
        return new t((0, n.default)({
          tagName: s,
          contentModel: l,
          isOpaque: f,
          isVoid: y
        }, h));
      }
    }, {
      key: "fromNativeModel",
      value: function (u) {
        var l = u.category,
          v = u.isOpaque,
          y = u.isVoid,
          h = void 0 !== y && y,
          M = (0, o.default)(u, ["category", "isOpaque", "isVoid"]),
          p = -1 !== c.indexOf(l),
          x = p || -1 !== f.indexOf(l),
          N = 'anchor' === l || 'edits' === l ? s.default.mixed : p ? s.default.textual : x ? s.default.block : s.default.none;
        return new t((0, n.default)({
          isVoid: h,
          contentModel: N,
          isOpaque: null != v ? v : 'embedded' === l
        }, M));
      }
    }]), t;
  }();
e.default = v;
}
