/*!
 * module 875
 * deps: [1,58,155,156,876,891,893,918]
 */
export default function __module_875__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CSSProcessor = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  u = r(d[4]),
  l = r(d[5]),
  S = r(d[6]),
  c = r(d[7]),
  f = function () {
    function t(s) {
      (0, o.default)(this, t);
      var u = (0, n.default)({}, c.defaultCSSProcessorConfig, s);
      this.registry = new S.CSSPropertiesValidationRegistry(u);
    }
    return (0, s.default)(t, [{
      key: "compileStyleDeclaration",
      value: function (t) {
        return new l.CSSNativeParseRun(t, this.registry).exec();
      }
    }, {
      key: "compileInlineCSS",
      value: function (t) {
        return new u.CSSInlineParseRun(t, this.registry).exec();
      }
    }]), t;
  }();
e.CSSProcessor = f;
}
