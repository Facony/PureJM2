/*!
 * module 1477
 * deps: [2,1455,1458]
 */
export default function __module_1477__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = r(d[0]),
  n = r(d[1]),
  l = (o = n) && o.__esModule ? o : {
    default: o
  },
  u = r(d[2]);
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.default;
  return {
    '.floatingLabel': {
      'NativeBase.Input': {
        height: 50,
        top: 8,
        paddingTop: 3,
        paddingBottom: 7,
        '.multiline': {
          minHeight: o.inputHeightBase,
          paddingTop: t.Platform.OS === u.PLATFORM.IOS ? 10 : 3,
          paddingBottom: t.Platform.OS === u.PLATFORM.IOS ? 14 : 10
        }
      },
      'NativeBase.Label': {
        paddingTop: 5
      },
      'NativeBase.Icon': {
        top: 6,
        paddingTop: 8
      },
      'NativeBase.IconNB': {
        top: 6,
        paddingTop: 8
      }
    },
    '.fixedLabel': {
      'NativeBase.Label': {
        position: null,
        top: null,
        left: null,
        right: null,
        flex: 1,
        height: null,
        width: null,
        fontSize: o.inputFontSize
      },
      'NativeBase.Input': {
        flex: 2,
        fontSize: o.inputFontSize
      }
    },
    '.stackedLabel': {
      'NativeBase.Label': {
        position: null,
        top: null,
        left: null,
        right: null,
        paddingTop: 5,
        alignSelf: 'flex-start',
        fontSize: o.inputFontSize - 2
      },
      'NativeBase.Icon': {
        marginTop: 36
      },
      'NativeBase.Input': {
        alignSelf: 'stretch',
        flex: 1,
        fontSize: o.inputFontSize,
        lineHeight: o.inputLineHeight - 6,
        '.secureTextEntry': {
          fontSize: o.inputFontSize
        },
        '.multiline': {
          paddingTop: t.Platform.OS === u.PLATFORM.IOS ? 9 : void 0,
          paddingBottom: t.Platform.OS === u.PLATFORM.IOS ? 9 : void 0
        }
      },
      flexDirection: null,
      minHeight: o.inputHeightBase + 15
    },
    '.inlineLabel': {
      'NativeBase.Label': {
        position: null,
        top: null,
        left: null,
        right: null,
        paddingRight: 20,
        height: null,
        width: null,
        fontSize: o.inputFontSize
      },
      'NativeBase.Input': {
        paddingLeft: 5,
        fontSize: o.inputFontSize
      },
      flexDirection: 'row'
    },
    'NativeBase.Label': {
      fontSize: o.inputFontSize,
      color: o.inputColorPlaceholder,
      paddingRight: 5
    },
    'NativeBase.Icon': {
      fontSize: 24,
      paddingRight: 8
    },
    'NativeBase.IconNB': {
      fontSize: 24,
      paddingRight: 8
    },
    'NativeBase.Input': {
      '.multiline': {
        height: null
      },
      height: o.inputHeightBase,
      color: o.inputColor,
      flex: 1,
      top: t.Platform.OS === u.PLATFORM.IOS ? 1.5 : void 0,
      fontSize: o.inputFontSize
    },
    '.underline': {
      'NativeBase.Input': {
        paddingLeft: 15
      },
      '.success': {
        borderColor: o.inputSuccessBorderColor
      },
      '.error': {
        borderColor: o.inputErrorBorderColor
      },
      borderWidth: 2 * o.borderWidth,
      borderTopWidth: 0,
      borderRightWidth: 0,
      borderLeftWidth: 0,
      borderColor: o.inputBorderColor
    },
    '.regular': {
      'NativeBase.Input': {
        paddingLeft: 8
      },
      'NativeBase.Icon': {
        paddingLeft: 10
      },
      '.success': {
        borderColor: o.inputSuccessBorderColor
      },
      '.error': {
        borderColor: o.inputErrorBorderColor
      },
      borderWidth: 2 * o.borderWidth,
      borderColor: o.inputBorderColor
    },
    '.rounded': {
      'NativeBase.Input': {
        paddingLeft: 8
      },
      'NativeBase.Icon': {
        paddingLeft: 10
      },
      '.success': {
        borderColor: o.inputSuccessBorderColor
      },
      '.error': {
        borderColor: o.inputErrorBorderColor
      },
      borderWidth: 2 * o.borderWidth,
      borderRadius: 30,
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
        borderWidth: 2 * o.borderWidth,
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
        borderWidth: 2 * o.borderWidth,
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
    '.picker': {
      marginLeft: 0
    },
    borderWidth: 2 * o.borderWidth,
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderLeftWidth: 0,
    borderColor: o.inputBorderColor,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 2
  };
};
}
