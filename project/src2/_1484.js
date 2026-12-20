/*!
 * module 1484
 * deps: [2,1455,1458]
 */
export default function __module_1484__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  l = r(d[1]),
  A = (o = l) && o.__esModule ? o : {
    default: o
  },
  f = r(d[2]);
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : A.default,
    l = o.platformStyle;
  return {
    elevation: 3,
    height: 50,
    flexDirection: 'row',
    shadowColor: l === f.PLATFORM.MATERIAL ? '#000' : void 0,
    shadowOffset: l === f.PLATFORM.MATERIAL ? {
      width: 0,
      height: 2
    } : void 0,
    shadowOpacity: l === f.PLATFORM.MATERIAL ? .2 : void 0,
    shadowRadius: l === f.PLATFORM.MATERIAL ? 1.2 : void 0,
    justifyContent: 'space-around',
    borderBottomWidth: t.Platform.OS === f.PLATFORM.IOS ? o.borderWidth : 0,
    borderColor: o.topTabBarBorderColor
  };
};
}
