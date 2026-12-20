/*!
 * module 1463
 * deps: [1455,1458]
 */
export default function __module_1463__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o,
  t = Object.assign || function (o) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (o[l] = n[l]);
    }
    return o;
  },
  n = r(d[0]),
  l = (o = n) && o.__esModule ? o : {
    default: o
  },
  b = r(d[1]);
e.default = function () {
  var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.default,
    n = o.platformStyle,
    s = o.platform,
    c = {
      'NativeBase.Text': {
        color: o.brandDark
      },
      'NativeBase.Icon': {
        color: o.brandDark
      },
      'NativeBase.IconNB': {
        color: o.brandDark
      }
    },
    u = {
      'NativeBase.Text': {
        color: o.brandLight
      },
      'NativeBase.Icon': {
        color: o.brandLight
      },
      'NativeBase.IconNB': {
        color: o.brandLight
      }
    },
    B = {
      'NativeBase.Text': {
        color: o.buttonPrimaryBg
      },
      'NativeBase.Icon': {
        color: o.buttonPrimaryBg
      },
      'NativeBase.IconNB': {
        color: o.buttonPrimaryBg
      }
    },
    h = {
      'NativeBase.Text': {
        color: o.buttonSuccessBg
      },
      'NativeBase.Icon': {
        color: o.buttonSuccessBg
      },
      'NativeBase.IconNB': {
        color: o.buttonSuccessBg
      }
    },
    v = {
      'NativeBase.Text': {
        color: o.buttonInfoBg
      },
      'NativeBase.Icon': {
        color: o.buttonInfoBg
      },
      'NativeBase.IconNB': {
        color: o.buttonInfoBg
      }
    },
    N = {
      'NativeBase.Text': {
        color: o.buttonWarningBg
      },
      'NativeBase.Icon': {
        color: o.buttonWarningBg
      },
      'NativeBase.IconNB': {
        color: o.buttonWarningBg
      }
    },
    f = {
      'NativeBase.Text': {
        color: o.buttonDangerBg
      },
      'NativeBase.Icon': {
        color: o.buttonDangerBg
      },
      'NativeBase.IconNB': {
        color: o.buttonDangerBg
      }
    };
  return {
    '.disabled': {
      '.transparent': {
        backgroundColor: 'transparent',
        'NativeBase.Text': {
          color: o.buttonDisabledBg
        },
        'NativeBase.Icon': {
          color: o.buttonDisabledBg
        },
        'NativeBase.IconNB': {
          color: o.buttonDisabledBg
        }
      },
      'NativeBase.Icon': {
        color: o.brandLight
      },
      'NativeBase.IconNB': {
        color: o.brandLight
      },
      backgroundColor: o.buttonDisabledBg
    },
    '.bordered': t({
      '.dark': t({}, c, {
        backgroundColor: 'transparent',
        borderColor: o.brandDark,
        borderWidth: 2 * o.borderWidth
      }),
      '.light': t({}, u, {
        backgroundColor: 'transparent',
        borderColor: o.brandLight,
        borderWidth: 2 * o.borderWidth
      }),
      '.primary': t({}, B, {
        backgroundColor: 'transparent',
        borderColor: o.buttonPrimaryBg,
        borderWidth: 2 * o.borderWidth
      }),
      '.success': t({}, h, {
        backgroundColor: 'transparent',
        borderColor: o.buttonSuccessBg,
        borderWidth: 2 * o.borderWidth
      }),
      '.info': t({}, v, {
        backgroundColor: 'transparent',
        borderColor: o.buttonInfoBg,
        borderWidth: 2 * o.borderWidth
      }),
      '.warning': t({}, N, {
        backgroundColor: 'transparent',
        borderColor: o.buttonWarningBg,
        borderWidth: 2 * o.borderWidth
      }),
      '.danger': t({}, f, {
        backgroundColor: 'transparent',
        borderColor: o.buttonDangerBg,
        borderWidth: 2 * o.borderWidth
      }),
      '.disabled': {
        backgroundColor: 'transparent',
        borderColor: o.buttonDisabledBg,
        borderWidth: 2 * o.borderWidth,
        'NativeBase.Text': {
          color: o.buttonDisabledBg
        }
      }
    }, B, {
      borderWidth: 2 * o.borderWidth,
      elevation: null,
      shadowColor: null,
      shadowOffset: null,
      shadowOpacity: null,
      shadowRadius: null,
      backgroundColor: 'transparent'
    }),
    '.dark': {
      '.bordered': t({}, c),
      backgroundColor: o.brandDark
    },
    '.light': t({
      '.transparent': t({}, u, {
        backgroundColor: 'transparent'
      }),
      '.bordered': t({}, u)
    }, c, {
      backgroundColor: o.brandLight
    }),
    '.primary': {
      '.bordered': t({}, B),
      backgroundColor: o.buttonPrimaryBg
    },
    '.success': {
      '.bordered': t({}, h),
      backgroundColor: o.buttonSuccessBg
    },
    '.info': {
      '.bordered': t({}, v),
      backgroundColor: o.buttonInfoBg
    },
    '.warning': {
      '.bordered': t({}, N),
      backgroundColor: o.buttonWarningBg
    },
    '.danger': {
      '.bordered': t({}, f),
      backgroundColor: o.buttonDangerBg
    },
    '.block': {
      justifyContent: 'center',
      alignSelf: 'stretch'
    },
    '.full': {
      justifyContent: 'center',
      alignSelf: 'stretch',
      borderRadius: 0
    },
    '.rounded': {
      borderRadius: o.borderRadiusLarge
    },
    '.transparent': t({
      backgroundColor: 'transparent',
      elevation: 0,
      shadowColor: null,
      shadowOffset: null,
      shadowRadius: null,
      shadowOpacity: null
    }, B, {
      '.dark': t({}, c),
      '.danger': t({}, f),
      '.warning': t({}, N),
      '.info': t({}, v),
      '.primary': t({}, B),
      '.success': t({}, h),
      '.light': t({}, u),
      '.disabled': {
        backgroundColor: 'transparent',
        borderColor: o.buttonDisabledBg,
        borderWidth: 2 * o.borderWidth,
        'NativeBase.Text': {
          color: o.buttonDisabledBg
        },
        'NativeBase.Icon': {
          color: o.buttonDisabledBg
        },
        'NativeBase.IconNB': {
          color: o.buttonDisabledBg
        }
      }
    }),
    '.small': {
      height: 30,
      'NativeBase.Text': {
        fontSize: 14
      },
      'NativeBase.Icon': {
        fontSize: 20,
        paddingTop: 0
      },
      'NativeBase.IconNB': {
        fontSize: 20,
        paddingTop: 0
      }
    },
    '.large': {
      height: 60,
      'NativeBase.Text': {
        fontSize: 22
      }
    },
    '.capitalize': {},
    '.vertical': {
      flexDirection: 'column',
      height: null
    },
    'NativeBase.Text': {
      fontFamily: o.buttonFontFamily,
      marginLeft: 0,
      marginRight: 0,
      color: o.inverseTextColor,
      fontSize: o.buttonTextSize,
      paddingHorizontal: 16,
      backgroundColor: 'transparent'
    },
    'NativeBase.Icon': {
      color: o.inverseTextColor,
      fontSize: 24,
      marginHorizontal: 16,
      paddingTop: s === b.PLATFORM.IOS ? 2 : void 0
    },
    'NativeBase.IconNB': {
      color: o.inverseTextColor,
      fontSize: 24,
      marginHorizontal: 16,
      paddingTop: s === b.PLATFORM.IOS ? 2 : void 0
    },
    '.iconLeft': {
      'NativeBase.Text': {
        marginLeft: 0
      },
      'NativeBase.IconNB': {
        marginRight: 0,
        marginLeft: 16
      },
      'NativeBase.Icon': {
        marginRight: 0,
        marginLeft: 16
      }
    },
    '.iconRight': {
      'NativeBase.Text': {
        marginRight: 0
      },
      'NativeBase.IconNB': {
        marginLeft: 0,
        marginRight: 16
      },
      'NativeBase.Icon': {
        marginLeft: 0,
        marginRight: 16
      }
    },
    '.picker': {
      'NativeBase.Text': {
        '.note': {
          fontSize: 16,
          lineHeight: null
        }
      }
    },
    paddingVertical: o.buttonPadding,
    backgroundColor: o.buttonPrimaryBg,
    borderRadius: o.borderRadiusBase,
    borderColor: o.buttonPrimaryBg,
    borderWidth: null,
    height: 45,
    flexDirection: 'row',
    elevation: 2,
    shadowColor: n === b.PLATFORM.MATERIAL ? o.brandDark : void 0,
    shadowOffset: n === b.PLATFORM.MATERIAL ? {
      width: 0,
      height: 2
    } : void 0,
    shadowOpacity: n === b.PLATFORM.MATERIAL ? .2 : void 0,
    shadowRadius: n === b.PLATFORM.MATERIAL ? 1.2 : void 0,
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'flex-start'
  };
};
}
