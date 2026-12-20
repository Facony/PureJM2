/*!
 * module 1039
 * deps: [1,155,156,1040,1041,1042,1043]
 */
export default function __module_1039__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  s = t(r(d[6])),
  c = {
    br: l.default,
    wbr: f.default
  },
  v = function () {
    function t() {
      var u = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        o = arguments.length > 1 ? arguments[1] : void 0;
      (0, n.default)(this, t), this.customRenderers = {}, this.customRenderers = u, this.elementModels = o;
    }
    return (0, u.default)(t, [{
      key: "getCustomRendererForTNode",
      value: function (t) {
        return t.tagName in this.customRenderers ? this.customRenderers[t.tagName] : null;
      }
    }, {
      key: "getDefaultRendererForTNode",
      value: function (t) {
        return t.tagName in s.default ? s.default[t.tagName] : null;
      }
    }, {
      key: "getInternalTextRenderer",
      value: function (t) {
        return (0, o.default)(c, t) ? c[t] : null;
      }
    }, {
      key: "getRendererConfigForTNode",
      value: function (t) {
        return {
          Custom: this.getCustomRendererForTNode(t),
          Default: this.getDefaultRendererForTNode(t)
        };
      }
    }]), t;
  }();
e.default = v;
}
