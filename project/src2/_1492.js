/*!
 * module 1492
 * deps: [2,1455,1458]
 */
export default function __module_1492__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
    }
    return t;
  },
  n = r(d[0]),
  l = r(d[1]),
  c = (t = l) && t.__esModule ? t : {
    default: t
  },
  s = r(d[2]);
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c.default,
    l = t.platform,
    B = {
      'NativeBase.Text': {
        fontSize: t.DefaultFontSize - 3,
        color: t.sTabBarActiveTextColor
      },
      'NativeBase.Icon': {
        fontSize: t.iconFontSize - 10,
        color: t.sTabBarActiveTextColor,
        marginHorizontal: null
      },
      'NativeBase.IconNB': {
        fontSize: t.iconFontSize - 10,
        color: t.sTabBarActiveTextColor
      },
      paddingVertical: null,
      paddingHorizontal: null
    };
  return {
    'NativeBase.Left': {
      'NativeBase.Body': {
        'NativeBase.Text': {
          '.note': {
            color: t.listNoteColor,
            fontWeight: '400',
            marginRight: 20
          }
        },
        flex: 1,
        marginLeft: 10,
        alignItems: null
      },
      'NativeBase.Icon': {
        fontSize: t.iconFontSize
      },
      'NativeBase.IconNB': {
        fontSize: t.iconFontSize
      },
      'NativeBase.Text': {
        marginLeft: 10,
        alignSelf: 'center'
      },
      'NativeBase.Button': {
        '.transparent': o({}, B, {
          paddingRight: t.cardItemPadding + 5
        })
      },
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center'
    },
    '.content': {
      'NativeBase.Text': {
        color: l === s.PLATFORM.IOS ? '#555' : '#222',
        fontSize: t.DefaultFontSize - 2
      }
    },
    '.cardBody': {
      padding: -5,
      'NativeBase.Text': {
        marginTop: 5
      }
    },
    'NativeBase.Body': {
      'NativeBase.Text': {
        '.note': {
          color: t.listNoteColor,
          fontWeight: '200',
          marginRight: 20
        }
      },
      'NativeBase.Button': {
        '.transparent': o({}, B, {
          paddingRight: t.cardItemPadding + 5,
          alignSelf: 'stretch'
        })
      },
      flex: 1,
      alignSelf: 'stretch',
      alignItems: 'flex-start'
    },
    'NativeBase.Right': {
      'NativeBase.Badge': {
        alignSelf: null
      },
      'NativeBase.Button': {
        '.transparent': o({}, B),
        alignSelf: null
      },
      'NativeBase.Icon': {
        alignSelf: null,
        fontSize: t.iconFontSize - 8,
        color: t.cardBorderColor
      },
      'NativeBase.IconNB': {
        alignSelf: null,
        fontSize: t.iconFontSize - 8,
        color: t.cardBorderColor
      },
      'NativeBase.Text': {
        fontSize: t.DefaultFontSize - 1,
        alignSelf: null
      },
      'NativeBase.Thumbnail': {
        alignSelf: null
      },
      'NativeBase.Image': {
        alignSelf: null
      },
      'NativeBase.Radio': {
        alignSelf: null
      },
      'NativeBase.Checkbox': {
        alignSelf: null
      },
      'NativeBase.Switch': {
        alignSelf: null
      },
      flex: .8
    },
    '.header': {
      'NativeBase.Text': {
        fontSize: 16,
        fontWeight: l === s.PLATFORM.IOS ? '600' : '500'
      },
      '.bordered': {
        'NativeBase.Text': {
          color: t.brandPrimary,
          fontWeight: l === s.PLATFORM.IOS ? '600' : '500'
        },
        borderBottomWidth: t.borderWidth
      },
      borderBottomWidth: null,
      paddingVertical: t.cardItemPadding + 5
    },
    '.footer': {
      'NativeBase.Text': {
        fontSize: 16,
        fontWeight: l === s.PLATFORM.IOS ? '600' : '500'
      },
      '.bordered': {
        'NativeBase.Text': {
          color: t.brandPrimary,
          fontWeight: l === s.PLATFORM.IOS ? '600' : '500'
        },
        borderTopWidth: t.borderWidth
      },
      borderBottomWidth: null
    },
    'NativeBase.Text': {
      '.note': {
        color: t.listNoteColor,
        fontWeight: '200'
      }
    },
    'NativeBase.Icon': {
      width: t.iconFontSize + 5,
      fontSize: t.iconFontSize - 2
    },
    'NativeBase.IconNB': {
      width: t.iconFontSize + 5,
      fontSize: t.iconFontSize - 2
    },
    '.bordered': {
      borderBottomWidth: n.StyleSheet.hairlineWidth,
      borderColor: t.cardBorderColor
    },
    '.first': {
      borderTopLeftRadius: t.cardBorderRadius,
      borderTopRightRadius: t.cardBorderRadius
    },
    '.last': {
      borderBottomLeftRadius: t.cardBorderRadius,
      borderBottomRightRadius: t.cardBorderRadius
    },
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: t.cardBorderRadius,
    padding: t.cardItemPadding + 5,
    paddingVertical: t.cardItemPadding,
    backgroundColor: t.cardDefaultBg
  };
};
}
