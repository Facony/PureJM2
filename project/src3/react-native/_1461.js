/*!
 * module 1461
 * deps: [2,1455,1458]
 */
export default function __module_1461__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  n = r(d[1]),
  l = (o = n) && o.__esModule ? o : {
    default: o
  },
  u = r(d[2]);
var f = t.Dimensions.get('window').height;
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.default;
  return {
    flex: 1,
    height: t.Platform.OS === u.PLATFORM.IOS ? f : f - 20,
    backgroundColor: o.containerBgColor
  };
};
}
