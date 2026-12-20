/*!
 * module 1483
 * deps: [1455]
 */
export default function __module_1483__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = r(d[0]),
  n = (t = o) && t.__esModule ? t : {
    default: t
  };
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    '.tabIcon': {
      height: void 0
    },
    '.vertical': {
      height: 60
    },
    'NativeBase.Button': {
      '.transparent': {
        'NativeBase.Text': {
          fontSize: t.tabFontSize,
          color: t.sTabBarActiveTextColor,
          fontWeight: '400'
        },
        'NativeBase.IconNB': {
          color: t.sTabBarActiveTextColor
        }
      },
      'NativeBase.IconNB': {
        color: t.sTabBarActiveTextColor
      },
      'NativeBase.Text': {
        fontSize: t.tabFontSize,
        color: t.sTabBarActiveTextColor,
        fontWeight: '400'
      },
      '.isTabActive': {
        'NativeBase.Text': {
          fontWeight: '900'
        }
      },
      flex: 1,
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: null,
      borderBottomColor: 'transparent',
      backgroundColor: t.tabBgColor
    },
    height: 45,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderBottomColor: '#ccc',
    backgroundColor: t.tabBgColor
  };
};
}
