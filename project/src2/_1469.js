/*!
 * module 1469
 * deps: [1455]
 */
export default function __module_1469__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  l = r(d[0]),
  n = (o = l) && o.__esModule ? o : {
    default: o
  };
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    '.transparent': {
      shadowColor: null,
      shadowOffset: null,
      shadowOpacity: null,
      shadowRadius: null,
      elevation: null,
      backgroundColor: 'transparent',
      borderWidth: 0
    },
    '.noShadow': {
      shadowColor: null,
      shadowOffset: null,
      shadowOpacity: null,
      elevation: null
    },
    marginVertical: 5,
    marginHorizontal: 2,
    borderWidth: o.borderWidth,
    borderRadius: o.cardBorderRadius,
    borderColor: o.cardBorderColor,
    flexWrap: 'nowrap',
    backgroundColor: o.cardDefaultBg,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: .1,
    shadowRadius: 1.5,
    elevation: 3
  };
};
}
