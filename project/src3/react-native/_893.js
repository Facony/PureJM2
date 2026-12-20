/*!
 * module 893
 * deps: [1,155,156,894]
 */
export default function __module_893__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CSSPropertiesValidationRegistry = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3]));
function s(t) {
  var o = {};
  return t.forEach(function (t) {
    o[t] = !0;
  }), o;
}
var u = function () {
  function t(n) {
    (0, o.default)(this, t), this.validators = (0, l.default)(n), this.ignoredPropertiesRegistry = s(n.inlinePropertiesBlacklist), this.allowedPropertiesRegistry = n.inlinePropertiesWhitelist ? s(n.inlinePropertiesWhitelist) : null;
  }
  return (0, n.default)(t, [{
    key: "isInlinePropertyAllowed",
    value: function (t) {
      return this.allowedPropertiesRegistry ? !!this.allowedPropertiesRegistry[t] : !this.ignoredPropertiesRegistry[t];
    }
  }, {
    key: "shouldRegisterInlineProperty",
    value: function (t) {
      return this.isInlinePropertyAllowed(t) && !!this.validators[t];
    }
  }, {
    key: "getValidatorForProperty",
    value: function (t) {
      return this.validators[t] || null;
    }
  }]), t;
}();
e.CSSPropertiesValidationRegistry = u;
}
