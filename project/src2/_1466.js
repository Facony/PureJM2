/*!
 * module 1466
 * deps: [1455]
 */
export default function __module_1466__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  n = (o = t) && o.__esModule ? o : {
    default: o
  };
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    'NativeBase.Icon': {
      fontSize: 24,
      color: o.sTabBarActiveTextColor,
      paddingHorizontal: 5
    },
    'NativeBase.IconNB': {
      fontSize: 24,
      color: o.sTabBarActiveTextColor,
      paddingHorizontal: 5
    },
    'NativeBase.Input': {
      height: o.inputHeightBase,
      color: o.inputColor,
      paddingLeft: 5,
      paddingRight: 5,
      flex: 1,
      fontSize: o.inputFontSize,
      lineHeight: o.inputLineHeight
    },
    '.underline': {
      '.success': {
        borderColor: o.inputSuccessBorderColor
      },
      '.error': {
        borderColor: o.inputErrorBorderColor
      },
      paddingLeft: 5,
      borderWidth: o.borderWidth,
      borderTopWidth: 0,
      borderRightWidth: 0,
      borderLeftWidth: 0,
      borderColor: o.inputBorderColor
    },
    '.regular': {
      '.success': {
        borderColor: o.inputSuccessBorderColor
      },
      '.error': {
        borderColor: o.inputErrorBorderColor
      },
      paddingLeft: 5,
      borderWidth: o.borderWidth,
      borderColor: o.inputBorderColor
    },
    '.rounded': {
      '.success': {
        borderColor: o.inputSuccessBorderColor
      },
      '.error': {
        borderColor: o.inputErrorBorderColor
      },
      paddingLeft: 5,
      borderWidth: o.borderWidth,
      borderRadius: o.inputGroupRoundedBorderRadius,
      borderColor: o.inputBorderColor
    },
    '.success': {
      'NativeBase.Icon': {
        color: o.inputSuccessBorderColor
      },
      'NativeBase.IconNB': {
        color: o.inputSuccessBorderColor
      },
      '.rounded': {
        borderRadius: 30,
        borderColor: o.inputSuccessBorderColor
      },
      '.regular': {
        borderColor: o.inputSuccessBorderColor
      },
      '.underline': {
        borderWidth: o.borderWidth,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderLeftWidth: 0,
        borderColor: o.inputSuccessBorderColor
      },
      borderColor: o.inputSuccessBorderColor
    },
    '.error': {
      'NativeBase.Icon': {
        color: o.inputErrorBorderColor
      },
      'NativeBase.IconNB': {
        color: o.inputErrorBorderColor
      },
      '.rounded': {
        borderRadius: 30,
        borderColor: o.inputErrorBorderColor
      },
      '.regular': {
        borderColor: o.inputErrorBorderColor
      },
      '.underline': {
        borderWidth: o.borderWidth,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderLeftWidth: 0,
        borderColor: o.inputErrorBorderColor
      },
      borderColor: o.inputErrorBorderColor
    },
    '.disabled': {
      'NativeBase.Icon': {
        color: '#384850'
      },
      'NativeBase.IconNB': {
        color: '#384850'
      }
    },
    paddingLeft: 5,
    borderWidth: o.borderWidth,
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderLeftWidth: 0,
    borderColor: o.inputBorderColor,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center'
  };
};
}
