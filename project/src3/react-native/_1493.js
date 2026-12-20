/*!
 * module 1493
 * deps: [2,1494,1455,1458]
 */
export default function __module_1493__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
    }
    return t;
  },
  o = r(d[0]),
  n = B(r(d[1])),
  l = B(r(d[2])),
  s = r(d[3]);
function B(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
e.default = function () {
  var B = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.default,
    c = B.platform,
    f = {
      'NativeBase.Text': {
        color: B.listItemSelected
      },
      'NativeBase.Icon': {
        color: B.listItemSelected
      }
    };
  return {
    'NativeBase.InputGroup': {
      'NativeBase.Icon': {
        paddingRight: 5
      },
      'NativeBase.IconNB': {
        paddingRight: 5
      },
      'NativeBase.Input': {
        paddingHorizontal: 5
      },
      flex: 1,
      borderWidth: null,
      margin: -10,
      borderBottomColor: 'transparent'
    },
    '.searchBar': {
      'NativeBase.Item': {
        'NativeBase.Icon': {
          backgroundColor: 'transparent',
          color: B.dropdownLinkColor,
          fontSize: c === s.PLATFORM.IOS ? B.iconFontSize - 10 : B.iconFontSize - 5,
          alignItems: 'center',
          marginTop: 2,
          paddingRight: 8
        },
        'NativeBase.IconNB': {
          backgroundColor: 'transparent',
          color: null,
          alignSelf: 'center'
        },
        'NativeBase.Input': {
          alignSelf: 'center'
        },
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flex: 1,
        height: c === s.PLATFORM.IOS ? 30 : 40,
        borderColor: 'transparent',
        backgroundColor: '#fff',
        borderRadius: 5
      },
      'NativeBase.Button': {
        '.transparent': {
          'NativeBase.Text': {
            fontWeight: '500'
          },
          paddingHorizontal: null,
          paddingLeft: c === s.PLATFORM.IOS ? 10 : null
        },
        paddingHorizontal: c === s.PLATFORM.IOS ? void 0 : null,
        width: c === s.PLATFORM.IOS ? void 0 : 0,
        height: c === s.PLATFORM.IOS ? void 0 : 0
      },
      backgroundColor: B.toolbarInputColor,
      padding: 10,
      marginLeft: null
    },
    'NativeBase.CheckBox': {
      marginLeft: -10,
      marginRight: 10
    },
    '.first': {
      '.itemHeader': {
        paddingTop: B.listItemPadding + 3
      }
    },
    '.itemHeader': {
      '.first': {
        paddingTop: B.listItemPadding + 3
      },
      borderBottomWidth: c === s.PLATFORM.IOS ? B.borderWidth : null,
      marginLeft: null,
      padding: B.listItemPadding,
      paddingLeft: B.listItemPadding + 5,
      paddingTop: c === s.PLATFORM.IOS ? B.listItemPadding + 25 : void 0,
      paddingBottom: c === s.PLATFORM.ANDROID ? B.listItemPadding + 20 : void 0,
      flexDirection: 'row',
      borderColor: B.listBorderColor,
      'NativeBase.Text': {
        fontSize: 14,
        color: c === s.PLATFORM.IOS ? void 0 : B.listNoteColor
      }
    },
    '.itemDivider': {
      borderBottomWidth: null,
      marginLeft: null,
      padding: B.listItemPadding,
      paddingLeft: B.listItemPadding + 5,
      backgroundColor: B.listDividerBg,
      flexDirection: 'row',
      borderColor: B.listBorderColor
    },
    '.selected': t({
      'NativeBase.Left': t({}, f),
      'NativeBase.Body': t({}, f),
      'NativeBase.Right': t({}, f)
    }, f),
    'NativeBase.Left': {
      'NativeBase.Body': {
        'NativeBase.Text': {
          '.note': {
            color: B.listNoteColor,
            fontWeight: '200'
          },
          fontWeight: '600'
        },
        marginLeft: 10,
        alignItems: null,
        alignSelf: null
      },
      'NativeBase.Icon': {
        width: B.iconFontSize - 10,
        fontSize: B.iconFontSize - 10
      },
      'NativeBase.IconNB': {
        width: B.iconFontSize - 10,
        fontSize: B.iconFontSize - 10
      },
      'NativeBase.Text': {
        alignSelf: 'center'
      },
      flexDirection: 'row'
    },
    'NativeBase.Body': {
      'NativeBase.Text': {
        marginHorizontal: B.listItemPadding,
        '.note': {
          color: B.listNoteColor,
          fontWeight: '200'
        }
      },
      alignSelf: null,
      alignItems: null
    },
    'NativeBase.Right': {
      'NativeBase.Badge': {
        alignSelf: null
      },
      'NativeBase.PickerNB': {
        'NativeBase.Button': {
          marginRight: -15,
          'NativeBase.Text': {
            color: B.topTabBarActiveTextColor
          }
        }
      },
      'NativeBase.Button': {
        alignSelf: null,
        '.transparent': {
          'NativeBase.Text': {
            color: B.topTabBarActiveTextColor
          }
        }
      },
      'NativeBase.Icon': {
        alignSelf: null,
        fontSize: B.iconFontSize - 8,
        color: '#c9c8cd'
      },
      'NativeBase.IconNB': {
        alignSelf: null,
        fontSize: B.iconFontSize - 8,
        color: '#c9c8cd'
      },
      'NativeBase.Text': {
        '.note': {
          color: B.listNoteColor,
          fontWeight: '200'
        },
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
      padding: null,
      flex: .28
    },
    'NativeBase.Text': {
      '.note': {
        color: B.listNoteColor,
        fontWeight: '200'
      },
      alignSelf: 'center'
    },
    '.last': {
      marginLeft: -(B.listItemPadding + 5),
      paddingLeft: 2 * (B.listItemPadding + 5),
      top: 1
    },
    '.avatar': {
      'NativeBase.Left': {
        flex: 0,
        alignSelf: 'flex-start',
        paddingTop: 14
      },
      'NativeBase.Body': {
        'NativeBase.Text': {
          marginLeft: null
        },
        flex: 1,
        paddingVertical: B.listItemPadding,
        borderBottomWidth: B.borderWidth,
        borderColor: B.listBorderColor,
        marginLeft: B.listItemPadding + 5
      },
      'NativeBase.Right': {
        'NativeBase.Text': {
          '.note': {
            fontSize: B.noteFontSize - 2
          }
        },
        flex: 0,
        paddingRight: B.listItemPadding + 5,
        alignSelf: 'stretch',
        paddingVertical: B.listItemPadding,
        borderBottomWidth: B.borderWidth,
        borderColor: B.listBorderColor
      },
      '.noBorder': {
        'NativeBase.Body': {
          borderBottomWidth: null
        },
        'NativeBase.Right': {
          borderBottomWidth: null
        }
      },
      borderBottomWidth: null,
      paddingVertical: null,
      paddingRight: null
    },
    '.thumbnail': {
      'NativeBase.Left': {
        flex: 0
      },
      'NativeBase.Body': {
        'NativeBase.Text': {
          marginLeft: null
        },
        flex: 1,
        paddingVertical: B.listItemPadding + 8,
        borderBottomWidth: B.borderWidth,
        borderColor: B.listBorderColor,
        marginLeft: B.listItemPadding + 5
      },
      'NativeBase.Right': {
        'NativeBase.Button': {
          '.transparent': {
            'NativeBase.Text': {
              fontSize: B.listNoteSize,
              color: B.sTabBarActiveTextColor
            }
          },
          height: null
        },
        flex: 0,
        justifyContent: 'center',
        alignSelf: 'stretch',
        paddingRight: B.listItemPadding + 5,
        paddingVertical: B.listItemPadding + 5,
        borderBottomWidth: B.borderWidth,
        borderColor: B.listBorderColor
      },
      '.noBorder': {
        'NativeBase.Body': {
          borderBottomWidth: null
        },
        'NativeBase.Right': {
          borderBottomWidth: null
        }
      },
      borderBottomWidth: null,
      paddingVertical: null,
      paddingRight: null
    },
    '.icon': {
      '.last': {
        'NativeBase.Body': {
          borderBottomWidth: null
        },
        'NativeBase.Right': {
          borderBottomWidth: null
        },
        borderBottomWidth: B.borderWidth,
        borderColor: B.listBorderColor
      },
      'NativeBase.Left': {
        'NativeBase.Button': {
          'NativeBase.IconNB': {
            marginHorizontal: null,
            fontSize: B.iconFontSize - 5
          },
          'NativeBase.Icon': {
            marginHorizontal: null,
            fontSize: B.iconFontSize - 8
          },
          alignSelf: 'center',
          height: 29,
          width: 29,
          borderRadius: 6,
          paddingVertical: null,
          paddingHorizontal: null,
          alignItems: 'center',
          justifyContent: 'center'
        },
        'NativeBase.Icon': {
          width: B.iconFontSize - 5,
          fontSize: B.iconFontSize - 2
        },
        'NativeBase.IconNB': {
          width: B.iconFontSize - 5,
          fontSize: B.iconFontSize - 2
        },
        paddingRight: B.listItemPadding + 5,
        flex: 0,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center'
      },
      'NativeBase.Body': {
        'NativeBase.Text': {
          marginLeft: null,
          fontSize: 17
        },
        flex: 1,
        height: 44,
        justifyContent: 'center',
        borderBottomWidth: 1 / o.PixelRatio.getPixelSizeForLayoutSize(1),
        borderColor: B.listBorderColor
      },
      'NativeBase.Right': {
        'NativeBase.Text': {
          textAlign: 'center',
          color: '#8F8E95',
          fontSize: 17
        },
        'NativeBase.IconNB': {
          color: '#C8C7CC',
          fontSize: B.iconFontSize - 10,
          alignSelf: 'center',
          paddingLeft: 10,
          paddingTop: 3
        },
        'NativeBase.Icon': {
          color: '#C8C7CC',
          fontSize: B.iconFontSize - 10,
          alignSelf: 'center',
          paddingLeft: 10,
          paddingTop: 3
        },
        'NativeBase.Switch': {
          marginRight: o.Platform.OS === s.PLATFORM.IOS ? void 0 : -5,
          alignSelf: null
        },
        'NativeBase.PickerNB': t({}, (0, n.default)()),
        flexDirection: 'row',
        alignItems: 'center',
        flex: 0,
        alignSelf: 'stretch',
        height: 44,
        justifyContent: 'flex-end',
        borderBottomWidth: 1 / o.PixelRatio.getPixelSizeForLayoutSize(1),
        borderColor: B.listBorderColor,
        paddingRight: B.listItemPadding + 5
      },
      '.noBorder': {
        'NativeBase.Body': {
          borderBottomWidth: null
        },
        'NativeBase.Right': {
          borderBottomWidth: null
        }
      },
      borderBottomWidth: null,
      paddingVertical: null,
      paddingRight: null,
      height: 44,
      justifyContent: 'center'
    },
    '.noBorder': {
      borderBottomWidth: null
    },
    '.noIndent': {
      marginLeft: null,
      padding: B.listItemPadding,
      paddingLeft: B.listItemPadding + 6
    },
    alignItems: 'center',
    flexDirection: 'row',
    paddingRight: B.listItemPadding + 6,
    paddingVertical: B.listItemPadding + 3,
    marginLeft: B.listItemPadding + 6,
    borderBottomWidth: 1 / o.PixelRatio.getPixelSizeForLayoutSize(1),
    backgroundColor: B.listBg,
    borderColor: B.listBorderColor
  };
};
}
