/*!
 * module 1454
 * deps: [2,1455,1458]
 */
export default function __module_1454__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = r(d[0]),
  n = r(d[1]),
  l = (t = n) && t.__esModule ? t : {
    default: t
  },
  s = r(d[2]);
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.default,
    n = t.platformStyle,
    f = t.platform;
  return {
    '.span': {
      height: 128,
      'NativeBase.Left': {
        alignSelf: 'flex-start'
      },
      'NativeBase.Body': {
        alignSelf: 'flex-end',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingBottom: 26
      },
      'NativeBase.Right': {
        alignSelf: 'flex-start'
      }
    },
    '.hasSubtitle': {
      'NativeBase.Body': {
        'NativeBase.Title': {
          fontSize: t.titleFontSize - 2,
          fontFamily: t.titleFontfamily,
          textAlign: 'center',
          fontWeight: '500',
          paddingBottom: 3
        },
        'NativeBase.Subtitle': {
          fontSize: t.subTitleFontSize,
          fontFamily: t.titleFontfamily,
          color: t.subtitleColor,
          textAlign: 'center'
        }
      }
    },
    '.transparent': {
      backgroundColor: 'transparent',
      borderBottomColor: 'transparent',
      elevation: 0,
      shadowColor: null,
      shadowOffset: null,
      shadowRadius: null,
      shadowOpacity: null,
      paddingTop: f === s.PLATFORM.ANDROID ? o.StatusBar.currentHeight : void 0,
      height: f === s.PLATFORM.ANDROID ? t.toolbarHeight + o.StatusBar.currentHeight : t.toolbarHeight
    },
    '.noShadow': {
      elevation: 0,
      shadowColor: null,
      shadowOffset: null,
      shadowRadius: null,
      shadowOpacity: null
    },
    '.hasTabs': {
      elevation: 0,
      shadowColor: null,
      shadowOffset: null,
      shadowRadius: null,
      shadowOpacity: null,
      borderBottomWidth: null
    },
    '.hasSegment': {
      elevation: 0,
      shadowColor: null,
      shadowOffset: null,
      shadowRadius: null,
      shadowOpacity: null,
      borderBottomWidth: null,
      'NativeBase.Left': {
        flex: .3
      },
      'NativeBase.Right': {
        flex: .3
      },
      'NativeBase.Body': {
        flex: 1,
        'NativeBase.Segment': {
          marginRight: 0,
          alignSelf: 'center',
          'NativeBase.Button': {
            paddingLeft: 0,
            paddingRight: 0
          }
        }
      }
    },
    '.noLeft': {
      'NativeBase.Left': {
        width: f === s.PLATFORM.IOS ? void 0 : 0,
        flex: f === s.PLATFORM.IOS ? 1 : 0
      },
      'NativeBase.Body': {
        'NativeBase.Title': {
          paddingLeft: f === s.PLATFORM.IOS ? void 0 : 10
        },
        'NativeBase.Subtitle': {
          paddingLeft: f === s.PLATFORM.IOS ? void 0 : 10
        }
      }
    },
    'NativeBase.Button': {
      justifyContent: 'center',
      alignSelf: 'center',
      alignItems: 'center',
      '.transparent': {
        'NativeBase.Text': {
          color: t.toolbarBtnTextColor,
          fontWeight: '600'
        },
        'NativeBase.Icon': {
          color: t.toolbarBtnColor
        },
        'NativeBase.IconNB': {
          color: t.toolbarBtnColor
        },
        paddingHorizontal: t.buttonPadding
      },
      paddingHorizontal: 15
    },
    '.searchBar': {
      'NativeBase.Item': {
        'NativeBase.Icon': {
          backgroundColor: 'transparent',
          color: t.dropdownLinkColor,
          fontSize: t.toolbarSearchIconSize,
          alignItems: 'center',
          marginTop: 2,
          paddingRight: 10,
          paddingLeft: 10
        },
        'NativeBase.IconNB': {
          backgroundColor: 'transparent',
          color: null,
          alignSelf: 'center'
        },
        'NativeBase.Input': {
          alignSelf: 'center',
          lineHeight: null,
          height: t.searchBarInputHeight
        },
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'flex-start',
        flex: 1,
        height: t.searchBarHeight,
        borderColor: 'transparent',
        backgroundColor: t.toolbarInputColor
      },
      'NativeBase.Button': {
        '.transparent': {
          'NativeBase.Text': {
            fontWeight: '500'
          },
          paddingHorizontal: null,
          paddingLeft: f === s.PLATFORM.IOS ? 10 : null
        },
        paddingHorizontal: f === s.PLATFORM.IOS ? void 0 : null,
        width: f === s.PLATFORM.IOS ? void 0 : 0,
        height: f === s.PLATFORM.IOS ? void 0 : 0
      }
    },
    '.rounded': {
      'NativeBase.Item': {
        borderRadius: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? 25 : 3
      }
    },
    'NativeBase.Left': {
      'NativeBase.Button': {
        '.hasText': {
          marginLeft: -10,
          height: 30,
          'NativeBase.Icon': {
            color: t.toolbarBtnColor,
            fontSize: t.iconHeaderSize,
            marginTop: 2,
            marginRight: 5,
            marginLeft: 2
          },
          'NativeBase.Text': {
            color: t.toolbarBtnTextColor,
            fontSize: f === s.PLATFORM.IOS ? 17 : 0,
            marginLeft: 7,
            lineHeight: 19.5
          },
          'NativeBase.IconNB': {
            color: t.toolbarBtnColor,
            fontSize: t.iconHeaderSize,
            marginTop: 2,
            marginRight: 5,
            marginLeft: 2
          }
        },
        '.transparent': {
          marginLeft: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? -3 : 0,
          'NativeBase.Icon': {
            color: t.toolbarBtnColor,
            fontSize: f === s.PLATFORM.IOS && t.platformStyle !== s.PLATFORM.MATERIAL ? t.iconHeaderSize + 1 : t.iconHeaderSize,
            marginTop: 0,
            marginRight: 2,
            marginLeft: 1,
            paddingTop: 1
          },
          'NativeBase.IconNB': {
            color: t.toolbarBtnColor,
            fontSize: f === s.PLATFORM.IOS && t.platformStyle !== s.PLATFORM.MATERIAL ? t.iconHeaderSize + 1 : t.iconHeaderSize - 2,
            marginTop: 0,
            marginRight: 2,
            marginLeft: 1,
            paddingTop: 1
          },
          'NativeBase.Text': {
            color: t.toolbarBtnTextColor,
            fontSize: f === s.PLATFORM.IOS ? 17 : 14,
            top: f === s.PLATFORM.IOS ? 1 : -1.5,
            paddingLeft: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? 2 : 5,
            paddingRight: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? void 0 : 10
          },
          backgroundColor: 'transparent',
          borderColor: null,
          elevation: 0,
          shadowColor: null,
          shadowOffset: null,
          shadowRadius: null,
          shadowOpacity: null
        },
        'NativeBase.Icon': {
          color: t.toolbarBtnColor
        },
        'NativeBase.IconNB': {
          color: t.toolbarBtnColor
        },
        alignSelf: null,
        paddingRight: t.buttonPadding,
        paddingLeft: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? 4 : 8
      },
      flex: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? 1 : .4,
      alignSelf: 'center',
      alignItems: 'flex-start'
    },
    'NativeBase.Body': {
      flex: 1,
      alignItems: f === s.PLATFORM.IOS && n !== s.PLATFORM.MATERIAL ? 'center' : 'flex-start',
      alignSelf: 'center',
      'NativeBase.Segment': {
        borderWidth: 0,
        alignSelf: 'flex-end',
        marginRight: f === s.PLATFORM.IOS ? -40 : -55
      },
      'NativeBase.Button': {
        alignSelf: 'center',
        '.transparent': {
          backgroundColor: 'transparent'
        },
        'NativeBase.Icon': {
          color: t.toolbarBtnColor
        },
        'NativeBase.IconNB': {
          color: t.toolbarBtnColor
        },
        'NativeBase.Text': {
          color: t.inverseTextColor,
          backgroundColor: 'transparent'
        }
      }
    },
    'NativeBase.Right': {
      'NativeBase.Button': {
        '.hasText': {
          height: 30,
          'NativeBase.Icon': {
            color: t.toolbarBtnColor,
            fontSize: t.iconHeaderSize - 2,
            marginTop: 2,
            marginRight: 2,
            marginLeft: 5
          },
          'NativeBase.Text': {
            color: t.toolbarBtnTextColor,
            fontSize: f === s.PLATFORM.IOS ? 17 : 14,
            lineHeight: 19.5
          },
          'NativeBase.IconNB': {
            color: t.toolbarBtnColor,
            fontSize: t.iconHeaderSize - 2,
            marginTop: 2,
            marginRight: 2,
            marginLeft: 5
          }
        },
        '.transparent': {
          marginRight: f === s.PLATFORM.IOS ? -9 : -5,
          paddingLeft: 15,
          paddingRight: 12,
          paddingHorizontal: 15,
          borderRadius: 50,
          'NativeBase.Icon': {
            color: t.toolbarBtnColor,
            fontSize: t.iconHeaderSize - 2,
            marginTop: 0,
            marginLeft: 2,
            marginRight: 0
          },
          'NativeBase.IconNB': {
            color: t.toolbarBtnColor,
            fontSize: t.iconHeaderSize - 2,
            marginTop: 0,
            marginLeft: 2,
            marginRight: 0
          },
          'NativeBase.Text': {
            color: t.toolbarBtnTextColor,
            fontSize: f === s.PLATFORM.IOS ? 17 : 14,
            top: f === s.PLATFORM.IOS ? 1 : -1.5,
            paddingRight: f === s.PLATFORM.IOS && t.platformStyle !== s.PLATFORM.MATERIAL ? 0 : void 0
          },
          backgroundColor: 'transparent',
          borderColor: null,
          elevation: 0,
          shadowColor: null,
          shadowOffset: null,
          shadowRadius: null,
          shadowOpacity: null
        },
        'NativeBase.Icon': {
          color: t.toolbarBtnColor
        },
        'NativeBase.IconNB': {
          color: t.toolbarBtnColor
        },
        alignSelf: null,
        paddingHorizontal: t.buttonPadding
      },
      flex: 1,
      alignSelf: 'center',
      alignItems: 'flex-end',
      flexDirection: 'row',
      justifyContent: 'flex-end'
    },
    backgroundColor: t.toolbarDefaultBg,
    flexDirection: 'row',
    paddingLeft: f === s.PLATFORM.IOS && t.platformStyle !== s.PLATFORM.MATERIAL ? 6 : 10,
    paddingRight: 10,
    justifyContent: 'center',
    borderBottomWidth: f === s.PLATFORM.IOS ? 1 / o.PixelRatio.getPixelSizeForLayoutSize(1) : 0,
    borderBottomColor: t.toolbarDefaultBorder,
    height: t.platform === s.PLATFORM.IOS && t.platformStyle === s.PLATFORM.MATERIAL ? t.toolbarHeight + 10 : t.toolbarHeight,
    elevation: 3,
    shadowColor: n === s.PLATFORM.MATERIAL ? '#000' : void 0,
    shadowOffset: n === s.PLATFORM.MATERIAL ? {
      width: 0,
      height: 2
    } : void 0,
    shadowOpacity: n === s.PLATFORM.MATERIAL ? .2 : void 0,
    shadowRadius: n === s.PLATFORM.MATERIAL ? 1.2 : void 0,
    top: 0,
    left: 0,
    right: 0
  };
};
}
