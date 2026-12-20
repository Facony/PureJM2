/*!
 * module 1467
 * deps: [1455]
 */
export default function __module_1467__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  n = r(d[0]),
  t = (o = n) && o.__esModule ? o : {
    default: o
  };
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.default;
  return {
    '.primary': {
      backgroundColor: o.buttonPrimaryBg
    },
    '.warning': {
      backgroundColor: o.buttonWarningBg
    },
    '.info': {
      backgroundColor: o.buttonInfoBg
    },
    '.success': {
      backgroundColor: o.buttonSuccessBg
    },
    '.danger': {
      backgroundColor: o.buttonDangerBg
    },
    'NativeBase.Text': {
      color: o.badgeColor,
      fontSize: o.fontSizeBase,
      lineHeight: o.lineHeight - 1,
      textAlign: 'center',
      paddingHorizontal: 3
    },
    backgroundColor: o.badgeBg,
    padding: o.badgePadding,
    paddingHorizontal: 6,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    borderRadius: 13.5,
    height: 27
  };
};
}
