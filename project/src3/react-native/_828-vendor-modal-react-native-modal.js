/*!
 * module 828
 * deps: [1,456,58,155,156,157,159,162,55,2,69,829,850,851]
 */
export default function __module_828__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.ReactNativeModal = void 0;
var t = n(r(d[1])),
  o = n(r(d[2])),
  s = n(r(d[3])),
  p = n(r(d[4])),
  c = n(r(d[5])),
  l = n(r(d[6])),
  u = n(r(d[7])),
  f = y(r(d[8])),
  h = r(d[9]),
  v = y(r(d[10])),
  w = y(r(d[11])),
  b = r(d[12]),
  S = n(r(d[13]));
function k(n) {
  if ("function" != typeof WeakMap) return null;
  var t = new WeakMap(),
    o = new WeakMap();
  return (k = function (n) {
    return n ? o : t;
  })(n);
}
function y(n, t) {
  if (!t && n && n.__esModule) return n;
  if (null === n || "object" != typeof n && "function" != typeof n) return {
    default: n
  };
  var o = k(t);
  if (o && o.has(n)) return o.get(n);
  var s = {},
    p = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in n) if ("default" !== c && Object.prototype.hasOwnProperty.call(n, c)) {
    var l = p ? Object.getOwnPropertyDescriptor(n, c) : null;
    l && (l.get || l.set) ? Object.defineProperty(s, c, l) : s[c] = n[c];
  }
  return s.default = n, o && o.set(n, s), s;
}
function D() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (n) {
    return !1;
  }
}
(0, b.initializeAnimations)();
var O = function (n) {
    return {
      animationIn: n.animationIn,
      animationOut: n.animationOut
    };
  },
  T = function (n) {
    (0, c.default)(T, n);
    var v,
      k,
      y = (v = T, k = D(), function () {
        var n,
          t = (0, u.default)(v);
        if (k) {
          var o = (0, u.default)(this).constructor;
          n = Reflect.construct(t, arguments, o);
        } else n = t.apply(this, arguments);
        return (0, l.default)(this, n);
      });
    function T(n) {
      var t;
      (0, s.default)(this, T), (t = y.call(this, n)).state = {
        showContent: !0,
        isVisible: !1,
        deviceWidth: h.Dimensions.get('window').width,
        deviceHeight: h.Dimensions.get('window').height,
        isSwipeable: !!t.props.swipeDirection,
        pan: null
      }, t.isTransitioning = !1, t.inSwipeClosingState = !1, t.currentSwipingDirection = null, t.panResponder = null, t.getDeviceHeight = function () {
        return t.props.deviceHeight || t.state.deviceHeight;
      }, t.getDeviceWidth = function () {
        return t.props.deviceWidth || t.state.deviceWidth;
      }, t.onBackButtonPress = function () {
        return !(!t.props.onBackButtonPress || !t.props.isVisible) && (t.props.onBackButtonPress(), !0);
      }, t.shouldPropagateSwipe = function (n, o) {
        return 'function' == typeof t.props.propagateSwipe ? t.props.propagateSwipe(n, o) : t.props.propagateSwipe;
      }, t.buildPanResponder = function () {
        var n = null;
        t.panResponder = h.PanResponder.create({
          onMoveShouldSetPanResponder: function (o, s) {
            if (!t.shouldPropagateSwipe(o, s)) {
              var p = Math.abs(s.dx) >= t.props.panResponderThreshold || Math.abs(s.dy) >= t.props.panResponderThreshold;
              return p && t.props.onSwipeStart && t.props.onSwipeStart(s), t.currentSwipingDirection = t.getSwipingDirection(s), n = t.createAnimationEventForSwipe(), p;
            }
            return !1;
          },
          onStartShouldSetPanResponder: function (n, o) {
            return !(n._dispatchInstances && n._dispatchInstances.some(function (n) {
              return /scrollview|flatlist/i.test(n.type);
            }) && t.shouldPropagateSwipe(n, o) && t.props.scrollTo && t.props.scrollOffset > 0) && (t.props.onSwipeStart && t.props.onSwipeStart(o), t.currentSwipingDirection = null, !0);
          },
          onPanResponderMove: function (o, s) {
            if (!t.currentSwipingDirection) {
              if (0 === s.dx && 0 === s.dy) return;
              t.currentSwipingDirection = t.getSwipingDirection(s), n = t.createAnimationEventForSwipe();
            }
            if (t.isSwipeDirectionAllowed(s)) {
              var p = 1 - t.calcDistancePercentage(s);
              t.backdropRef && t.backdropRef.transitionTo({
                opacity: t.props.backdropOpacity * p
              }), n(o, s), t.props.onSwipeMove && t.props.onSwipeMove(p, s);
            } else if (t.props.scrollTo) if (t.props.scrollHorizontal) {
              var c = -s.dx;
              c > t.props.scrollOffsetMax && (c -= (c - t.props.scrollOffsetMax) / 2), t.props.scrollTo({
                x: c,
                animated: !1
              });
            } else {
              var l = -s.dy;
              l > t.props.scrollOffsetMax && (l -= (l - t.props.scrollOffsetMax) / 2), t.props.scrollTo({
                y: l,
                animated: !1
              });
            }
          },
          onPanResponderRelease: function (n, o) {
            if (t.getAccDistancePerDirection(o) > t.props.swipeThreshold && t.isSwipeDirectionAllowed(o)) {
              if (t.props.onSwipeComplete) return t.inSwipeClosingState = !0, void t.props.onSwipeComplete({
                swipingDirection: t.getSwipingDirection(o)
              }, o);
              if (t.props.onSwipe) return t.inSwipeClosingState = !0, void t.props.onSwipe();
            }
            t.props.onSwipeCancel && t.props.onSwipeCancel(o), t.backdropRef && t.backdropRef.transitionTo({
              opacity: t.props.backdropOpacity
            }), h.Animated.spring(t.state.pan, {
              toValue: {
                x: 0,
                y: 0
              },
              bounciness: 0,
              useNativeDriver: !1
            }).start(), t.props.scrollTo && t.props.scrollOffset > t.props.scrollOffsetMax && t.props.scrollTo({
              y: t.props.scrollOffsetMax,
              animated: !0
            });
          }
        });
      }, t.getAccDistancePerDirection = function (n) {
        switch (t.currentSwipingDirection) {
          case 'up':
            return -n.dy;
          case 'down':
            return n.dy;
          case 'right':
            return n.dx;
          case 'left':
            return -n.dx;
          default:
            return 0;
        }
      }, t.getSwipingDirection = function (n) {
        return Math.abs(n.dx) > Math.abs(n.dy) ? n.dx > 0 ? 'right' : 'left' : n.dy > 0 ? 'down' : 'up';
      }, t.calcDistancePercentage = function (n) {
        switch (t.currentSwipingDirection) {
          case 'down':
            return (n.moveY - n.y0) / ((t.props.deviceHeight || t.state.deviceHeight) - n.y0);
          case 'up':
            return (0, b.reversePercentage)(n.moveY / n.y0);
          case 'left':
            return (0, b.reversePercentage)(n.moveX / n.x0);
          case 'right':
            return (n.moveX - n.x0) / ((t.props.deviceWidth || t.state.deviceWidth) - n.x0);
          default:
            return 0;
        }
      }, t.createAnimationEventForSwipe = function () {
        return 'right' === t.currentSwipingDirection || 'left' === t.currentSwipingDirection ? h.Animated.event([null, {
          dx: t.state.pan.x
        }], {
          useNativeDriver: !1
        }) : h.Animated.event([null, {
          dy: t.state.pan.y
        }], {
          useNativeDriver: !1
        });
      }, t.isDirectionIncluded = function (n) {
        return Array.isArray(t.props.swipeDirection) ? t.props.swipeDirection.includes(n) : t.props.swipeDirection === n;
      }, t.isSwipeDirectionAllowed = function (n) {
        var o = n.dy,
          s = n.dx,
          p = o > 0,
          c = o < 0,
          l = s < 0,
          u = s > 0;
        return !('up' !== t.currentSwipingDirection || !t.isDirectionIncluded('up') || !c) || !('down' !== t.currentSwipingDirection || !t.isDirectionIncluded('down') || !p) || !('right' !== t.currentSwipingDirection || !t.isDirectionIncluded('right') || !u) || !('left' !== t.currentSwipingDirection || !t.isDirectionIncluded('left') || !l);
      }, t.handleDimensionsUpdate = function () {
        if (!t.props.deviceHeight && !t.props.deviceWidth) {
          var n = h.Dimensions.get('window').width,
            o = h.Dimensions.get('window').height;
          n === t.state.deviceWidth && o === t.state.deviceHeight || t.setState({
            deviceWidth: n,
            deviceHeight: o
          });
        }
      }, t.open = function () {
        if (!t.isTransitioning && (t.isTransitioning = !0, t.backdropRef && t.backdropRef.transitionTo({
          opacity: t.props.backdropOpacity
        }, t.props.backdropTransitionInTiming), t.state.isSwipeable && t.state.pan.setValue({
          x: 0,
          y: 0
        }), t.contentRef)) {
          t.props.onModalWillShow && t.props.onModalWillShow();
          var n = h.InteractionManager.createInteractionHandle();
          t.contentRef.animate(t.animationIn, t.props.animationInTiming).then(function () {
            t.isTransitioning = !1, h.InteractionManager.clearInteractionHandle(n), t.props.isVisible ? t.props.onModalShow() : t.close();
          });
        }
      }, t.close = function () {
        if (!t.isTransitioning) {
          t.isTransitioning = !0, t.backdropRef && t.backdropRef.transitionTo({
            opacity: 0
          }, t.props.backdropTransitionOutTiming);
          var n = t.animationOut;
          if (t.inSwipeClosingState && (t.inSwipeClosingState = !1, 'up' === t.currentSwipingDirection ? n = 'slideOutUp' : 'down' === t.currentSwipingDirection ? n = 'slideOutDown' : 'right' === t.currentSwipingDirection ? n = 'slideOutRight' : 'left' === t.currentSwipingDirection && (n = 'slideOutLeft')), t.contentRef) {
            t.props.onModalWillHide && t.props.onModalWillHide();
            var o = h.InteractionManager.createInteractionHandle();
            t.contentRef.animate(n, t.props.animationOutTiming).then(function () {
              t.isTransitioning = !1, h.InteractionManager.clearInteractionHandle(o), t.props.isVisible ? t.open() : t.setState({
                showContent: !1
              }, function () {
                t.setState({
                  isVisible: !1
                }, function () {
                  t.props.onModalHide();
                });
              });
            });
          }
        }
      }, t.makeBackdrop = function () {
        if (!t.props.hasBackdrop) return null;
        t.props.customBackdrop && !f.isValidElement(t.props.customBackdrop) && console.warn('Invalid customBackdrop element passed to Modal. You must provide a valid React element.');
        var n = t.props,
          o = n.customBackdrop,
          s = n.backdropColor,
          p = n.useNativeDriver,
          c = n.useNativeDriverForBackdrop,
          l = n.onBackdropPress,
          u = !!t.props.customBackdrop,
          v = [{
            width: t.getDeviceWidth(),
            height: t.getDeviceHeight(),
            backgroundColor: t.state.showContent && !u ? s : 'transparent'
          }],
          b = f.createElement(w.View, {
            ref: function (n) {
              return t.backdropRef = n;
            },
            useNativeDriver: void 0 !== c ? c : p,
            style: [S.default.backdrop, v]
          }, u && o);
        return u ? b : f.createElement(h.TouchableWithoutFeedback, {
          onPress: l
        }, b);
      };
      var p = (0, b.buildAnimations)(O(n)),
        c = p.animationIn,
        l = p.animationOut;
      return t.animationIn = c, t.animationOut = l, t.state.isSwipeable && (t.state = (0, o.default)({}, t.state, {
        pan: new h.Animated.ValueXY()
      }), t.buildPanResponder()), n.isVisible && (t.state = (0, o.default)({}, t.state, {
        isVisible: !0,
        showContent: !0
      })), t;
    }
    return (0, p.default)(T, [{
      key: "componentDidMount",
      value: function () {
        this.props.onSwipe && console.warn('`<Modal onSwipe="..." />` is deprecated and will be removed starting from 13.0.0. Use `<Modal onSwipeComplete="..." />` instead.'), h.DeviceEventEmitter.addListener('didUpdateDimensions', this.handleDimensionsUpdate), this.state.isVisible && this.open(), h.BackHandler.addEventListener('hardwareBackPress', this.onBackButtonPress);
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        h.BackHandler.removeEventListener('hardwareBackPress', this.onBackButtonPress), h.DeviceEventEmitter.removeListener('didUpdateDimensions', this.handleDimensionsUpdate);
      }
    }, {
      key: "componentDidUpdate",
      value: function (n) {
        if (this.props.animationIn !== n.animationIn || this.props.animationOut !== n.animationOut) {
          var t = (0, b.buildAnimations)(O(this.props)),
            o = t.animationIn,
            s = t.animationOut;
          this.animationIn = o, this.animationOut = s;
        }
        this.props.backdropOpacity !== n.backdropOpacity && this.backdropRef && this.backdropRef.transitionTo({
          opacity: this.props.backdropOpacity
        }, this.props.backdropTransitionInTiming), this.props.isVisible && !n.isVisible ? this.open() : !this.props.isVisible && n.isVisible && this.close();
      }
    }, {
      key: "render",
      value: function () {
        var n = this,
          s = this.props,
          p = (s.animationIn, s.animationInTiming, s.animationOut, s.animationOutTiming, s.avoidKeyboard),
          c = s.coverScreen,
          l = (s.hasBackdrop, s.backdropColor, s.backdropOpacity, s.backdropTransitionInTiming, s.backdropTransitionOutTiming, s.customBackdrop, s.children),
          u = (s.isVisible, s.onModalShow, s.onBackButtonPress),
          v = s.useNativeDriver,
          b = (s.propagateSwipe, s.style),
          k = (0, t.default)(s, ["animationIn", "animationInTiming", "animationOut", "animationOutTiming", "avoidKeyboard", "coverScreen", "hasBackdrop", "backdropColor", "backdropOpacity", "backdropTransitionInTiming", "backdropTransitionOutTiming", "customBackdrop", "children", "isVisible", "onModalShow", "onBackButtonPress", "useNativeDriver", "propagateSwipe", "style"]),
          y = (k.testID, (0, t.default)(k, ["testID"])),
          D = [{
            margin: .05 * this.getDeviceWidth(),
            transform: [{
              translateY: 0
            }]
          }, S.default.content, b],
          O = {},
          T = {};
        this.state.isSwipeable && (O = (0, o.default)({}, this.panResponder.panHandlers), T = v ? {
          transform: this.state.pan.getTranslateTransform()
        } : this.state.pan.getLayout());
        var M = this.props.hideModalContentWhileAnimating && this.props.useNativeDriver && !this.state.showContent ? f.createElement(w.View, null) : l,
          B = f.createElement(w.View, (0, o.default)({}, O, {
            ref: function (t) {
              return n.contentRef = t;
            },
            style: [T, D],
            pointerEvents: "box-none",
            useNativeDriver: v
          }, y), M);
        return !c && this.state.isVisible ? f.createElement(h.View, {
          pointerEvents: "box-none",
          style: [S.default.backdrop, S.default.containerBox]
        }, this.makeBackdrop(), B) : f.createElement(h.Modal, (0, o.default)({
          transparent: !0,
          animationType: 'none',
          visible: this.state.isVisible,
          onRequestClose: u
        }, k), this.makeBackdrop(), p ? f.createElement(h.KeyboardAvoidingView, {
          behavior: 'ios' === h.Platform.OS ? 'padding' : void 0,
          pointerEvents: "box-none",
          style: D.concat([{
            margin: 0
          }])
        }, B) : B);
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (n, t) {
        return !t.isVisible && n.isVisible ? {
          isVisible: !0,
          showContent: !0
        } : null;
      }
    }]), T;
  }(f.Component);
e.ReactNativeModal = T, T.propTypes = {
  animationIn: v.oneOfType([v.string, v.object]),
  animationInTiming: v.number,
  animationOut: v.oneOfType([v.string, v.object]),
  animationOutTiming: v.number,
  avoidKeyboard: v.bool,
  coverScreen: v.bool,
  hasBackdrop: v.bool,
  backdropColor: v.string,
  backdropOpacity: v.number,
  backdropTransitionInTiming: v.number,
  backdropTransitionOutTiming: v.number,
  customBackdrop: v.node,
  children: v.node.isRequired,
  deviceHeight: v.number,
  deviceWidth: v.number,
  isVisible: v.bool.isRequired,
  hideModalContentWhileAnimating: v.bool,
  propagateSwipe: v.oneOfType([v.bool, v.func]),
  onModalShow: v.func,
  onModalWillShow: v.func,
  onModalHide: v.func,
  onModalWillHide: v.func,
  onBackButtonPress: v.func,
  onBackdropPress: v.func,
  panResponderThreshold: v.number,
  onSwipeStart: v.func,
  onSwipeMove: v.func,
  onSwipeComplete: v.func,
  onSwipeCancel: v.func,
  swipeThreshold: v.number,
  swipeDirection: v.oneOfType([v.arrayOf(v.oneOf(['up', 'down', 'left', 'right'])), v.oneOf(['up', 'down', 'left', 'right'])]),
  useNativeDriver: v.bool,
  useNativeDriverForBackdrop: v.bool,
  style: v.any,
  scrollTo: v.func,
  scrollOffset: v.number,
  scrollOffsetMax: v.number,
  scrollHorizontal: v.bool,
  supportedOrientations: v.arrayOf(v.oneOf(['portrait', 'portrait-upside-down', 'landscape', 'landscape-left', 'landscape-right']))
}, T.defaultProps = {
  animationIn: 'slideInUp',
  animationInTiming: 300,
  animationOut: 'slideOutDown',
  animationOutTiming: 300,
  avoidKeyboard: !1,
  coverScreen: !0,
  hasBackdrop: !0,
  backdropColor: 'black',
  backdropOpacity: .7,
  backdropTransitionInTiming: 300,
  backdropTransitionOutTiming: 300,
  customBackdrop: null,
  useNativeDriver: !1,
  deviceHeight: null,
  deviceWidth: null,
  hideModalContentWhileAnimating: !1,
  propagateSwipe: !1,
  isVisible: !1,
  onModalShow: function () {
    return null;
  },
  onModalWillShow: function () {
    return null;
  },
  onModalHide: function () {
    return null;
  },
  onModalWillHide: function () {
    return null;
  },
  onBackdropPress: function () {
    return null;
  },
  onBackButtonPress: function () {
    return null;
  },
  panResponderThreshold: 4,
  swipeThreshold: 100,
  scrollTo: null,
  scrollOffset: 0,
  scrollOffsetMax: 0,
  scrollHorizontal: !1,
  supportedOrientations: ['portrait', 'landscape']
};
var M = T;
e.default = M;
}
