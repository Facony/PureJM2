/*!
 * module 1464
 * deps: [2,1455,1458]
 */
export default function __module_1464__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = r(d[0]),
  l = r(d[1]),
  n = (t = l) && t.__esModule ? t : {
    default: t
  },
  f = r(d[2]);
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    fontSize: t.titleFontSize,
    fontFamily: t.titleFontfamily,
    color: t.titleFontColor,
    fontWeight: o.Platform.OS === f.PLATFORM.IOS ? '700' : void 0,
    textAlign: o.Platform.OS === f.PLATFORM.IOS ? 'center' : 'left',
    paddingLeft: o.Platform.OS === f.PLATFORM.IOS ? 4 : 0,
    marginLeft: o.Platform.OS === f.PLATFORM.IOS ? void 0 : -3,
    paddingTop: 1
  };
};
}
