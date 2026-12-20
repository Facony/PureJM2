/*!
 * module 1475
 * deps: [2,1455,1458]
 */
export default function __module_1475__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = r(d[0]),
  l = r(d[1]),
  n = (t = l) && t.__esModule ? t : {
    default: t
  },
  c = r(d[2]);
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default,
    l = t.platform;
  return {
    'NativeBase.Button': {
      '.active': {
        'NativeBase.Text': {
          color: t.tabBarActiveTextColor,
          fontSize: t.tabBarTextSize,
          lineHeight: 16
        },
        'NativeBase.Icon': {
          color: t.tabBarActiveTextColor
        },
        'NativeBase.IconNB': {
          color: t.tabBarActiveTextColor
        },
        backgroundColor: t.tabActiveBgColor
      },
      flexDirection: null,
      backgroundColor: 'transparent',
      borderColor: null,
      elevation: 0,
      shadowColor: null,
      shadowOffset: null,
      shadowRadius: null,
      shadowOpacity: null,
      alignSelf: 'center',
      flex: 1,
      height: t.footerHeight,
      justifyContent: 'center',
      '.badge': {
        'NativeBase.Badge': {
          'NativeBase.Text': {
            fontSize: 11,
            fontWeight: l === c.PLATFORM.IOS ? '600' : void 0,
            lineHeight: 14
          },
          top: -3,
          alignSelf: 'center',
          left: 10,
          zIndex: 99,
          height: 18,
          padding: 1.7,
          paddingHorizontal: 3
        },
        'NativeBase.Icon': {
          marginTop: -18
        }
      },
      'NativeBase.Icon': {
        color: t.tabBarTextColor
      },
      'NativeBase.IconNB': {
        color: t.tabBarTextColor
      },
      'NativeBase.Text': {
        color: t.tabBarTextColor,
        fontSize: t.tabBarTextSize,
        lineHeight: 16
      }
    },
    backgroundColor: o.Platform.OS === c.PLATFORM.ANDROID ? t.footerDefaultBg : void 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
    alignSelf: 'stretch'
  };
};
}
