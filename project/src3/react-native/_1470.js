/*!
 * module 1470
 * deps: [2,1455,1458]
 */
export default function __module_1470__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  l = r(d[1]),
  n = (o = l) && o.__esModule ? o : {
    default: o
  },
  O = r(d[2]);
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    '.selected': {
      'NativeBase.IconNB': {
        color: t.Platform.OS === O.PLATFORM.IOS ? o.radioColor : o.radioSelectedColorAndroid,
        lineHeight: t.Platform.OS === O.PLATFORM.IOS ? 25 : o.radioBtnLineHeight,
        height: t.Platform.OS === O.PLATFORM.IOS ? 20 : void 0
      }
    },
    'NativeBase.IconNB': {
      color: t.Platform.OS === O.PLATFORM.IOS ? 'transparent' : void 0,
      lineHeight: t.Platform.OS === O.PLATFORM.IOS ? void 0 : o.radioBtnLineHeight,
      fontSize: t.Platform.OS === O.PLATFORM.IOS ? void 0 : o.radioBtnSize
    }
  };
};
}
