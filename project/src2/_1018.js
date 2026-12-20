/*!
 * module 1018
 * deps: []
 */
export default function __module_1018__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
    f = t.fontSize / (2.8 * n);
  return {
    prefixSize: f,
    prefixStyle: {
      width: f,
      height: f,
      top: (t.lineHeight - f) / 2
    }
  };
};
}
