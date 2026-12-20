/*!
 * module 1549
 * deps: [55,2,1433,1430,1455,1458,1510,1502,1509]
 */
export default function __module_1549__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Fab = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  },
  o = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var s = o[n];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s);
      }
    }
    return function (o, n, s) {
      return n && t(o.prototype, n), s && t(o, s), o;
    };
  }(),
  n = r(d[0]),
  s = y(n),
  u = r(d[1]),
  l = r(d[2]),
  f = r(d[3]),
  h = y(r(d[4])),
  c = r(d[5]),
  p = y(r(d[6])),
  b = y(r(d[7])),
  v = r(d[8]);
function y(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function O(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function T(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function S(t, o) {
  if ("function" != typeof o && null !== o) throw new TypeError("Super expression must either be null or a function, not " + typeof o);
  t.prototype = Object.create(o && o.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(t, o) : t.__proto__ = o);
}
var P = 'down',
  A = 'left',
  _ = 'right',
  w = 'up',
  B = {
    BOTTOM_LEFT: 'bottomLeft',
    BOTTOM_RIGHT: 'bottomRight',
    TOP_LEFT: 'topLeft',
    TOP_RIGHT: 'topRight'
  },
  F = u.Animated.createAnimatedComponent(v.Button),
  R = function (f) {
    function b(t) {
      O(this, b);
      var o = T(this, (b.__proto__ || Object.getPrototypeOf(b)).call(this, t));
      return o.prepareButtonProps = function (t) {
        var o = (0, l.clone)(t.props);
        delete o.style;
        return (0, p.default)(o, {});
      }, o.fabTopValue = function (t) {
        return t === B.TOP_LEFT ? {
          top: h.default.fabDefaultPosition,
          bottom: void 0,
          left: h.default.fabDefaultPosition,
          right: void 0
        } : t === B.BOTTOM_RIGHT ? {
          top: void 0,
          bottom: h.default.fabDefaultPosition,
          left: void 0,
          right: h.default.fabDefaultPosition
        } : t === B.BOTTOM_LEFT ? {
          top: void 0,
          bottom: h.default.fabDefaultPosition,
          left: h.default.fabDefaultPosition,
          right: void 0
        } : t === B.TOP_RIGHT ? {
          top: h.default.fabDefaultPosition,
          bottom: void 0,
          left: void 0,
          right: h.default.fabDefaultPosition
        } : null;
      }, o.containerHeight = new u.Animated.Value(h.default.fabWidth), o.containerWidth = new u.Animated.Value(0), o.buttonScale = new u.Animated.Value(0), o.state = {
        buttons: void 0,
        active: !1
      }, o;
    }
    return S(b, n.Component), o(b, [{
      key: 'componentDidMount',
      value: function () {
        var t = this,
          o = s.default.Children.toArray(this.props.children),
          n = (0, l.remove)(o, function (t) {
            return 'Styled(Button)' === t.type.displayName || null;
          });
        this.setState({
          buttons: n.length
        }), this.activeTimer = setTimeout(function () {
          t.setState({
            active: t.props.active
          });
        }, 0);
      }
    }, {
      key: 'componentWillUnmount',
      value: function () {
        this.activeTimer && clearTimeout(this.activeTimer);
      }
    }, {
      key: 'getOtherButtonStyle',
      value: function (t, o) {
        var n = this.props,
          s = n.active,
          f = n.direction,
          h = {
            top: f ? this.fabOtherBtns(f, o).top : void 0,
            left: f ? this.fabOtherBtns(f, o).left : 8,
            right: f ? this.fabOtherBtns(f, o).right : 0,
            bottom: f ? this.fabOtherBtns(f, o).bottom : !1 === s ? (u.Platform.OS, c.PLATFORM.IOS, 8) : 50 * o + 50
          };
        return (0, l.merge)(this.getInitialStyle().buttonStyle, u.StyleSheet.flatten(t.props.style), h);
      }
    }, {
      key: 'getContainerStyle',
      value: function () {
        return (0, l.merge)(this.getInitialStyle().container, this.props.containerStyle);
      }
    }, {
      key: 'getInitialStyle',
      value: function (o) {
        var n = this.props,
          s = n.direction,
          l = n.position;
        return {
          fab: {
            height: h.default.fabWidth,
            width: h.default.fabWidth,
            borderRadius: h.default.fabBorderRadius,
            elevation: h.default.fabElevation,
            shadowColor: h.default.fabShadowColor,
            shadowOffset: {
              width: h.default.fabShadowOffsetWidth,
              height: h.default.fabShadowOffsetHeight
            },
            shadowOpacity: h.default.fabShadowOpacity,
            justifyContent: 'center',
            alignItems: 'center',
            shadowRadius: h.default.fabShadowRadius,
            position: 'absolute',
            bottom: h.default.fabBottom,
            backgroundColor: h.default.fabBackgroundColor
          },
          container: {
            position: 'absolute',
            top: l ? this.fabTopValue(l).top : void 0,
            bottom: l ? this.fabTopValue(l).bottom : h.default.fabContainerBottom,
            right: l ? this.fabTopValue(l).right : h.default.fabContainerBottom,
            left: l ? this.fabTopValue(l).left : void 0,
            width: h.default.fabWidth,
            height: this.containerHeight,
            flexDirection: s && (s === A || s === _) ? 'row' : 'column',
            alignItems: 'center'
          },
          iconStyle: t({
            color: h.default.fabIconColor,
            fontSize: h.default.fabIconSize,
            lineHeight: u.Platform.OS === c.PLATFORM.IOS ? 27 : void 0
          }, o),
          buttonStyle: {
            position: 'absolute',
            height: h.default.fabButtonHeight,
            width: h.default.fabButtonHeight,
            left: h.default.fabButtonLeft,
            borderRadius: h.default.fabButtonBorderRadius,
            transform: this.state.active ? [{
              scale: new u.Animated.Value(1)
            }] : [{
              scale: this.buttonScale
            }],
            marginBottom: h.default.fabButtonMarginBottom,
            backgroundColor: h.default.fabBackgroundColor
          }
        };
      }
    }, {
      key: 'fabOtherBtns',
      value: function (t, o) {
        var n = this.props.active;
        return t === w ? {
          top: void 0,
          bottom: !1 === n ? u.Platform.OS === c.PLATFORM.IOS ? 50 : 5 : 50 * o + 65,
          left: 8,
          right: 0
        } : t === A ? {
          top: 8,
          bottom: 0,
          left: !1 === n ? (u.Platform.OS, c.PLATFORM.IOS, 8) : -(50 * o + h.default.fabWidth + 2),
          right: 0
        } : t === P ? {
          top: !1 === n ? u.Platform.OS === c.PLATFORM.IOS ? 50 : 8 : 50 * o + 73,
          bottom: 0,
          left: 8,
          right: 0
        } : t === _ ? {
          top: 8,
          bottom: 0,
          left: !1 === n ? u.Platform.OS === c.PLATFORM.IOS ? 50 : 8 : 50 * o + 73,
          right: 0
        } : null;
      }
    }, {
      key: 'prepareFabProps',
      value: function () {
        var t = {
            style: this.getInitialStyle().fab
          },
          o = (0, l.clone)(this.props);
        return delete o.onPress, (0, p.default)(o, t);
      }
    }, {
      key: 'upAnimate',
      value: function () {
        this.props.active ? (this.setState({
          active: !1
        }), u.Animated.spring(this.containerHeight, {
          toValue: h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 0,
          useNativeDriver: !0
        }).start()) : (u.Animated.spring(this.containerHeight, {
          toValue: 51.3 * this.state.buttons + h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 1,
          useNativeDriver: !0
        }).start());
      }
    }, {
      key: 'leftAnimate',
      value: function () {
        this.props.active ? (this.setState({
          active: !1
        }), u.Animated.spring(this.containerHeight, {
          toValue: h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 0,
          useNativeDriver: !0
        }).start()) : (u.Animated.spring(this.containerWidth, {
          toValue: 51.3 * this.state.buttons + h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 1,
          useNativeDriver: !0
        }).start());
      }
    }, {
      key: 'rightAnimate',
      value: function () {
        this.props.active ? (this.setState({
          active: !1
        }), u.Animated.spring(this.containerHeight, {
          toValue: h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 0,
          useNativeDriver: !0
        }).start()) : (u.Animated.spring(this.containerWidth, {
          toValue: 51.3 * this.state.buttons + h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 1,
          useNativeDriver: !0
        }).start());
      }
    }, {
      key: 'downAnimate',
      value: function () {
        this.props.active ? (this.setState({
          active: !1
        }), u.Animated.spring(this.containerHeight, {
          toValue: h.default.fabWidth
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 0,
          useNativeDriver: !0
        }).start()) : (u.Animated.spring(this.containerHeight, {
          toValue: h.default.fabWidth,
          useNativeDriver: !1
        }).start(), u.Animated.spring(this.buttonScale, {
          toValue: 1,
          useNativeDriver: !0
        }).start());
      }
    }, {
      key: '_animate',
      value: function () {
        var t = this.props,
          o = t.direction,
          n = t.position;
        o ? o === w ? n === B.TOP_LEFT || n === B.TOP_RIGHT ? console.warn('Passing direction = up with position = topLeft/topRight is not suggested.') : this.upAnimate() : o === A ? n === B.TOP_LEFT || n === B.BOTTOM_LEFT ? console.warn('Passing direction = left with position = topLeft/bottomLeft is not suggested.') : this.leftAnimate() : o === _ ? n === B.TOP_RIGHT || n === B.BOTTOM_RIGHT ? console.warn('Passing direction = right with position = topRight/bottomRight is not suggested.') : this.rightAnimate() : o === P && (n === B.BOTTOM_LEFT || n === B.BOTTOM_RIGHT ? console.warn('Passing direction = down with position = bottomLeft/bottomRight is not suggested.') : this.downAnimate()) : this.upAnimate();
      }
    }, {
      key: 'fabOnPress',
      value: function () {
        var t = this;
        this.props.onPress && (this.props.onPress(), this._animate(), this.activeTimer = setTimeout(function () {
          t.setState({
            active: t.props.active
          });
        }, 100));
      }
    }, {
      key: 'renderButtons',
      value: function () {
        var o = this,
          n = [];
        return s.default.Children.toArray(this.props.children).slice(1).map(function (u, l) {
          return n.push(s.default.createElement(F, t({
            style: o.getOtherButtonStyle(u, l)
          }, o.prepareButtonProps(u, l), {
            fabButton: !0,
            key: l,
            __source: {
              fileName: "src/basic/Fab.js",
              lineNumber: 434
            }
          }), u.props.children));
        }), n;
      }
    }, {
      key: 'renderFab',
      value: function () {
        var t = s.default.Children.toArray(this.props.children);
        return (0, l.remove)(t, function (t) {
          return 'Styled(Button)' === t.type.displayName || null;
        }), s.default.cloneElement(t[0], {
          style: this.getInitialStyle(t[0].props.style).iconStyle
        });
      }
    }, {
      key: 'render',
      value: function () {
        var o = this,
          n = this.props.style;
        return s.default.createElement(u.Animated.View, {
          style: this.getContainerStyle(),
          __source: {
            fileName: "src/basic/Fab.js",
            lineNumber: 463
          }
        }, this.renderButtons(), u.Platform.OS === c.PLATFORM.IOS || !1 === h.default.androidRipple || u.Platform.Version <= 21 ? s.default.createElement(u.TouchableOpacity, t({
          onPress: function () {
            return o.fabOnPress();
          }
        }, this.prepareFabProps(), {
          activeOpacity: 1,
          __source: {
            fileName: "src/basic/Fab.js",
            lineNumber: 468
          }
        }), this.renderFab()) : s.default.createElement(u.TouchableNativeFeedback, t({
          onPress: function () {
            return o.fabOnPress();
          },
          background: u.TouchableNativeFeedback.Ripple(h.default.androidRippleColor, !1)
        }, this.prepareFabProps(), {
          __source: {
            fileName: "src/basic/Fab.js",
            lineNumber: 476
          }
        }), s.default.createElement(u.View, {
          style: [this.getInitialStyle().fab, n],
          __source: {
            fileName: "src/basic/Fab.js",
            lineNumber: 485
          }
        }, this.renderFab())));
      }
    }]), b;
  }(),
  N = (0, f.connectStyle)('NativeBase.Fab', {}, b.default)(R);
e.Fab = N;
}
