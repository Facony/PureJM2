/*!
 * module 1481
 * deps: [1455,1458]
 */
export default function __module_1481__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n,
  o = r(d[0]),
  t = (n = o) && n.__esModule ? n : {
    default: n
  },
  u = r(d[1]);
e.default = function () {
  var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.default,
    o = n.platform;
  return {
    '.danger': {
      backgroundColor: n.brandDanger
    },
    '.warning': {
      backgroundColor: n.brandWarning
    },
    '.success': {
      backgroundColor: n.brandSuccess
    },
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: o === u.PLATFORM.IOS ? 5 : 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    minHeight: 50,
    'NativeBase.Text': {
      color: '#fff',
      flex: 1
    },
    'NativeBase.Button': {
      backgroundColor: 'transparent',
      height: 30,
      elevation: 0,
      'NativeBase.Text': {
        fontSize: 14
      }
    }
  };
};
}
