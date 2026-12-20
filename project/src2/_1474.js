/*!
 * module 1474
 * deps: [1455,1458]
 */
export default function __module_1474__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var l = arguments[o];
      for (var n in l) Object.prototype.hasOwnProperty.call(l, n) && (t[n] = l[n]);
    }
    return t;
  },
  l = r(d[0]),
  n = (t = l) && t.__esModule ? t : {
    default: t
  },
  s = r(d[1]);
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default,
    l = t.platformStyle,
    f = t.platform,
    u = {
      'NativeBase.Icon': {
        color: t.tabBarActiveTextColor
      }
    },
    c = {
      'NativeBase.IconNB': {
        color: t.tabBarActiveTextColor
      }
    },
    h = {
      'NativeBase.Text': {
        color: t.tabBarActiveTextColor
      }
    };
  return {
    'NativeBase.Left': {
      'NativeBase.Button': o({
        '.transparent': o({
          backgroundColor: 'transparent',
          borderColor: null,
          elevation: 0,
          shadowColor: null,
          shadowOffset: null,
          shadowRadius: null,
          shadowOpacity: null
        }, u, c, h),
        alignSelf: null
      }, u, c),
      flex: 1,
      alignSelf: 'center',
      alignItems: 'flex-start'
    },
    'NativeBase.Body': {
      flex: 1,
      alignItems: 'center',
      alignSelf: 'center',
      flexDirection: 'row',
      'NativeBase.Button': o({
        alignSelf: 'center',
        '.transparent': o({
          backgroundColor: 'transparent',
          borderColor: null,
          elevation: 0,
          shadowColor: null,
          shadowOffset: null,
          shadowRadius: null,
          shadowOpacity: null
        }, u, c, h),
        '.full': {
          height: t.footerHeight,
          paddingBottom: t.footerPaddingBottom,
          flex: 1
        }
      }, u, c)
    },
    'NativeBase.Right': {
      'NativeBase.Button': o({
        '.transparent': o({
          backgroundColor: 'transparent',
          borderColor: null,
          elevation: 0,
          shadowColor: null,
          shadowOffset: null,
          shadowRadius: null,
          shadowOpacity: null
        }, u, c, h),
        alignSelf: null
      }, u, c),
      flex: 1,
      alignSelf: 'center',
      alignItems: 'flex-end'
    },
    backgroundColor: t.footerDefaultBg,
    flexDirection: 'row',
    justifyContent: 'center',
    borderTopWidth: f === s.PLATFORM.IOS && l !== s.PLATFORM.MATERIAL ? t.borderWidth : void 0,
    borderColor: f === s.PLATFORM.IOS && l !== s.PLATFORM.MATERIAL ? '#cbcbcb' : void 0,
    height: t.footerHeight,
    paddingBottom: t.footerPaddingBottom,
    elevation: 3,
    left: 0,
    right: 0
  };
};
}
