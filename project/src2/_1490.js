/*!
 * module 1490
 * deps: [1455,1458]
 */
export default function __module_1490__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  n = (o = t) && o.__esModule ? o : {
    default: o
  },
  l = r(d[1]);
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default,
    t = o.platform;
  return {
    height: 45,
    borderColor: o.segmentBorderColorMain,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: o.segmentBackgroundColor,
    'NativeBase.Button': {
      alignSelf: 'center',
      borderRadius: 0,
      paddingTop: 3,
      paddingBottom: 3,
      height: 30,
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderLeftWidth: 0,
      borderColor: o.segmentBorderColor,
      elevation: 0,
      '.active': {
        backgroundColor: o.segmentActiveBackgroundColor,
        'NativeBase.Text': {
          color: o.segmentActiveTextColor
        },
        'NativeBase.Icon': {
          color: o.segmentActiveTextColor
        }
      },
      '.first': {
        borderTopLeftRadius: t === l.PLATFORM.IOS ? 5 : void 0,
        borderBottomLeftRadius: t === l.PLATFORM.IOS ? 5 : void 0,
        borderLeftWidth: 1
      },
      '.last': {
        borderTopRightRadius: t === l.PLATFORM.IOS ? 5 : void 0,
        borderBottomRightRadius: t === l.PLATFORM.IOS ? 5 : void 0
      },
      'NativeBase.Text': {
        color: o.segmentTextColor,
        fontSize: 14
      },
      'NativeBase.Icon': {
        fontSize: 22,
        paddingTop: 0,
        color: o.segmentTextColor
      }
    }
  };
};
}
