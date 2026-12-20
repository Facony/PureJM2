/*!
 * module 1468
 * deps: [1455]
 */
export default function __module_1468__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  c = r(d[0]),
  n = (o = c) && o.__esModule ? o : {
    default: o
  };
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    '.checked': {
      'NativeBase.Icon': {
        color: o.checkboxTickColor
      },
      'NativeBase.IconNB': {
        color: o.checkboxTickColor
      }
    },
    'NativeBase.Icon': {
      color: 'transparent',
      lineHeight: o.CheckboxIconSize,
      marginTop: o.CheckboxIconMarginTop,
      fontSize: o.CheckboxFontSize
    },
    'NativeBase.IconNB': {
      color: 'transparent',
      lineHeight: o.CheckboxIconSize,
      marginTop: o.CheckboxIconMarginTop,
      fontSize: o.CheckboxFontSize
    },
    borderRadius: o.CheckboxRadius,
    overflow: 'hidden',
    width: o.checkboxSize,
    height: o.checkboxSize,
    borderWidth: o.CheckboxBorderWidth,
    paddingLeft: o.CheckboxPaddingLeft - 1,
    paddingBottom: o.CheckboxPaddingBottom,
    left: 10
  };
};
}
