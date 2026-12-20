/*!
 * module 197
 * deps: [8,12,198,2,77,188,80,189,78]
 */
export default function __module_197__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = t(r(d[1])),
  s = t(r(d[2])),
  n = r(d[3]),
  l = {
    uiViewClassName: 'RCTView',
    baseModuleName: null,
    Manager: 'ViewManager',
    Commands: {},
    Constants: {},
    bubblingEventTypes: (0, o.default)({}, s.default.bubblingEventTypes, {
      topBlur: {
        phasedRegistrationNames: {
          bubbled: 'onBlur',
          captured: 'onBlurCapture'
        }
      },
      topChange: {
        phasedRegistrationNames: {
          bubbled: 'onChange',
          captured: 'onChangeCapture'
        }
      },
      topEndEditing: {
        phasedRegistrationNames: {
          bubbled: 'onEndEditing',
          captured: 'onEndEditingCapture'
        }
      },
      topFocus: {
        phasedRegistrationNames: {
          bubbled: 'onFocus',
          captured: 'onFocusCapture'
        }
      },
      topKeyPress: {
        phasedRegistrationNames: {
          bubbled: 'onKeyPress',
          captured: 'onKeyPressCapture'
        }
      },
      topPress: {
        phasedRegistrationNames: {
          bubbled: 'onPress',
          captured: 'onPressCapture'
        }
      },
      topSubmitEditing: {
        phasedRegistrationNames: {
          bubbled: 'onSubmitEditing',
          captured: 'onSubmitEditingCapture'
        }
      },
      topTouchCancel: {
        phasedRegistrationNames: {
          bubbled: 'onTouchCancel',
          captured: 'onTouchCancelCapture'
        }
      },
      topTouchEnd: {
        phasedRegistrationNames: {
          bubbled: 'onTouchEnd',
          captured: 'onTouchEndCapture'
        }
      },
      topTouchMove: {
        phasedRegistrationNames: {
          bubbled: 'onTouchMove',
          captured: 'onTouchMoveCapture'
        }
      },
      topTouchStart: {
        phasedRegistrationNames: {
          bubbled: 'onTouchStart',
          captured: 'onTouchStartCapture'
        }
      }
    }),
    directEventTypes: (0, o.default)({}, s.default.directEventTypes, {
      topAccessibilityAction: {
        registrationName: 'onAccessibilityAction'
      },
      topAccessibilityEscape: {
        registrationName: 'onAccessibilityEscape'
      },
      topAccessibilityTap: {
        registrationName: 'onAccessibilityTap'
      },
      topLayout: {
        registrationName: 'onLayout'
      },
      topMagicTap: {
        registrationName: 'onMagicTap'
      },
      onGestureHandlerEvent: {
        registrationName: 'onGestureHandlerEvent'
      },
      onGestureHandlerStateChange: {
        registrationName: 'onGestureHandlerStateChange'
      }
    }),
    validAttributes: (0, o.default)({}, s.default.validAttributes, {
      accessibilityActions: !0,
      accessibilityElementsHidden: !0,
      accessibilityHint: !0,
      accessibilityIgnoresInvertColors: !0,
      accessibilityLabel: !0,
      accessibilityLiveRegion: !0,
      accessibilityRole: !0,
      accessibilityStates: !0,
      accessibilityState: !0,
      accessibilityValue: !0,
      accessibilityViewIsModal: !0,
      accessible: !0,
      alignContent: !0,
      alignItems: !0,
      alignSelf: !0,
      aspectRatio: !0,
      backfaceVisibility: !0,
      backgroundColor: {
        process: r(d[4])
      },
      borderBottomColor: {
        process: r(d[4])
      },
      borderBottomEndRadius: !0,
      borderBottomLeftRadius: !0,
      borderBottomRightRadius: !0,
      borderBottomStartRadius: !0,
      borderBottomWidth: !0,
      borderColor: {
        process: r(d[4])
      },
      borderEndColor: {
        process: r(d[4])
      },
      borderEndWidth: !0,
      borderLeftColor: {
        process: r(d[4])
      },
      borderLeftWidth: !0,
      borderRadius: !0,
      borderRightColor: {
        process: r(d[4])
      },
      borderRightWidth: !0,
      borderStartColor: {
        process: r(d[4])
      },
      borderStartWidth: !0,
      borderStyle: !0,
      borderTopColor: {
        process: r(d[4])
      },
      borderTopEndRadius: !0,
      borderTopLeftRadius: !0,
      borderTopRightRadius: !0,
      borderTopStartRadius: !0,
      borderTopWidth: !0,
      borderWidth: !0,
      bottom: !0,
      clickable: !0,
      collapsable: !0,
      direction: !0,
      display: !0,
      elevation: !0,
      end: !0,
      flex: !0,
      flexBasis: !0,
      flexDirection: !0,
      flexGrow: !0,
      flexShrink: !0,
      flexWrap: !0,
      height: !0,
      hitSlop: {
        diff: r(d[5])
      },
      importantForAccessibility: !0,
      justifyContent: !0,
      left: !0,
      margin: !0,
      marginBottom: !0,
      marginEnd: !0,
      marginHorizontal: !0,
      marginLeft: !0,
      marginRight: !0,
      marginStart: !0,
      marginTop: !0,
      marginVertical: !0,
      maxHeight: !0,
      maxWidth: !0,
      minHeight: !0,
      minWidth: !0,
      nativeID: !0,
      needsOffscreenAlphaCompositing: !0,
      onAccessibilityAction: !0,
      onAccessibilityEscape: !0,
      onAccessibilityTap: !0,
      onLayout: !0,
      onMagicTap: !0,
      opacity: !0,
      overflow: !0,
      padding: !0,
      paddingBottom: !0,
      paddingEnd: !0,
      paddingHorizontal: !0,
      paddingLeft: !0,
      paddingRight: !0,
      paddingStart: !0,
      paddingTop: !0,
      paddingVertical: !0,
      pointerEvents: !0,
      position: !0,
      removeClippedSubviews: !0,
      renderToHardwareTextureAndroid: !0,
      right: !0,
      rotation: !0,
      scaleX: !0,
      scaleY: !0,
      shadowColor: {
        process: r(d[4])
      },
      shadowOffset: {
        diff: r(d[6])
      },
      shadowOpacity: !0,
      shadowRadius: !0,
      shouldRasterizeIOS: !0,
      start: !0,
      style: {
        alignContent: !0,
        alignItems: !0,
        alignSelf: !0,
        aspectRatio: !0,
        backfaceVisibility: !0,
        backgroundColor: {
          process: r(d[4])
        },
        borderBottomColor: {
          process: r(d[4])
        },
        borderBottomEndRadius: !0,
        borderBottomLeftRadius: !0,
        borderBottomRightRadius: !0,
        borderBottomStartRadius: !0,
        borderBottomWidth: !0,
        borderColor: {
          process: r(d[4])
        },
        borderEndColor: {
          process: r(d[4])
        },
        borderEndWidth: !0,
        borderLeftColor: {
          process: r(d[4])
        },
        borderLeftWidth: !0,
        borderRadius: !0,
        borderRightColor: {
          process: r(d[4])
        },
        borderRightWidth: !0,
        borderStartColor: {
          process: r(d[4])
        },
        borderStartWidth: !0,
        borderStyle: !0,
        borderTopColor: {
          process: r(d[4])
        },
        borderTopEndRadius: !0,
        borderTopLeftRadius: !0,
        borderTopRightRadius: !0,
        borderTopStartRadius: !0,
        borderTopWidth: !0,
        borderWidth: !0,
        bottom: !0,
        color: {
          process: r(d[4])
        },
        decomposedMatrix: !0,
        direction: !0,
        display: !0,
        elevation: !0,
        end: !0,
        flex: !0,
        flexBasis: !0,
        flexDirection: !0,
        flexGrow: !0,
        flexShrink: !0,
        flexWrap: !0,
        fontFamily: !0,
        fontSize: !0,
        fontStyle: !0,
        fontVariant: !0,
        fontWeight: !0,
        height: !0,
        includeFontPadding: !0,
        justifyContent: !0,
        left: !0,
        letterSpacing: !0,
        lineHeight: !0,
        margin: !0,
        marginBottom: !0,
        marginEnd: !0,
        marginHorizontal: !0,
        marginLeft: !0,
        marginRight: !0,
        marginStart: !0,
        marginTop: !0,
        marginVertical: !0,
        maxHeight: !0,
        maxWidth: !0,
        minHeight: !0,
        minWidth: !0,
        opacity: !0,
        overflow: !0,
        overlayColor: {
          process: r(d[4])
        },
        padding: !0,
        paddingBottom: !0,
        paddingEnd: !0,
        paddingHorizontal: !0,
        paddingLeft: !0,
        paddingRight: !0,
        paddingStart: !0,
        paddingTop: !0,
        paddingVertical: !0,
        position: !0,
        resizeMode: !0,
        right: !0,
        rotation: !0,
        scaleX: !0,
        scaleY: !0,
        shadowColor: {
          process: r(d[4])
        },
        shadowOffset: {
          diff: r(d[6])
        },
        shadowOpacity: !0,
        shadowRadius: !0,
        start: !0,
        textAlign: !0,
        textAlignVertical: !0,
        textDecorationColor: {
          process: r(d[4])
        },
        textDecorationLine: !0,
        textDecorationStyle: !0,
        textShadowColor: {
          process: r(d[4])
        },
        textShadowOffset: !0,
        textShadowRadius: !0,
        textTransform: !0,
        tintColor: {
          process: r(d[4])
        },
        top: !0,
        transform: 'ios' === n.Platform.OS ? {
          diff: r(d[7])
        } : {
          process: r(d[8])
        },
        transformMatrix: !0,
        translateX: !0,
        translateY: !0,
        width: !0,
        writingDirection: !0,
        zIndex: !0
      },
      testID: !0,
      top: !0,
      transform: 'ios' === n.Platform.OS ? {
        diff: r(d[7])
      } : {
        process: r(d[8])
      },
      translateX: !0,
      translateY: !0,
      width: !0,
      zIndex: !0
    })
  };
m.exports = l;

}
