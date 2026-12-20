/*!
 * module 897
 * deps: [1,155,156]
 */
export default function __module_897__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.GenericCSSPropertyValidator = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  h = function () {
    function t(n, h) {
      var s = n.model,
        l = n.config,
        p = n.propertyName;
      (0, o.default)(this, t), this.model = s, this.config = l, this.compatCategory = s.translatable ? 'native' : 'web', this.propagationCategory = s.inheritable ? 'flow' : 'retain', this.displayCategory = s.display, this.propertyName = p, this._isShorthand = h;
    }
    return (0, n.default)(t, [{
      key: "isShorthand",
      value: function () {
        return this._isShorthand;
      }
    }]), t;
  }();
e.GenericCSSPropertyValidator = h;
}
