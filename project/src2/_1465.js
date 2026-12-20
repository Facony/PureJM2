/*!
 * module 1465
 * deps: [2,1455,1458]
 */
export default function __module_1465__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  l = r(d[0]),
  o = r(d[1]),
  f = (t = o) && t.__esModule ? t : {
    default: t
  },
  n = r(d[2]);
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : f.default;
  return {
    fontSize: t.subTitleFontSize,
    fontFamily: t.titleFontfamily,
    color: t.subtitleColor,
    textAlign: l.Platform.OS === n.PLATFORM.IOS ? 'center' : 'left',
    paddingLeft: l.Platform.OS === n.PLATFORM.IOS ? 4 : 0,
    marginLeft: l.Platform.OS === n.PLATFORM.IOS ? void 0 : -3
  };
};
}
