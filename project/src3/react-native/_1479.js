/*!
 * module 1479
 * deps: [1455]
 */
export default function __module_1479__(g,r,i,a,m,e,d) {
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
    '.underline': {
      borderBottomWidth: o.borderWidth,
      marginTop: 5,
      borderColor: o.inputBorderColor
    },
    '.bordered': {
      borderWidth: 1,
      marginTop: 5,
      borderColor: o.inputBorderColor
    },
    color: o.textColor,
    paddingLeft: 10,
    paddingRight: 5,
    fontSize: 15,
    textAlignVertical: 'top'
  };
};
}
