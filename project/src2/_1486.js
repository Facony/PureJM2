/*!
 * module 1486
 * deps: [1455,1458]
 */
export default function __module_1486__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  l = (o = t) && o.__esModule ? o : {
    default: o
  },
  n = r(d[1]);
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.default,
    t = o.platform;
  return {
    flexDirection: 'row',
    backgroundColor: o.tabDefaultBg,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    '.scrollable': {
      paddingHorizontal: 20,
      flex: t === n.PLATFORM.ANDROID ? 0 : 1,
      minWidth: t === n.PLATFORM.ANDROID ? void 0 : 60
    },
    'NativeBase.Text': {
      color: o.topTabBarTextColor,
      marginHorizontal: 7
    },
    'NativeBase.Icon': {
      color: o.topTabBarTextColor,
      fontSize: t === n.PLATFORM.IOS ? 26 : void 0
    },
    '.active': {
      'NativeBase.Text': {
        color: o.topTabBarActiveTextColor,
        fontWeight: '600'
      },
      'NativeBase.Icon': {
        color: o.topTabBarActiveTextColor
      }
    }
  };
};
}
