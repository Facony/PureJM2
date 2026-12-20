/*!
 * module 1480
 * deps: [1455]
 */
export default function __module_1480__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  n = (o = t) && o.__esModule ? o : {
    default: o
  };
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    fontSize: o.DefaultFontSize,
    fontFamily: o.fontFamily,
    color: o.textColor,
    '.note': {
      color: '#a7a7a7',
      fontSize: o.noteFontSize
    }
  };
};
}
